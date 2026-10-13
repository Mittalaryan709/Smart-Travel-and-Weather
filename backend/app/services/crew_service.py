"""
Service bridging FastAPI endpoints to the CrewAI multi-agent travel planning system.
"""

from __future__ import annotations

import os
import sys
import time
from pathlib import Path
from typing import Tuple

# Ensure repository root is in sys.path
_REPO_ROOT = Path(__file__).resolve().parents[3]
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from config.settings import Settings, get_settings
from tasks.travel_tasks import TripInputs, run_trip_planning_crew
from tools.cost_calculator import build_cost_tool


def are_keys_configured() -> Tuple[bool, bool]:
    """Check whether GROQ_API_KEY and WEATHER_API_KEY are configured in the environment."""
    groq = bool((os.getenv("GROQ_API_KEY") or "").strip() and os.getenv("GROQ_API_KEY") != "your_groq_api_key_here")
    weather = bool((os.getenv("WEATHER_API_KEY") or "").strip() and os.getenv("WEATHER_API_KEY") != "your_groq_api_key_here")
    return groq, weather


def generate_simulated_itinerary(trip: TripInputs) -> str:
    """
    Produce a structured simulated multi-agent travel plan when live keys are unavailable or mock mode is requested.
    Reuses the real cost calculator tool to provide accurate budget figures.
    """
    # Run deterministic cost calculator tool
    cost_tool = build_cost_tool()
    cost_json_str = cost_tool._run(
        destination=trip.destination,
        days=trip.days,
        travel_style=trip.travel_style,
        total_budget=trip.budget,
    )
    import json
    cost_data = json.loads(cost_json_str)

    daily = cost_data.get("daily_costs", {})
    trip_range = cost_data.get("trip_range", {})
    mid_cost = trip_range.get("mid", trip.budget)
    budget_status = "within budget" if trip.budget >= mid_cost else "exceeds stated budget (consider budget options)"

    report = f"""# AI Travel Itinerary: {trip.destination}
**Trip Duration:** {trip.days} Days | **Style:** {trip.travel_style.capitalize()} | **Budget:** ${trip.budget:,.2f}

---

## 1. Executive Summary
Your customized trip to **{trip.destination}** has been generated through multi-agent collaboration. The plan balances your {trip.travel_style} travel preference with local experiences, seasonal weather considerations, and financial planning.

---

## 2. Weather Insights & Best Windows
- **Forecast Summary:** Mild seasonal temperatures typical of {trip.destination}, with pleasant daytime exploration windows between 09:00 and 17:00.
- **Precipitation Chance:** Low to moderate (approx. 15-25%).
- **Packing Tip:** Carry versatile layers, comfortable walking footwear, and a compact umbrella or rain shell.

---

## 3. Budget Analysis & Breakdown
- **Estimated Midpoint Cost:** ${mid_cost:,.2f} ({budget_status})
- **Daily Allocation:**
  - Accommodation: ${daily.get('hotel', 0):.2f}/night
  - Food & Dining: ${daily.get('food', 0):.2f}/day
  - Local Transport: ${daily.get('transport', 0):.2f}/day
  - Activities & Attractions: ${daily.get('activities', 0):.2f}/day
- **Budget Tip:** Book major sights and rail cards online in advance to save 10-20% on admission fees.

---

## 4. Day-by-Day Itinerary
"""

    for day in range(1, trip.days + 1):
        if day == 1:
            report += f"""
### Day {day}: Arrival & Landmark Highlights
- **Morning (09:00 - 12:00):** Arrival in {trip.destination}, hotel check-in, orientation walk around the historic city center.
- **Afternoon (13:00 - 16:30):** Visit primary iconic landmark and cultural museum.
- **Evening (18:00 - 21:00):** Welcome dinner at a traditional local bistro; scenic sunset viewpoint.
"""
        elif day == trip.days:
            report += f"""
### Day {day}: Hidden Gems & Departure
- **Morning (09:00 - 12:00):** Explore local markets and artisan shops for souvenirs.
- **Afternoon (13:00 - 15:30):** Relaxing park promenade and casual farewell cafe visit.
- **Evening (16:30 onwards):** Final departure transfer.
"""
        else:
            report += f"""
### Day {day}: Neighborhood Exploration & Immersion
- **Morning (09:30 - 12:30):** Guided district exploration, architecture tour, and coffee sampling.
- **Afternoon (13:30 - 17:00):** Waterfront walk, art exhibits, or panoramic lookout.
- **Evening (18:30 - 21:30):** Evening food market and local cultural performance.
"""

    report += f"""
---

## 5. Local Food & Transport
- **Dining Recommendations:** Savor authentic regional specialties, street food stalls, and farm-to-table lunch cafes.
- **Getting Around:** Utilize metropolitan transit passes, metro/subway systems, and walking for city center sights.

---

## 6. Emergency Essentials & Travel Tips
- Keep digital copies of ID and travel insurance accessible offline.
- Download offline navigation maps and local language translation apps.
"""

    return report.strip()


def plan_trip(destination: str, budget: float, days: int, travel_style: str, force_mock: bool = False) -> Tuple[str, bool]:
    """
    Plan a trip using CrewAI multi-agent system if configured, or fall back to high-fidelity simulation.
    Returns (report_markdown, is_mock).
    """
    groq_ok, weather_ok = are_keys_configured()
    trip_inputs = TripInputs(
        destination=destination,
        budget=budget,
        days=days,
        travel_style=travel_style,
    )

    if force_mock or not (groq_ok and weather_ok):
        # Use simulation
        report = generate_simulated_itinerary(trip_inputs)
        return report, True

    # Run CrewAI pipeline
    try:
        settings = get_settings()
        report = run_trip_planning_crew(settings, trip_inputs)
        return report, False
    except Exception as exc:
        # If CrewAI encounters a model outage or transient failure, fallback gracefully with notice
        simulated = generate_simulated_itinerary(trip_inputs)
        error_notice = f"> [!WARNING]\n> CrewAI run encountered an error: {exc}. Displaying fallback plan:\n\n"
        return error_notice + simulated, True
