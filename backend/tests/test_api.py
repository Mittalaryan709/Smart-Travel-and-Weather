"""
Backend API and SQLite integration tests.
"""

from __future__ import annotations

import sys
from pathlib import Path
import pytest
from fastapi.testclient import TestClient

# Ensure root is on sys.path
_REPO_ROOT = Path(__file__).resolve().parents[2]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from backend.app.main import app
from backend.app.database import init_db

client = TestClient(app)


@pytest.fixture(autouse=True)
def setup_database():
    init_db()


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "app_name" in data
    assert "crewai_ready" in data


def test_settings_status_endpoint():
    response = client.get("/api/settings/status")
    assert response.status_code == 200
    data = response.json()
    assert "groq_api_key_configured" in data
    assert "mode" in data


def test_validation_empty_destination():
    response = client.post(
        "/api/plans/generate",
        json={
            "destination": "   ",
            "budget": 1000,
            "days": 4,
            "travel_style": "budget",
        },
    )
    assert response.status_code == 422


def test_validation_negative_budget():
    response = client.post(
        "/api/plans/generate",
        json={
            "destination": "Paris",
            "budget": -100,
            "days": 4,
            "travel_style": "budget",
        },
    )
    assert response.status_code == 422


def test_validation_invalid_days():
    response = client.post(
        "/api/plans/generate",
        json={
            "destination": "Paris",
            "budget": 1000,
            "days": 100,  # exceeds max 60
            "travel_style": "budget",
        },
    )
    assert response.status_code == 422


def test_generate_plan_mock():
    response = client.post(
        "/api/plans/generate",
        json={
            "source_location": "Delhi",
            "destination": "Manali",
            "budget": 4000,
            "days": 4,
            "travel_preferences": "adventure",
            "mock": True,
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["destination"] == "Manali"
    assert data["days"] == 4
    assert "Destination Overview" in data["report"]
    assert "Weather Forecast" in data["report"]
    assert "Day-wise Travel Plan" in data["report"]
    assert "Day 1:" in data["report"]



def test_trips_sqlite_crud_lifecycle():
    # 1. Create trip
    payload = {
        "destination": "Barcelona,ES",
        "budget": 1500.0,
        "days": 4,
        "travel_style": "solo",
        "report": "# Barcelona Solo Trip\n\nEnjoy the architecture and beaches.",
    }
    create_resp = client.post("/api/trips", json=payload)
    assert create_resp.status_code == 201
    trip_data = create_resp.json()
    trip_id = trip_data["id"]
    assert trip_id is not None
    assert trip_data["destination"] == "Barcelona,ES"

    # 2. List trips
    list_resp = client.get("/api/trips")
    assert list_resp.status_code == 200
    trips = list_resp.json()
    assert any(t["id"] == trip_id for t in trips)

    # 3. Get single trip
    get_resp = client.get(f"/api/trips/{trip_id}")
    assert get_resp.status_code == 200
    assert get_resp.json()["destination"] == "Barcelona,ES"

    # 4. Delete trip
    del_resp = client.delete(f"/api/trips/{trip_id}")
    assert del_resp.status_code == 200

    # 5. Verify deleted
    get_del_resp = client.get(f"/api/trips/{trip_id}")
    assert get_del_resp.status_code == 404
