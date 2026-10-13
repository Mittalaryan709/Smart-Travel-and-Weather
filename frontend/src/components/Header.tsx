import React from 'react';
import { Plane, Bookmark, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { HealthStatus } from '../types';

interface HeaderProps {
  health: HealthStatus | null;
  savedCount: number;
  onOpenSaved: () => void;
}

export const Header: React.FC<HeaderProps> = ({ health, savedCount, onOpenSaved }) => {
  const isHealthy = health?.status === 'healthy';
  const hasLiveCrew = health?.crewai_ready;

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1.25rem 2rem',
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
          borderRadius: '12px',
          padding: '0.6rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
        }}>
          <Plane size={24} color="#ffffff" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#f8fafc' }}>
            Smart Travel & Weather
          </h1>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={12} color="#a855f7" />
            CrewAI Multi-Agent Planner + FastAPI + SQLite
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Status Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.4rem 0.85rem',
          borderRadius: '9999px',
          fontSize: '0.8rem',
          fontWeight: 500,
          backgroundColor: isHealthy ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
          color: isHealthy ? '#34d399' : '#f87171',
          border: `1px solid ${isHealthy ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
        }}>
          {isHealthy ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          <span>
            {hasLiveCrew ? 'CrewAI Live' : isHealthy ? 'API Active (Demo/Fallback)' : 'Connecting...'}
          </span>
        </div>

        {/* Saved Trips Button */}
        <button
          onClick={onOpenSaved}
          className="btn-secondary"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '10px',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          <Bookmark size={16} color="#60a5fa" />
          <span>Saved Trips</span>
          {savedCount > 0 && (
            <span style={{
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.1rem 0.45rem',
              borderRadius: '9999px',
            }}>
              {savedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
