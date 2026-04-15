from __future__ import annotations

import uuid
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile, WebSocket, WebSocketDisconnect

from backend.config import MAX_UPLOAD_SIZE_MB, UPLOAD_DIR
from backend.api.streaming import StreamManager

router = APIRouter(prefix="/api", tags=["telemetry"])
stream_manager = StreamManager()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/upload")
async def upload_video(file: UploadFile = File(...)) -> dict[str, str]:
    if not file.filename:
        raise HTTPException(status_code=400, detail="Missing file name.")
    if not file.filename.lower().endswith(".mp4"):
        raise HTTPException(status_code=400, detail="Only .mp4 files are supported.")

    session_id = str(uuid.uuid4())
    target_path = Path(UPLOAD_DIR) / f"{session_id}.mp4"

    total_bytes = 0
    with target_path.open("wb") as out:
        while chunk := await file.read(1024 * 1024):
            total_bytes += len(chunk)
            if total_bytes > MAX_UPLOAD_SIZE_MB * 1024 * 1024:
                target_path.unlink(missing_ok=True)
                raise HTTPException(status_code=413, detail=f"File too large (>{MAX_UPLOAD_SIZE_MB}MB).")
            out.write(chunk)

    stream_manager.register_video(session_id=session_id, video_path=target_path)
    return {"session_id": session_id, "video_path": str(target_path.name)}


@router.websocket("/ws/telemetry/{session_id}")
async def telemetry_ws(websocket: WebSocket, session_id: str) -> None:
    await websocket.accept()
    try:
        await stream_manager.stream_session(session_id=session_id, websocket=websocket)
    except KeyError:
        await websocket.send_json({"type": "error", "detail": "Unknown session_id"})
        await websocket.close(code=1008)
    except WebSocketDisconnect:
        return
    except Exception as exc:  # pragma: no cover
        await websocket.send_json({"type": "error", "detail": f"Streaming failed: {exc}"})
        await websocket.close(code=1011)
