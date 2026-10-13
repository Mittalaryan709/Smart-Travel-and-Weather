"""
Application configuration loaded from environment variables and local AI services.
Supports both Ollama (e.g. LLaMA 3.2 local) and Groq cloud API.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from dotenv import load_dotenv

_ROOT = Path(__file__).resolve().parents[1]
for candidate in (_ROOT, _ROOT.parent):
    load_dotenv(candidate / ".env", override=False)


@dataclass(frozen=True)
class Settings:
    llm_provider: str = "ollama"
    ollama_model: str = "llama3.2"
    ollama_base_url: str = "http://localhost:11434"
    groq_api_key: str = ""
    weather_api_key: str = ""
    groq_model: str = "llama-3.1-8b-instant"
    weather_timeout_s: float = 20.0
    http_max_retries: int = 3


def get_settings() -> Settings:
    groq = (os.getenv("GROQ_API_KEY") or "").strip()
    weather = (os.getenv("WEATHER_API_KEY") or "").strip()
    groq_model = (os.getenv("GROQ_MODEL") or "llama-3.1-8b-instant").strip()
    ollama_model = (os.getenv("OLLAMA_MODEL") or "llama3.2").strip()
    ollama_base = (os.getenv("OLLAMA_BASE_URL") or "http://localhost:11434").strip()

    provider = os.getenv("LLM_PROVIDER")
    if not provider:
        provider = "groq" if (groq and groq != "your_groq_api_key_here") else "ollama"

    return Settings(
        llm_provider=provider,
        ollama_model=ollama_model,
        ollama_base_url=ollama_base,
        groq_api_key=groq,
        weather_api_key=weather,
        groq_model=groq_model,
        weather_timeout_s=20.0,
        http_max_retries=3,
    )