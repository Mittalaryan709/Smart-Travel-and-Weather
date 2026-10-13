export interface TripInputs {
  source_location?: string;
  destination: string;
  budget: number;
  days: number;
  travel_preferences?: string;
  travel_style?: string;
  mock?: boolean;
}

export interface PlanResponse {
  source_location: string;
  destination: string;
  budget: number;
  days: number;
  travel_preferences: string;
  report: string;
  execution_time_seconds: number;
  is_mock: boolean;
}

export interface SavedTrip {
  id: number;
  destination: string;
  budget: number;
  days: number;
  travel_style: string;
  report: string;
  created_at: string;
}

export interface HealthStatus {
  status: string;
  app_name: string;
  version: string;
  crewai_ready: boolean;
  groq_api_key_set: boolean;
  weather_api_key_set: boolean;
}

export interface SettingsStatus {
  groq_api_key_configured: boolean;
  weather_api_key_configured: boolean;
  mode: string;
  instructions: string;
}
