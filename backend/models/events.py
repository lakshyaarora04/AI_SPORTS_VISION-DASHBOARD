from typing import Literal

from pydantic import BaseModel


class EventPacket(BaseModel):
    session_id: str
    frame_index: int
    timestamp_s: float
    player_id: int | None = None
    event_type: Literal["SHOT_DETECTED", "SPRINT", "FATIGUE_CRITICAL", "INTERCEPTION", "FOUL_WARNING"]
    confidence: float = 0.5
    message: str
