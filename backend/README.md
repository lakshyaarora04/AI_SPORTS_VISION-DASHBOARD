# Kinetic Lens Backend

FastAPI backend for MP4 upload, real-time telemetry streaming, player fatigue scoring, and event emission.

## Run

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
```

## API

- `POST /api/upload` (multipart form field: `file`, `.mp4`) -> returns `session_id`
- `WS /api/ws/telemetry/{session_id}` -> streams telemetry and events
- `GET /api/health` -> health check

## WebSocket Message Types

- `telemetry` -> frame-by-frame player + aggregate metrics
- `events` -> detected sprint/shot/fatigue events
- `stream_complete` -> video ended
- `error` -> session or processing error
