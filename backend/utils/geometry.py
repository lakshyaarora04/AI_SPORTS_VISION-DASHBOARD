import math
from typing import Tuple


def euclidean_distance(a: Tuple[float, float], b: Tuple[float, float]) -> float:
    return math.dist(a, b)


def clamp(value: float, minimum: float, maximum: float) -> float:
    return max(minimum, min(value, maximum))
