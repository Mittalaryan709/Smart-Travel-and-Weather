"""
Plan generation endpoint connecting to CrewAI multi-agent workflow.
"""

from __future__ import annotations

import time
from fastapi import APIRouter, HTTPException, status

from backend.app.models import PlanGenerateResponse, TripGenerateRequest
from backend.app.services.crew_service import plan_trip

router = APIRouter(prefix="/api/plans", tags=["plans"])


@router.post("/generate", response_model=PlanGenerateResponse)
def generate_travel_plan(payload: TripGenerateRequest) -> PlanGenerateResponse:
    """
    Trigger the multi-agent travel planning workflow.
    Agents: Weather -> Budget -> Planner -> Final Synthesizer.
    """
    start_time = time.perf_counter()

    try:
        report, is_mock = plan_trip(
            destination=payload.destination,
            budget=payload.budget,
            days=payload.days,
            travel_style=payload.travel_style,
            force_mock=bool(payload.mock),
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate travel plan: {str(exc)}",
        )

    duration = time.perf_counter() - start_time

    return PlanGenerateResponse(
        destination=payload.destination,
        budget=payload.budget,
        days=payload.days,
        travel_style=payload.travel_style,
        report=report,
        execution_time_seconds=round(duration, 2),
        is_mock=is_mock,
    )
