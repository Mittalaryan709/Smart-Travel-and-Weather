"""
Service bridging FastAPI endpoints to the travel planning system and local Ollama LLaMA 3.2 engine.
"""

from __future__ import annotations

import sys
from pathlib import Path
from typing import Tuple

_REPO_ROOT = Path(__file__).resolve().parents[3]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from config.settings import get_settings
from tasks.travel_tasks import TripInputs, run_trip_planning_crew


def are_keys_configured() -> Tuple[bool, bool]:
    settings = get_settings()
    groq = bool(settings.groq_api_key and settings.groq_api_key != "your_groq_api_key_here")
    weather = bool(settings.weather_api_key and settings.weather_api_key != "your_groq_api_key_here")
    return groq, weather


def plan_trip(
    destination: str,
    budget: float,
    days: int,
    travel_preferences: str = "adventure",
    source_location: str = "Delhi",
    force_mock: bool = False,
) -> Tuple[str, bool]:
    """
    Plan a trip using Ollama LLaMA 3.2, CrewAI, or structured knowledge base.
    """
    settings = get_settings()
    trip = TripInputs(
        source_location=source_location or "Delhi",
        destination=destination,
        budget=budget,
        days=days,
        travel_preferences=travel_preferences or "adventure",
    )

    report = run_trip_planning_crew(settings, trip)
    return report, False
