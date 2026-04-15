from typing import List

from pydantic import BaseModel, Field


class PlayerTelemetry(BaseModel):
    player_id: int
    team: str = "unknown"
    x: float = Field(ge=0.0, le=1.0, description="Normalized pitch X")
    y: float = Field(ge=0.0, le=1.0, description="Normalized pitch Y")
    speed_mps: float = 0.0
    distance_m: float = 0.0
    fatigue_score: float = Field(ge=0.0, le=100.0, default=0.0)
    fatigue_level: str = "LOW"
    heart_rate_est: int = 90
    status: str = "ACTIVE"


class AggregateTelemetry(BaseModel):
    tracked_players: int = 0
    avg_speed_mps: float = 0.0
    max_speed_mps: float = 0.0
    ball_possession_team: str = "unknown"
    team_distance_m: float = 0.0


class TelemetryPacket(BaseModel):
    session_id: str
    frame_index: int
    timestamp_s: float
    source_fps: float
    players: List[PlayerTelemetry]
    aggregates: AggregateTelemetry
