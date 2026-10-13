"""
Main FastAPI entry point for AI Multi-Agent Travel Planner.
"""

from __future__ import annotations

import sys
from pathlib import Path
from contextlib import asynccontextmanager

# Ensure repository root is on sys.path
_REPO_ROOT = Path(__file__).resolve().parents[2]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.database import init_db
from backend.app.routers import health, plans, trips


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize SQLite database
    init_db()
    yield
    # Shutdown logic if any


app = FastAPI(
    title="AI Multi-Agent Travel Planner API",
    description="REST API for CrewAI Travel Planner, OpenWeather integration, and SQLite persistence",
    version="2.0.0",
    lifespan=lifespan,
)

# Enable CORS for frontend applications
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "*",  # Allow any local origin for development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include endpoint routers
app.include_router(health.router)
app.include_router(plans.router)
app.include_router(trips.router)


@app.get("/")
def root():
    return {
        "message": "AI Multi-Agent Travel Planner API is running.",
        "documentation": "/docs",
        "health": "/api/health",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=8000, reload=True)
