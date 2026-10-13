import React, { useState } from 'react';
import { MapPin, DollarSign, Calendar, Compass, Sparkles, Wand2 } from 'lucide-react';
import { TravelStyle, TripInputs } from '../types';

interface TripFormProps {
  onSubmit: (inputs: TripInputs) => void;
  isLoading: boolean;
  defaultMock?: boolean;
}

const TRAVEL_STYLES: { id: TravelStyle; label: string; icon: string }[] = [
  { id: 'budget', label: 'Budget', icon: '🎒' },
  { id: 'adventure', label: 'Adventure', icon: '🧗' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👦' },
  { id: 'solo', label: 'Solo', icon: '🧭' },
  { id: 'luxury', label: 'Luxury', icon: '✨' },
  { id: 'romantic', label: 'Romantic', icon: '🥂' },
  { id: 'business', label: 'Business', icon: '💼' },
];

const POPULAR_DESTINATIONS = ['Lisbon,PT', 'Tokyo,JP', 'Kyoto,JP', 'Paris,FR', 'Bali,ID', 'Rome,IT'];

export const TripForm: React.FC<TripFormProps> = ({ onSubmit, isLoading, defaultMock }) => {
  const [destination, setDestination] = useState('Lisbon,PT');
  const [budget, setBudget] = useState<number>(1500);
  const [days, setDays] = useState<number>(4);
  const [travelStyle, setTravelStyle] = useState<TravelStyle>('budget');
  const [forceMock, setForceMock] = useState<boolean>(defaultMock ?? false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    onSubmit({
      destination: destination.trim(),
      budget: Number(budget),
      days: Number(days),
      travel_style: travelStyle,
      mock: forceMock,
    });
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
        <div style={{
          backgroundColor: 'rgba(59, 130, 246, 0.15)',
          padding: '0.5rem',
          borderRadius: '10px',
        }}>
          <Wand2 size={20} color="#60a5fa" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc' }}>
            Plan Your Journey
          </h2>
          <p style={{ fontSize: '0.825rem', color: '#94a3b8' }}>
            Multi-agent intelligence tailored to your budget and style.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
        {/* Destination */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.45rem' }}>
            <MapPin size={16} color="#60a5fa" />
            Destination
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Lisbon,PT or Tokyo"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              backgroundColor: 'rgba(15, 23, 42, 0.7)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '10px',
              color: '#ffffff',
              fontSize: '0.95rem',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
          />
          {/* Quick picks */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
            {POPULAR_DESTINATIONS.map((dest) => (
              <button
                type="button"
                key={dest}
                onClick={() => setDestination(dest)}
                style={{
                  background: 'none',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  color: destination === dest ? '#60a5fa' : '#94a3b8',
                  backgroundColor: destination === dest ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                  borderRadius: '9999px',
                  padding: '0.2rem 0.6rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {dest}
              </button>
            ))}
          </div>
        </div>

        {/* Budget & Days in two columns */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {/* Budget */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.45rem' }}>
              <DollarSign size={16} color="#34d399" />
              Budget ($)
            </label>
            <input
              type="number"
              min={50}
              step={50}
              required
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: 'rgba(15, 23, 42, 0.7)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>

          {/* Days */}
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.45rem' }}>
              <Calendar size={16} color="#f59e0b" />
              Days ({days})
            </label>
            <input
              type="number"
              min={1}
              max={60}
              required
              value={days}
              onChange={(e) => setDays(Math.max(1, Math.min(60, Number(e.target.value))))}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: 'rgba(15, 23, 42, 0.7)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '10px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Travel Style */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '0.55rem' }}>
            <Compass size={16} color="#a855f7" />
            Travel Style
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem' }}>
            {TRAVEL_STYLES.map((style) => {
              const isSelected = travelStyle === style.id;
              return (
                <button
                  type="button"
                  key={style.id}
                  onClick={() => setTravelStyle(style.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                    padding: '0.55rem 0.5rem',
                    borderRadius: '10px',
                    border: isSelected
                      ? '1px solid #8b5cf6'
                      : '1px solid rgba(148, 163, 184, 0.15)',
                    backgroundColor: isSelected
                      ? 'rgba(139, 92, 246, 0.2)'
                      : 'rgba(15, 23, 42, 0.5)',
                    color: isSelected ? '#ffffff' : '#94a3b8',
                    fontWeight: isSelected ? 600 : 400,
                    fontSize: '0.825rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>{style.icon}</span>
                  <span>{style.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mock/Fast mode option */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          padding: '0.65rem 0.85rem',
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          borderRadius: '8px',
          border: '1px dashed rgba(148, 163, 184, 0.2)',
          fontSize: '0.825rem',
          color: '#94a3b8',
        }}>
          <input
            type="checkbox"
            id="forceMock"
            checked={forceMock}
            onChange={(e) => setForceMock(e.target.checked)}
            style={{ cursor: 'pointer', accentColor: '#3b82f6' }}
          />
          <label htmlFor="forceMock" style={{ cursor: 'pointer', userSelect: 'none' }}>
            Fast simulation test mode (instant response without API latency)
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="gradient-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.9rem',
            borderRadius: '12px',
            fontSize: '1rem',
            marginTop: '0.5rem',
          }}
        >
          <Sparkles size={18} />
          <span>{isLoading ? 'Agents Collaborating...' : 'Generate Travel Plan'}</span>
        </button>
      </form>
    </div>
  );
};
