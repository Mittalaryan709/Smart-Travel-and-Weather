import { useState } from 'react';
import { Header } from './components/Header';
import { TripForm } from './components/TripForm';
import { ItineraryView } from './components/ItineraryView';
import { generatePlan } from './services/api';
import { TripInputs } from './types';

export function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (inputs: TripInputs) => {
    setError(null);
    setIsLoading(true);

    try {
      const response = await generatePlan(inputs);
      setReport(response.report);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Planning failed. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0e1117',
      color: '#ffffff',
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      padding: '2.5rem 3rem',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <Header />

        <TripForm onSubmit={handleGenerate} isLoading={isLoading} />

        {error && (
          <div style={{
            backgroundColor: '#7f1d1d',
            color: '#fecaca',
            padding: '0.85rem 1.25rem',
            borderRadius: '6px',
            marginBottom: '1.5rem',
            fontSize: '0.95rem',
          }}>
            {error}
          </div>
        )}

        {report && <ItineraryView report={report} />}
      </div>
    </div>
  );
}
