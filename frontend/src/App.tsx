import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { StatusBanner } from './components/StatusBanner';
import { TripForm } from './components/TripForm';
import { LoadingProgress } from './components/LoadingProgress';
import { ItineraryView } from './components/ItineraryView';
import { SavedTripsModal } from './components/SavedTripsModal';
import {
  checkHealth,
  deleteTrip,
  generatePlan,
  getSavedTrips,
  getSettingsStatus,
  saveTrip,
} from './services/api';
import { HealthStatus, PlanResponse, SavedTrip, SettingsStatus, TripInputs } from './types';
import { CloudSun, Calculator, Compass, Sparkles, Database, CheckCircle2, AlertCircle } from 'lucide-react';

export function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [settings, setSettings] = useState<SettingsStatus | null>(null);
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [loadingDestination, setLoadingDestination] = useState('');
  const [currentPlan, setCurrentPlan] = useState<PlanResponse | null>(null);
  const [isCurrentPlanSaved, setIsCurrentPlanSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initial load
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    try {
      const [h, s, trips] = await Promise.all([
        checkHealth().catch(() => null),
        getSettingsStatus().catch(() => null),
        getSavedTrips().catch(() => []),
      ]);
      setHealth(h);
      setSettings(s);
      setSavedTrips(trips);
    } catch (err) {
      console.error('Failed to load initial application state', err);
    }
  };

  const handleGenerate = async (inputs: TripInputs) => {
    setError(null);
    setIsLoading(true);
    setLoadingDestination(inputs.destination);
    setIsCurrentPlanSaved(false);

    try {
      const plan = await generatePlan(inputs);
      setCurrentPlan(plan);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred while generating your plan.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCurrentPlan = async () => {
    if (!currentPlan) return;
    try {
      const saved = await saveTrip({
        destination: currentPlan.destination,
        budget: currentPlan.budget,
        days: currentPlan.days,
        travel_style: currentPlan.travel_style,
        report: currentPlan.report,
      });
      setSavedTrips((prev) => [saved, ...prev]);
      setIsCurrentPlanSaved(true);
    } catch (err) {
      alert('Failed to save trip to SQLite database.');
      console.error(err);
    }
  };

  const handleDeleteTrip = async (id: number) => {
    try {
      await deleteTrip(id);
      setSavedTrips((prev) => prev.filter((t) => t.id !== id));
      if (currentPlan && isCurrentPlanSaved) {
        setIsCurrentPlanSaved(false);
      }
    } catch (err) {
      alert('Failed to delete trip.');
      console.error(err);
    }
  };

  const handleSelectSavedTrip = (trip: SavedTrip) => {
    setCurrentPlan({
      destination: trip.destination,
      budget: trip.budget,
      days: trip.days,
      travel_style: trip.travel_style,
      report: trip.report,
      execution_time_seconds: 0.1,
      is_mock: false,
    });
    setIsCurrentPlanSaved(true);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        health={health}
        savedCount={savedTrips.length}
        onOpenSaved={() => setIsSavedModalOpen(true)}
      />

      <StatusBanner settings={settings} />

      {/* Main Content Area */}
      <main style={{
        maxWidth: '1280px',
        width: '100%',
        margin: '1.75rem auto',
        padding: '0 1.5rem',
        flex: 1,
      }}>
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem 1.25rem',
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '12px',
            color: '#fca5a5',
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
          }}>
            <AlertCircle size={20} color="#ef4444" style={{ flexShrink: 0 }} />
            <div style={{ flex: 1 }}>{error}</div>
            <button
              onClick={() => setError(null)}
              style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 420px) 1fr',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Left Column: Form */}
          <div>
            <TripForm
              onSubmit={handleGenerate}
              isLoading={isLoading}
              defaultMock={settings?.mode === 'simulation_fallback'}
            />
          </div>

          {/* Right Column: Output or Placeholder */}
          <div>
            {isLoading ? (
              <LoadingProgress destination={loadingDestination} />
            ) : currentPlan ? (
              <ItineraryView
                plan={currentPlan}
                onSave={handleSaveCurrentPlan}
                isSaved={isCurrentPlanSaved}
              />
            ) : (
              <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <div style={{
                  display: 'inline-flex',
                  padding: '0.75rem',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(59, 130, 246, 0.15)',
                  marginBottom: '1rem',
                }}>
                  <Sparkles size={28} color="#60a5fa" />
                </div>

                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.5rem' }}>
                  Next-Gen AI Travel Engineering
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Enter your destination, budget, and travel preferences on the left to orchestrate four
                  specialized autonomous agents to engineer your complete personalized itinerary.
                </p>

                {/* Agent Feature Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
                  <div style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <CloudSun size={18} color="#60a5fa" />
                      <h4 style={{ fontSize: '0.925rem', fontWeight: 700, color: '#e2e8f0' }}>Weather Intelligence</h4>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Pulls live OpenWeatherMap temperature and rain forecast to generate packing advice.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Calculator size={18} color="#34d399" />
                      <h4 style={{ fontSize: '0.925rem', fontWeight: 700, color: '#e2e8f0' }}>Budget Optimization</h4>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Deterministic cost calculator distributes accommodation, food, and transport limits.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Compass size={18} color="#f59e0b" />
                      <h4 style={{ fontSize: '0.925rem', fontWeight: 700, color: '#e2e8f0' }}>Daily Itinerary</h4>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Senior Travel Planner designs morning, afternoon, and evening schedules with local gems.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Database size={18} color="#a855f7" />
                      <h4 style={{ fontSize: '0.925rem', fontWeight: 700, color: '#e2e8f0' }}>SQLite Persistence</h4>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Save your best travel plans locally in SQLite, review past itineraries anytime, and export.
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  fontSize: '0.825rem',
                  color: '#10b981',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                }}>
                  <CheckCircle2 size={16} />
                  <span>Streamlit UI (`app.py`) preserved and fully operational alongside React & FastAPI.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Saved Trips Modal */}
      <SavedTripsModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        trips={savedTrips}
        onSelectTrip={handleSelectSavedTrip}
        onDeleteTrip={handleDeleteTrip}
      />
    </div>
  );
}
