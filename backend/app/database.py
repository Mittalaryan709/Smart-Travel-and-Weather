"""
SQLite Database module for storing and managing persistent trip plans.
"""

from __future__ import annotations

import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Optional

# Locate database in root or backend directory
_DB_PATH = Path(__file__).resolve().parents[2] / "trips.db"


def get_db_path() -> Path:
    return _DB_PATH


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(str(_DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Initialize database tables."""
    conn = get_connection()
    try:
        with conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS trips (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    destination TEXT NOT NULL,
                    budget REAL NOT NULL,
                    days INTEGER NOT NULL,
                    travel_style TEXT NOT NULL,
                    report TEXT NOT NULL,
                    created_at TEXT NOT NULL
                )
                """
            )
            # Create an index on created_at for fast descending queries
            conn.execute(
                """
                CREATE INDEX IF NOT EXISTS idx_trips_created_at
                ON trips (created_at DESC)
                """
            )
    finally:
        conn.close()


def create_trip(
    destination: str,
    budget: float,
    days: int,
    travel_style: str,
    report: str,
    created_at: Optional[str] = None,
) -> dict[str, Any]:
    """Insert a new trip into SQLite and return its record."""
    if not created_at:
        created_at = datetime.now(timezone.utc).isoformat()

    conn = get_connection()
    try:
        with conn:
            cursor = conn.execute(
                """
                INSERT INTO trips (destination, budget, days, travel_style, report, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (destination, budget, days, travel_style, report, created_at),
            )
            trip_id = cursor.lastrowid
        return {
            "id": trip_id,
            "destination": destination,
            "budget": budget,
            "days": days,
            "travel_style": travel_style,
            "report": report,
            "created_at": created_at,
        }
    finally:
        conn.close()


def list_trips(limit: int = 100) -> list[dict[str, Any]]:
    """Retrieve all trips ordered by created_at DESC."""
    conn = get_connection()
    try:
        cursor = conn.execute(
            """
            SELECT id, destination, budget, days, travel_style, report, created_at
            FROM trips
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        )
        rows = cursor.fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()


def get_trip(trip_id: int) -> Optional[dict[str, Any]]:
    """Retrieve a single trip by ID."""
    conn = get_connection()
    try:
        cursor = conn.execute(
            """
            SELECT id, destination, budget, days, travel_style, report, created_at
            FROM trips
            WHERE id = ?
            """,
            (trip_id,),
        )
        row = cursor.fetchone()
        return dict(row) if row else None
    finally:
        conn.close()


def delete_trip(trip_id: int) -> bool:
    """Delete a trip by ID. Returns True if deleted, False if not found."""
    conn = get_connection()
    try:
        with conn:
            cursor = conn.execute(
                """
                DELETE FROM trips
                WHERE id = ?
                """,
                (trip_id,),
            )
            return cursor.rowcount > 0
    finally:
        conn.close()
