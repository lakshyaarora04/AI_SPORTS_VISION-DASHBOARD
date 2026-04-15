from __future__ import annotations

import asyncio
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict

import cv2
from fastapi import WebSocket

from backend.config import PITCH_LENGTH_M, PITCH_WIDTH_M, STREAM_FPS
from backend.models.telemetry import AggregateTelemetry, PlayerTelemetry, TelemetryPacket
from backend.pipeline.analytics import AnalyticsEngine
from backend.pipeline.detector import PlayerDetector
from backend.pipeline.events import EventDetector
from backend.pipeline.homography import HomographyMapper
from backend.pipeline.pose import PoseEstimator
from backend.utils.video import open_video


@dataclass
class SessionInfo:
    session_id: str
    video_path: Path
    uploaded_at: float = field(default_factory=time.time)


class StreamManager:
    def __init__(self) -> None:
        self.sessions: Dict[str, SessionInfo] = {}

    def register_video(self, session_id: str, video_path: Path) -> None:
        self.sessions[session_id] = SessionInfo(session_id=session_id, video_path=video_path)

    def get_session(self, session_id: str) -> SessionInfo:
        session = self.sessions.get(session_id)
        if session is None:
            raise KeyError(f"Unknown session_id: {session_id}")
        return session

    async def stream_session(self, session_id: str, websocket: WebSocket) -> None:
        session = self.get_session(session_id)
        cap = open_video(str(session.video_path))

        source_fps = cap.get(cv2.CAP_PROP_FPS) or 0.0
        if source_fps <= 1:
            source_fps = STREAM_FPS
        frame_interval = 1.0 / min(max(source_fps, 1.0), 30.0)

        detector = PlayerDetector()
        analytics = AnalyticsEngine()
        events = EventDetector()
        mapper = HomographyMapper()
        pose = PoseEstimator()

        frame_index = 0
        last_wall = time.time()

        try:
            while True:
                ok, frame = cap.read()
                if not ok or frame is None:
                    await websocket.send_json({"type": "stream_complete", "session_id": session_id})
                    break

                h, w = frame.shape[:2]
                detections = detector.detect(frame)
                players: list[PlayerTelemetry] = []

                now = time.time()
                dt = max(1e-3, now - last_wall)
                last_wall = now

                for det in detections:
                    if det.cls_name != "player":
                        continue
                    px, py = mapper.map_point(det.cx, det.cy, w, h)
                    pos_m = (px * PITCH_LENGTH_M, py * PITCH_WIDTH_M)

                    x1 = max(0, int(det.cx - det.w / 2))
                    y1 = max(0, int(det.cy - det.h / 2))
                    x2 = min(w, int(det.cx + det.w / 2))
                    y2 = min(h, int(det.cy + det.h / 2))
                    crop = frame[y1:y2, x1:x2]
                    pose_signal = pose.estimate_fatigue_signal(crop)

                    stats = analytics.update(
                        player_id=det.track_id,
                        pos_m=pos_m,
                        dt_s=dt,
                        pose_motion_intensity=float(pose_signal["motion_intensity"]),
                    )
                    players.append(
                        PlayerTelemetry(
                            player_id=det.track_id,
                            team="home" if det.track_id % 2 == 0 else "away",
                            x=px,
                            y=py,
                            speed_mps=float(stats["speed_mps"]),
                            distance_m=float(stats["distance_m"]),
                            fatigue_score=float(stats["fatigue_score"]),
                            fatigue_level=str(stats["fatigue_level"]),
                            heart_rate_est=int(stats["heart_rate_est"]),
                            status="ACTIVE",
                        )
                    )

                aggregates = AggregateTelemetry(
                    tracked_players=len(players),
                    avg_speed_mps=(sum(p.speed_mps for p in players) / len(players)) if players else 0.0,
                    max_speed_mps=max((p.speed_mps for p in players), default=0.0),
                    ball_possession_team="home" if (frame_index // 30) % 2 == 0 else "away",
                    team_distance_m=sum(p.distance_m for p in players),
                )
                packet = TelemetryPacket(
                    session_id=session_id,
                    frame_index=frame_index,
                    timestamp_s=frame_index / source_fps,
                    source_fps=source_fps,
                    players=players,
                    aggregates=aggregates,
                )
                event_packets = events.detect(session_id, frame_index, packet.timestamp_s, players)

                await websocket.send_json({"type": "telemetry", "payload": packet.model_dump()})
                if event_packets:
                    await websocket.send_json(
                        {"type": "events", "payload": [event.model_dump() for event in event_packets]}
                    )

                frame_index += 1
                await asyncio.sleep(frame_interval)
        finally:
            cap.release()
