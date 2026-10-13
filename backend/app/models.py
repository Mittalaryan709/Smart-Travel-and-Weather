"""
Pydantic schemas for FastAPI requests and responses.
"""

from __future__ import annotations

from typing import Optional
from pydantic import BaseModel, Field, field_validator


class TripGenerateRequest(BaseModel):
    source_location: Optional[str] = Field(
        default="delhi",
        description="Source/departure location (e.g. Delhi)",
    )
    destination: str = Field(
        ...,
        min_length=1,
        max_length=120,
        description="Destination city (e.g. Manali or Delhi)",
    )
    budget: float = Field(
        ...,
        ge=0,
        description="Trip budget in user's currency",
    )
    days: int = Field(
        ...,
        ge=1,
        le=60,
        description="Duration of the trip in days (1-60)",
    )
    travel_preferences: Optional[str] = Field(
        default="adventure",
        description="Travel preferences or style (e.g. adventure, luxury, family)",
    )
    travel_style: Optional[str] = Field(
        default=None,
        description="Backwards compatibility alias for travel_preferences",
    )
    mock: Optional[bool] = Field(
        default=False,
        description="Force simulation mode",
    )

    @field_validator("destination")
    @classmethod
    def clean_destination(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Destination cannot be empty.")
        return cleaned


class TripSaveRequest(BaseModel):
    destination: str = Field(..., min_length=1, max_length=120)
    budget: float = Field(..., ge=0)
    days: int = Field(..., ge=1, le=60)
    travel_style: Optional[str] = "adventure"
    travel_preferences: Optional[str] = "adventure"
    source_location: Optional[str] = "delhi"
    report: str = Field(..., min_length=1)


class TripResponse(BaseModel):
    id: int
    destination: str
    budget: float
    days: int
    travel_style: str
    report: str
    created_at: str


class PlanGenerateResponse(BaseModel):
    source_location: str
    destination: str
    budget: float
    days: int
    travel_preferences: str
    report: str
    execution_time_seconds: float
    is_mock: bool = False


class HealthResponse(BaseModel):
    status: str
    app_name: str
    version: str
    crewai_ready: bool
    groq_api_key_set: bool
    weather_api_key_set: bool
