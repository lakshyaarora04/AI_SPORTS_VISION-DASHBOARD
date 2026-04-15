from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, List, Tuple

import cv2
import numpy as np

try:
    from ultralytics import YOLO  # type: ignore
except Exception:  # pragma: no cover
    YOLO = None


@dataclass
class Detection:
    track_id: int
    cx: float
    cy: float
    w: float
    h: float
    confidence: float
    cls_name: str = "player"


class PlayerDetector:
    def __init__(self, model_name: str = "yolov8n.pt") -> None:
        self.model = YOLO(model_name) if YOLO else None
        self.next_id = 1
        self.prev_centers: Dict[int, Tuple[float, float]] = {}
        self.max_match_px = 80.0

        # OpenCV fallback if YOLO unavailable.
        self.hog = cv2.HOGDescriptor()
        self.hog.setSVMDetector(cv2.HOGDescriptor_getDefaultPeopleDetector())

    def _assign_track_id(self, center: Tuple[float, float]) -> int:
        if not self.prev_centers:
            track_id = self.next_id
            self.next_id += 1
            self.prev_centers[track_id] = center
            return track_id

        best_id = None
        best_dist = 1e9
        for tid, prev_center in self.prev_centers.items():
            dist = float(np.linalg.norm(np.array(center) - np.array(prev_center)))
            if dist < best_dist:
                best_dist = dist
                best_id = tid

        if best_id is not None and best_dist <= self.max_match_px:
            self.prev_centers[best_id] = center
            return best_id

        track_id = self.next_id
        self.next_id += 1
        self.prev_centers[track_id] = center
        return track_id

    def detect(self, frame: np.ndarray) -> List[Detection]:
        if self.model:
            return self._detect_yolo(frame)
        return self._detect_fallback(frame)

    def _detect_yolo(self, frame: np.ndarray) -> List[Detection]:
        detections: List[Detection] = []
        results = self.model.predict(frame, conf=0.35, verbose=False)
        for result in results:
            if result.boxes is None:
                continue
            for box in result.boxes:
                cls_id = int(box.cls[0].item())
                cls_name = result.names.get(cls_id, str(cls_id))
                if cls_name not in {"person", "sports ball"}:
                    continue
                x1, y1, x2, y2 = box.xyxy[0].tolist()
                cx, cy = (x1 + x2) / 2, (y1 + y2) / 2
                track_id = self._assign_track_id((cx, cy))
                detections.append(
                    Detection(
                        track_id=track_id,
                        cx=cx,
                        cy=cy,
                        w=x2 - x1,
                        h=y2 - y1,
                        confidence=float(box.conf[0].item()),
                        cls_name="ball" if cls_name == "sports ball" else "player",
                    )
                )
        return detections

    def _detect_fallback(self, frame: np.ndarray) -> List[Detection]:
        # Fallback is not soccer-specific but keeps the stream operational.
        boxes, weights = self.hog.detectMultiScale(
            frame,
            winStride=(8, 8),
            padding=(16, 16),
            scale=1.05,
        )
        detections: List[Detection] = []
        for (x, y, w, h), confidence in zip(boxes, weights):
            cx, cy = x + w / 2.0, y + h / 2.0
            track_id = self._assign_track_id((cx, cy))
            detections.append(
                Detection(
                    track_id=track_id,
                    cx=float(cx),
                    cy=float(cy),
                    w=float(w),
                    h=float(h),
                    confidence=float(confidence),
                    cls_name="player",
                )
            )
        return detections
