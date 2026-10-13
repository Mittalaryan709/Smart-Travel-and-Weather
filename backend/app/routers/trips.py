"""
CRUD endpoints for saved trip plans stored in SQLite.
"""

from __future__ import annotations

from typing import List
from fastapi import APIRouter, HTTPException, status

from backend.app.database import create_trip, delete_trip, get_trip, list_trips
from backend.app.models import TripResponse, TripSaveRequest

router = APIRouter(prefix="/api/trips", tags=["trips"])


@router.get("", response_model=List[TripResponse])
def get_all_trips(limit: int = 100) -> List[TripResponse]:
    """Retrieve all saved trip plans."""
    records = list_trips(limit=limit)
    return [TripResponse(**r) for r in records]


@router.post("", response_model=TripResponse, status_code=status.HTTP_201_CREATED)
def save_trip(payload: TripSaveRequest) -> TripResponse:
    """Save an itinerary to SQLite database."""
    record = create_trip(
        destination=payload.destination,
        budget=payload.budget,
        days=payload.days,
        travel_style=payload.travel_style,
        report=payload.report,
    )
    return TripResponse(**record)


@router.get("/{trip_id}", response_model=TripResponse)
def get_single_trip(trip_id: int) -> TripResponse:
    """Retrieve a single saved trip by ID."""
    record = get_trip(trip_id)
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Trip with ID {trip_id} not found.",
        )
    return TripResponse(**record)


@router.delete("/{trip_id}", status_code=status.HTTP_200_OK)
def remove_trip(trip_id: int):
    """Delete a saved trip by ID."""
    success = delete_trip(trip_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Trip with ID {trip_id} not found.",
        )
    return {"status": "deleted", "id": trip_id}
