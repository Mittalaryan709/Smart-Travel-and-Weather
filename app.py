"""
Streamlit application for Smart Travel & Weather Planning Agent.
"""

from __future__ import annotations

import sys
from pathlib import Path

_APP_DIR = Path(__file__).resolve().parent
if str(_APP_DIR) not in sys.path:
    sys.path.insert(0, str(_APP_DIR))

import streamlit as st

from config.settings import get_settings
from tasks.travel_tasks import TripInputs, run_trip_planning_crew


def init_page() -> None:
    st.set_page_config(
        page_title="Smart Travel & Weather Planning Agent",
        page_icon="✈️",
        layout="wide",
        initial_sidebar_state="collapsed",
    )

    st.markdown(
        """
        <style>
          .block-container {
            padding-top: 2rem;
            padding-bottom: 2rem;
            max-width: 1200px;
          }
          div.stButton > button:first-child {
            background-color: #ff4b4b;
            color: white;
            border: 0;
            border-radius: 6px;
            font-weight: 500;
            padding: 0.5rem 1.25rem;
          }
          div.stButton > button:first-child:hover {
            background-color: #ff3333;
            color: white;
          }
          .success-banner {
            background-color: #134e2f;
            color: #4ade80;
            padding: 0.85rem 1.25rem;
            border-radius: 6px;
            margin-top: 1rem;
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
          }
        </style>
        """,
        unsafe_allow_html=True,
    )


def main() -> None:
    init_page()

    st.title("Smart Travel & Weather Planning Agent")
    st.caption("CrewAI multi-agent crew · LangChain Groq · OpenWeatherMap live forecasts")

    col1, col2 = st.columns(2, gap="medium")

    with col1:
        source_location = st.text_input(
            "Source location",
            value="delhi",
            key="source_location"
        )
        destination = st.text_input(
            "Destination",
            value="manali",
            key="destination"
        )
        budget = st.text_input(
            "Budget",
            value="4000",
            key="budget"
        )

    with col2:
        days = st.number_input(
            "Number of days",
            min_value=1,
            max_value=60,
            value=4,
            step=1,
            key="days"
        )
        travel_preferences = st.text_area(
            "Travel preferences",
            value="adventure",
            height=68,
            key="travel_preferences"
        )

    generate = st.button("Generate travel plan", type="primary")

    if "report" not in st.session_state:
        st.session_state.report = ""

    if generate:
        dest = (destination or "").strip()
        src = (source_location or "").strip()

        if not dest:
            st.error("Please enter a destination.")
            return

        try:
            budget_val = float(budget.replace(",", "").strip())
        except ValueError:
            budget_val = 4000.0

        trip = TripInputs(
            source_location=src or "Delhi",
            destination=dest,
            budget=budget_val,
            days=int(days),
            travel_preferences=travel_preferences or "adventure",
        )

        settings = get_settings()

        with st.spinner("Generating plan..."):
            try:
                report = run_trip_planning_crew(settings, trip)
                st.session_state.report = report
            except Exception as exc:
                st.error(f"Planning failed: {exc}")
                return

    if st.session_state.report:
        st.markdown('<div class="success-banner">Done.</div>', unsafe_allow_html=True)
        st.markdown(st.session_state.report)


if __name__ == "__main__":
    main()
