from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

# Streaming defaults
STREAM_FPS = 15.0
MAX_UPLOAD_SIZE_MB = 500

# Basic soccer field dimensions (meters)
PITCH_LENGTH_M = 105.0
PITCH_WIDTH_M = 68.0

# Fatigue model coefficients
FATIGUE_DISTANCE_WEIGHT = 7.5
FATIGUE_SPRINT_WEIGHT = 18.0
FATIGUE_ACCEL_WEIGHT = 10.0

# Event thresholds
SHOT_SPEED_THRESHOLD_MPS = 16.0
SPRINT_SPEED_THRESHOLD_MPS = 7.0
