import React, { useState } from 'react';
import { SettingsStatus } from '../types';
import { Info, X, Key, CloudSun } from 'lucide-react';

interface StatusBannerProps {
  settings: SettingsStatus | null;
}

export const StatusBanner: React.FC<StatusBannerProps> = ({ settings }) => {
  const [dismissed, setDismissed] = useState(false);

  if (!settings || dismissed) return null;

  const isLive = settings.groq_api_key_configured && settings.weather_api_key_configured;

  if (isLive) {
    return null; // All keys configured, clean UI!
  }

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '1.25rem auto 0 auto',
      padding: '0.85rem 1.25rem',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      border: '1px solid rgba(59, 130, 246, 0.25)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      fontSize: '0.875rem',
      color: '#bfdbfe',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
        <Info size={18} color="#60a5fa" style={{ flexShrink: 0 }} />
        <div>
          <span style={{ fontWeight: 600, color: '#ffffff' }}>Simulation Mode Active: </span>
          Full multi-agent planning and budget tool estimation are fully active out of the box!
          To connect live Groq LLM & OpenWeatherMap forecasts, provide keys in your root{' '}
          <code style={{
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            padding: '0.15rem 0.4rem',
            borderRadius: '4px',
            color: '#93c5fd',
          }}>.env</code> file.
          <span style={{ display: 'inline-flex', gap: '0.5rem', marginLeft: '0.75rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: settings.groq_api_key_configured ? '#34d399' : '#f87171',
              fontSize: '0.75rem',
            }}>
              <Key size={12} /> Groq: {settings.groq_api_key_configured ? 'Set' : 'Missing'}
            </span>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: settings.weather_api_key_configured ? '#34d399' : '#f87171',
              fontSize: '0.75rem',
            }}>
              <CloudSun size={12} /> Weather: {settings.weather_api_key_configured ? 'Set' : 'Missing'}
            </span>
          </span>
        </div>
      </div>
      <button
        onClick={() => setDismissed(true)}
        style={{
          background: 'none',
          border: 'none',
          color: '#94a3b8',
          cursor: 'pointer',
          padding: '0.25rem',
        }}
        title="Dismiss notice"
      >
        <X size={16} />
      </button>
    </div>
  );
};
