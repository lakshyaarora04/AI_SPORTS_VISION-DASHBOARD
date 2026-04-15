from __future__ import annotations

from typing import List

from backend.config import SHOT_SPEED_THRESHOLD_MPS, SPRINT_SPEED_THRESHOLD_MPS
from backend.models.events import EventPacket
from backend.models.telemetry import PlayerTelemetry


class EventDetector:
    def detect(
        self,
        session_id: str,
        frame_index: int,
        timestamp_s: float,
        players: List[PlayerTelemetry],
    ) -> list[EventPacket]:
        events: list[EventPacket] = []
        for player in players:
            if player.speed_mps >= SHOT_SPEED_THRESHOLD_MPS:
                events.append(
                    EventPacket(
                        session_id=session_id,
                        frame_index=frame_index,
                        timestamp_s=timestamp_s,
                        player_id=player.player_id,
                        event_type="SHOT_DETECTED",
                        confidence=0.72,
                        message=f"Player {player.player_id} high-velocity action detected",
                    )
                )
            elif player.speed_mps >= SPRINT_SPEED_THRESHOLD_MPS:
                events.append(
                    EventPacket(
                        session_id=session_id,
                        frame_index=frame_index,
                        timestamp_s=timestamp_s,
                        player_id=player.player_id,
                        event_type="SPRINT",
                        confidence=0.8,
                        message=f"Player {player.player_id} sprinting",
                    )
                )

            if player.fatigue_score >= 80:
                events.append(
                    EventPacket(
                        session_id=session_id,
                        frame_index=frame_index,
                        timestamp_s=timestamp_s,
                        player_id=player.player_id,
                        event_type="FATIGUE_CRITICAL",
                        confidence=0.9,
                        message=f"Player {player.player_id} fatigue critical",
                    )
                )
        return events
