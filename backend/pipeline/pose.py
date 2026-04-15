from __future__ import annotations

from typing import Any

import numpy as np

try:
    import mediapipe as mp  # type: ignore
except Exception:  # pragma: no cover
    mp = None


class PoseEstimator:
    def __init__(self) -> None:
        self.pose = mp.solutions.pose.Pose() if mp else None

    def estimate_fatigue_signal(self, crop_bgr: np.ndarray) -> dict[str, Any]:
        """
        Lightweight pose-derived fatigue proxy.
        Returns motion_intensity in [0, 1].
        """
        if self.pose is None or crop_bgr.size == 0:
            return {"motion_intensity": 0.2, "pose_confidence": 0.0}

        rgb = crop_bgr[:, :, ::-1]
        result = self.pose.process(rgb)
        if not result.pose_landmarks:
            return {"motion_intensity": 0.25, "pose_confidence": 0.0}

        landmarks = result.pose_landmarks.landmark
        vis = [lm.visibility for lm in landmarks]
        confidence = float(np.mean(vis)) if vis else 0.0
        return {"motion_intensity": min(1.0, 0.4 + confidence * 0.6), "pose_confidence": confidence}
