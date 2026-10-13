"""
Health check and configuration status endpoints.
"""

from __future__ import annotations

from fastapi import APIRouter
from backend.app.models import HealthResponse
from backend.app.services.crew_service import are_keys_configured

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    groq_set, weather_set = are_keys_configured()
    return HealthResponse(
        status="healthy",
        app_name="AI Travel Planner & Weather API",
        version="2.0.0",
        crewai_ready=groq_set and weather_set,
        groq_api_key_set=groq_set,
        weather_api_key_set=weather_set,
    )


@router.get("/settings/status")
def settings_status():
    groq_set, weather_set = are_keys_configured()
    return {
        "groq_api_key_configured": groq_set,
        "weather_api_key_configured": weather_set,
        "mode": "live_crewai" if (groq_set and weather_set) else "simulation_fallback",
        "instructions": "Add your GROQ_API_KEY and WEATHER_API_KEY to the .env file in the root directory to enable live multi-agent execution.",
    }
