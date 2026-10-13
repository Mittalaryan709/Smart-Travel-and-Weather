# AI Multi-Agent Travel Planner & Weather

An upgraded full-stack intelligent travel planner powered by a **React + TypeScript** frontend, a **FastAPI** REST backend, **SQLite** database persistence, and a sequential **CrewAI** multi-agent workflow (Weather, Budget, Planner, Executive Editor) using **Groq (LLaMA 3.1)** and **OpenWeatherMap**.

The legacy **Streamlit** application (`app.py`) is also preserved and remains fully functional.

---

## Architecture Overview

```
                      ┌──────────────────────────────────────────────┐
                      │          React + TypeScript Frontend         │
                      │          (Vite + Tailwind / Modern UI)       │
                      │  - Travel Planning Form                      │
                      │  - Agent Progression Indicator               │
                      │  - Markdown Itinerary Viewer & Exporter      │
                      │  - Saved Trips History Manager (SQLite)      │
                      └──────────────────────┬───────────────────────┘
                                             │ HTTP / JSON
                                             ▼
                      ┌──────────────────────────────────────────────┐
                      │             FastAPI Backend (REST API)       │
                      │  - POST /api/plans/generate                  │
                      │  - GET/POST/DELETE /api/trips (SQLite)       │
                      │  - GET /api/health & /api/settings/status    │
                      └──────────────┬──────────────────┬────────────┘
                                     │                  │
                     SQLite Storage  ▼                  ▼ Multi-Agent Orchestration
                      ┌──────────────────────┐  ┌────────────────────────────────────┐
                      │ trips.db (SQLite)    │  │ Existing CrewAI Agents & Tools     │
                      │ - id, destination,   │  │ - Weather Agent (OpenWeatherMap)   │
                      │   budget, days,      │  │ - Budget Agent (Cost Calculator)   │
                      │   travel_style,      │  │ - Planner Agent (Itinerary Plan)   │
                      │   report, created_at │  │ - Final Agent (Markdown Synthesis) │
                      └──────────────────────┘  └────────────────────────────────────┘
```

---

## Project Structure

```
Smart-Travel-and-Weather/
├── backend/
│   ├── app/
│   │   ├── database.py       # SQLite connection, schema & CRUD queries
│   │   ├── main.py           # FastAPI entry point & CORS
│   │   ├── models.py         # Pydantic schemas & validation
│   │   ├── routers/
│   │   │   ├── health.py     # Health & configuration status endpoints
│   │   │   ├── plans.py      # Plan generation router
│   │   │   └── trips.py      # SQLite trips CRUD endpoints
│   │   └── services/
│   │       └── crew_service.py # CrewAI runner & simulation fallback
│   └── tests/
│       └── test_api.py       # Pytest automated API & SQLite tests
├── frontend/
│   ├── src/
│   │   ├── components/       # Header, TripForm, ItineraryView, SavedTripsModal
│   │   ├── services/api.ts   # Frontend API client
│   │   ├── types.ts          # TypeScript interfaces
│   │   ├── App.tsx           # Main application view
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts        # Vite config with backend proxy
├── agents/                   # Preserved CrewAI agents
│   ├── weather_agent.py
│   ├── budget_agent.py
│   ├── planner_agent.py
│   └── final_agent.py
├── tools/                    # Preserved tools
│   ├── weather_tool.py
│   └── cost_calculator.py
├── tasks/                    # Preserved tasks & Crew builder
│   └── travel_tasks.py
├── config/                   # Preserved settings
│   └── settings.py
├── app.py                    # Preserved Streamlit UI
├── requirements.txt
├── .env.example
└── README.md
```

---

## Getting Started

### 1. Prerequisites
- **Python**: 3.10 to 3.13 (Python 3.12 recommended; configured in `.venv`)
- **Node.js**: v18+ (tested on v24)
- **Git**

### 2. Environment Setup

Copy `.env.example` to `.env` and insert your API keys (optional for simulation mode):
```bash
cp .env.example .env
```
- `GROQ_API_KEY`: Groq API key (from https://console.groq.com/)
- `WEATHER_API_KEY`: OpenWeatherMap API key (from https://openweathermap.org/)

> Note: If API keys are not provided, the system seamlessly operates in **simulation fallback mode** using deterministic heuristic tools, enabling offline development and testing.

---

## Running the Application

### Option A: Modern Full-Stack (React + FastAPI) - Recommended

**Terminal 1 — Run Backend (FastAPI):**
```powershell
.\.venv\Scripts\Activate.ps1
uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
- API is live at: `http://127.0.0.1:8000`
- Interactive Swagger docs at: `http://127.0.0.1:8000/docs`

**Terminal 2 — Run Frontend (React + TypeScript):**
```powershell
cd frontend
npm run dev
```
- Web UI is live at: `http://127.0.0.1:5173`

---

### Option B: Legacy Streamlit Application

```powershell
.\.venv\Scripts\Activate.ps1
streamlit run app.py
```

---

## Running Tests

Run the automated test suite verifying health checks, validation constraints, and SQLite persistence:

```powershell
.\.venv\Scripts\pytest backend/tests/test_api.py -v
```

---

## License
Use and modify freely for learning and product prototyping.
