export type TravelStyle =
  | 'luxury'
  | 'budget'
  | 'adventure'
  | 'family'
  | 'solo'
  | 'business'
  | 'romantic';

export interface TripInputs {
  destination: string;
  budget: number;
  days: number;
  travel_style: TravelStyle;
  mock?: boolean;
}

export interface PlanResponse {
  destination: string;
  budget: number;
  days: number;
  travel_style: string;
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
  mode: 'live_crewai' | 'simulation_fallback';
  instructions: string;
}
