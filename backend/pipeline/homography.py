from __future__ import annotations

from typing import Iterable, Tuple

import cv2
import numpy as np


class HomographyMapper:
    """
    Maps image points to normalized pitch coordinates.
    If calibration is missing, falls back to frame normalization.
    """

    def __init__(self) -> None:
        self.matrix: np.ndarray | None = None

    def calibrate(
        self,
        image_points: Iterable[Tuple[float, float]],
        pitch_points: Iterable[Tuple[float, float]],
    ) -> None:
        img = np.array(list(image_points), dtype=np.float32)
        pitch = np.array(list(pitch_points), dtype=np.float32)
        if img.shape != (4, 2) or pitch.shape != (4, 2):
            raise ValueError("Homography calibration requires exactly 4 points each.")
        self.matrix = cv2.getPerspectiveTransform(img, pitch)

    def map_point(self, x: float, y: float, width: int, height: int) -> tuple[float, float]:
        if self.matrix is None:
            return max(0.0, min(1.0, x / width)), max(0.0, min(1.0, y / height))
        point = np.array([[[x, y]]], dtype=np.float32)
        projected = cv2.perspectiveTransform(point, self.matrix)[0][0]
        px, py = float(projected[0]), float(projected[1])
        return max(0.0, min(1.0, px)), max(0.0, min(1.0, py))
