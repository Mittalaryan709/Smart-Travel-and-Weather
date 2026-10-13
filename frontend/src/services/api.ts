import { HealthStatus, PlanResponse, SavedTrip, SettingsStatus, TripInputs } from '../types';

const API_BASE = '/api';

export async function checkHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) {
    throw new Error(`Health check failed: ${res.statusText}`);
  }
  return res.json();
}

export async function getSettingsStatus(): Promise<SettingsStatus> {
  const res = await fetch(`${API_BASE}/settings/status`);
  if (!res.ok) {
    throw new Error(`Failed to fetch settings: ${res.statusText}`);
  }
  return res.json();
}

export async function generatePlan(inputs: TripInputs): Promise<PlanResponse> {
  const res = await fetch(`${API_BASE}/plans/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(inputs),
  });

  if (!res.ok) {
    let errorMsg = `Server error (${res.status})`;
    try {
      const errData = await res.json();
      if (errData.detail) {
        errorMsg = typeof errData.detail === 'string' 
          ? errData.detail 
          : JSON.stringify(errData.detail);
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(errorMsg);
  }

  return res.json();
}

export async function getSavedTrips(): Promise<SavedTrip[]> {
  const res = await fetch(`${API_BASE}/trips`);
  if (!res.ok) {
    throw new Error(`Failed to load saved trips: ${res.statusText}`);
  }
  return res.json();
}

export async function saveTrip(payload: {
  destination: string;
  budget: number;
  days: number;
  travel_style: string;
  report: string;
}): Promise<SavedTrip> {
  const res = await fetch(`${API_BASE}/trips`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Failed to save trip: ${res.statusText}`);
  }
  return res.json();
}

export async function deleteTrip(tripId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/trips/${tripId}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error(`Failed to delete trip: ${res.statusText}`);
  }
}
