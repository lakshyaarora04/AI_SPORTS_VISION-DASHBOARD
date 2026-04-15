from __future__ import annotations

from dataclasses import dataclass, field
from typing import Dict, Tuple

from backend.config import FATIGUE_ACCEL_WEIGHT, FATIGUE_DISTANCE_WEIGHT, FATIGUE_SPRINT_WEIGHT
from backend.utils.geometry import clamp, euclidean_distance


@dataclass
class PlayerState:
    last_pos: Tuple[float, float] | None = None
    last_speed: float = 0.0
    total_distance_m: float = 0.0
    fatigue_score: float = 0.0


@dataclass
class AnalyticsEngine:
    states: Dict[int, PlayerState] = field(default_factory=dict)

    def update(
        self,
        player_id: int,
        pos_m: Tuple[float, float],
        dt_s: float,
        pose_motion_intensity: float = 0.3,
    ) -> dict[str, float | str | int]:
        state = self.states.setdefault(player_id, PlayerState())
        if dt_s <= 0:
            dt_s = 1 / 15.0

        if state.last_pos is None:
            state.last_pos = pos_m
            return {
                "speed_mps": 0.0,
                "distance_m": state.total_distance_m,
                "fatigue_score": state.fatigue_score,
                "fatigue_level": "LOW",
                "heart_rate_est": 90,
            }

        step_dist = euclidean_distance(state.last_pos, pos_m)
        speed = step_dist / dt_s
        accel = abs(speed - state.last_speed) / dt_s

        state.total_distance_m += step_dist
        fatigue_delta = (
            (step_dist * FATIGUE_DISTANCE_WEIGHT * 0.01)
            + (speed * FATIGUE_SPRINT_WEIGHT * 0.02)
            + (accel * FATIGUE_ACCEL_WEIGHT * 0.01)
            + (pose_motion_intensity * 0.4)
        )
        state.fatigue_score = clamp(state.fatigue_score + fatigue_delta, 0.0, 100.0)
        state.last_pos = pos_m
        state.last_speed = speed

        if state.fatigue_score >= 80:
            level = "CRIT"
        elif state.fatigue_score >= 55:
            level = "HIGH"
        elif state.fatigue_score >= 30:
            level = "MED"
        else:
            level = "LOW"

        heart_rate = int(clamp(90 + speed * 8 + state.fatigue_score * 0.7, 85, 198))

        return {
            "speed_mps": speed,
            "distance_m": state.total_distance_m,
            "fatigue_score": state.fatigue_score,
            "fatigue_level": level,
            "heart_rate_est": heart_rate,
        }
