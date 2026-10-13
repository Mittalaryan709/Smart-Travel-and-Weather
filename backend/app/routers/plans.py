"""
Plan generation endpoint connecting to travel planner service.
"""

from __future__ import annotations

import time
from fastapi import APIRouter, HTTPException, status

from backend.app.models import PlanGenerateResponse, TripGenerateRequest
from backend.app.services.crew_service import plan_trip

router = APIRouter(prefix="/api/plans", tags=["plans"])


@router.post("/generate", response_model=PlanGenerateResponse)
def generate_travel_plan(payload: TripGenerateRequest) -> PlanGenerateResponse:
    start_time = time.perf_counter()

    pref = payload.travel_preferences or payload.travel_style or "adventure"
    src = payload.source_location or "Delhi"

    try:
        report, is_mock = plan_trip(
            destination=payload.destination,
            budget=payload.budget,
            days=payload.days,
            travel_preferences=pref,
            source_location=src,
            force_mock=bool(payload.mock),
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate travel plan: {str(exc)}",
        )

    duration = time.perf_counter() - start_time

    return PlanGenerateResponse(
        source_location=src,
        destination=payload.destination,
        budget=payload.budget,
        days=payload.days,
        travel_preferences=pref,
        report=report,
        execution_time_seconds=round(duration, 2),
        is_mock=is_mock,
    )
