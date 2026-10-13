import React, { useState } from 'react';
import { TripInputs } from '../types';

interface TripFormProps {
  onSubmit: (inputs: TripInputs) => void;
  isLoading: boolean;
}

export const TripForm: React.FC<TripFormProps> = ({ onSubmit, isLoading }) => {
  const [sourceLocation, setSourceLocation] = useState('delhi');
  const [destination, setDestination] = useState('manali');
  const [budget, setBudget] = useState('4000');
  const [days, setDays] = useState(4);
  const [travelPreferences, setTravelPreferences] = useState('adventure');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    onSubmit({
      source_location: sourceLocation.trim() || 'Delhi',
      destination: destination.trim(),
      budget: Number(budget.replace(/[^0-9.]/g, '')) || 4000,
      days: Number(days) || 4,
      travel_preferences: travelPreferences.trim() || 'adventure',
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', marginBottom: '1.5rem' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1.5rem',
        marginBottom: '1.25rem',
      }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              color: '#d1d5db',
              marginBottom: '0.4rem',
            }}>
              Source location
            </label>
            <input
              type="text"
              value={sourceLocation}
              onChange={(e) => setSourceLocation(e.target.value)}
              placeholder="e.g. delhi"
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem',
                backgroundColor: '#262730',
                border: '1px solid #3d4051',
                borderRadius: '6px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              color: '#d1d5db',
              marginBottom: '0.4rem',
            }}>
              Destination
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. manali"
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem',
                backgroundColor: '#262730',
                border: '1px solid #3d4051',
                borderRadius: '6px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              color: '#d1d5db',
              marginBottom: '0.4rem',
            }}>
              Budget
            </label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 4000"
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem',
                backgroundColor: '#262730',
                border: '1px solid #3d4051',
                borderRadius: '6px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              color: '#d1d5db',
              marginBottom: '0.4rem',
            }}>
              Number of days
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#262730',
              border: '1px solid #3d4051',
              borderRadius: '6px',
              overflow: 'hidden',
            }}>
              <input
                type="number"
                min={1}
                max={60}
                value={days}
                onChange={(e) => setDays(Math.max(1, Math.min(60, Number(e.target.value))))}
                style={{
                  width: '100%',
                  padding: '0.6rem 0.85rem',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => setDays((d) => Math.max(1, d - 1))}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  padding: '0.6rem 0.75rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                -
              </button>
              <button
                type="button"
                onClick={() => setDays((d) => Math.min(60, d + 1))}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  padding: '0.6rem 0.75rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              color: '#d1d5db',
              marginBottom: '0.4rem',
            }}>
              Travel preferences
            </label>
            <textarea
              rows={4}
              value={travelPreferences}
              onChange={(e) => setTravelPreferences(e.target.value)}
              placeholder="e.g. adventure, trekking, local food"
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem',
                backgroundColor: '#262730',
                border: '1px solid #3d4051',
                borderRadius: '6px',
                color: '#ffffff',
                fontSize: '0.95rem',
                outline: 'none',
                resize: 'none',
                height: '110px',
              }}
            />
          </div>
        </div>
      </div>

      {/* Coral button matching screenshot */}
      <button
        type="submit"
        disabled={isLoading}
        style={{
          backgroundColor: '#ff4b4b',
          color: '#ffffff',
          fontWeight: 500,
          fontSize: '0.95rem',
          padding: '0.6rem 1.4rem',
          border: 'none',
          borderRadius: '6px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          opacity: isLoading ? 0.7 : 1,
          transition: 'background-color 0.15s ease',
        }}
      >
        {isLoading ? 'Generating plan...' : 'Generate travel plan'}
      </button>
    </form>
  );
};
