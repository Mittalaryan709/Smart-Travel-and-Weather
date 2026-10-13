# Smart Travel & Weather Planning Agent

An intelligent multi-agent travel planning system built with **FastAPI**, **React + TypeScript**, **SQLite**, and **Streamlit**, powered by **Ollama (LLaMA 3.2)**, **CrewAI**, and **OpenWeatherMap**.

It generates day-wise travel itineraries featuring authentic landmarks, real weather forecasts, budget analysis, and packing lists matching the layout and structure shown in the screenshots.

---

## Features

- **Multi-Agent Travel Planning**:
  - **Destination Overview**: Cultural, historical, and geographical summary of the destination.
  - **Weather Forecast**: Atmospheric conditions, temperatures, rain probability, and best travel windows.
  - **Estimated Budget**: lodging, food, local transport, and activity allocations with money-saving strategies.
  - **Best Time to Visit**: Ideal season and daytime activity windows.
  - **Day-wise Travel Plan**: Location-aware daily itinerary with real famous landmarks (e.g. Delhi to Manali: Hidimba Devi Temple, Solang Valley, Vashisht Hot Springs; or Delhi: Red Fort, Chandni Chowk, India Gate, Qutub Minar, etc.).
  - **Packing List**: Essential gear tailored to destination climate and activities.
- **In-Built Ollama (LLaMA 3.2)**: Automatically uses your local Ollama instance (`http://localhost:11434` with model `llama3.2`) or cloud Groq API.
- **Dual UI Support**:
  1. **Streamlit UI** (`app.py`): Clean, fast UI on `http://localhost:8501`.
  2. **React + TypeScript + FastAPI**: Full-stack web application with SQLite database on `http://localhost:5173`.
- **SQLite Persistence**: Stores and manages trips locally.

---

## Project Structure

```
Smart-Travel-and-Weather/
├── app.py                     # Streamlit application matching screenshot UI
├── backend/
│   ├── app/
│   │   ├── database.py        # SQLite persistence (trips.db)
│   │   ├── main.py            # FastAPI entry point & CORS
│   │   ├── models.py          # Request validation (source, destination, days, budget)
│   │   ├── routers/           # REST endpoints (/api/plans, /api/trips, /api/health)
│   │   └── services/          # CrewAI & Ollama service bridge
│   └── tests/
│       └── test_api.py        # Pytest test suite
├── frontend/                  # React + TypeScript UI
│   ├── src/
│   │   ├── components/        # Header, TripForm, ItineraryView
│   │   ├── services/api.ts    # Backend API client
│   │   └── App.tsx            # Main frontend view
│   ├── package.json
│   └── vite.config.ts         # Vite config with backend proxy
├── agents/                    # CrewAI agents (weather, budget, planner, final)
├── tools/                     # Weather tool & cost calculator
├── tasks/travel_tasks.py      # Multi-agent orchestrator & location-aware engine
├── config/settings.py         # Configuration for Ollama & Groq
├── requirements.txt           # Python dependencies
└── README.md
```

---

## Quick Start & Run Instructions

### 1. Prerequisites
- **Python 3.10 – 3.13** (configured in `.venv`)
- **Node.js 18+** (for React frontend)
- **Ollama with LLaMA 3.2** (optional but recommended for local AI):
  ```bash
  ollama run llama3.2
  ```

---

### Option A: Run the Streamlit Application (As in Screenshots)

1. Open PowerShell in the project directory:
   ```powershell
   cd "E:\Smart-Travel-and-Weather"
   ```
2. Activate the virtual environment:
   ```powershell
   .\.venv\Scripts\Activate.ps1
   ```
3. Launch Streamlit:
   ```powershell
   streamlit run app.py
   ```
4. Open your browser at **`http://localhost:8501`**.

---

### Option B: Run Full-Stack (React + TypeScript + FastAPI)

**Terminal 1 — Start the FastAPI Backend:**
```powershell
cd "E:\Smart-Travel-and-Weather"
.\.venv\Scripts\Activate.ps1
uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
- API is running at: `http://127.0.0.1:8000`
- API documentation: `http://127.0.0.1:8000/docs`

**Terminal 2 — Start the React Frontend:**
```powershell
cd "E:\Smart-Travel-and-Weather\frontend"
npm run dev
```
- Open your browser at **`http://127.0.0.1:5173`**.

---

## Configuration (`.env`)

Create a `.env` file in the root directory if you want to customize settings:

```env
# AI Model Provider: ollama (default) or groq
LLM_PROVIDER=ollama
OLLAMA_MODEL=llama3.2
OLLAMA_BASE_URL=http://localhost:11434

# Optional: Groq Cloud API (if using Groq instead of Ollama)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant

# Optional: OpenWeatherMap API key for live meteorological forecast
WEATHER_API_KEY=your_openweather_api_key_here
```

---

## Running Automated Tests

Run backend tests verifying health, validation, planning, and SQLite storage:

```powershell
.\.venv\Scripts\pytest backend/tests/test_api.py -v
```

---

## License
Use and modify freely for learning and product prototyping.
