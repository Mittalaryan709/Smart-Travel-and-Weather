"""
Pydantic schemas for FastAPI requests and responses.
"""

from __future__ import annotations

from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator

TravelStyle = Literal[
    "luxury",
    "budget",
    "adventure",
    "family",
    "solo",
    "business",
    "romantic",
]


class TripGenerateRequest(BaseModel):
    destination: str = Field(
        ...,
        min_length=1,
        max_length=120,
        description="Destination city and optional country code (e.g. Lisbon,PT or Tokyo)",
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
    travel_style: TravelStyle = Field(
        default="budget",
        description="Travel style category",
    )
    mock: Optional[bool] = Field(
        default=False,
        description="If True, returns simulated multi-agent plan for fast testing/offline",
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
    travel_style: str = Field(...)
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
    destination: str
    budget: float
    days: int
    travel_style: str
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
