import React, { useEffect, useState } from 'react';
import { CloudSun, Calculator, Map, Sparkles, CheckCircle2, Loader2 } from 'lucide-react';

interface LoadingProgressProps {
  destination: string;
}

const AGENTS = [
  {
    name: 'Weather Agent',
    icon: CloudSun,
    desc: 'Analyzing real-time weather forecasts & packing recommendations',
    color: '#60a5fa',
  },
  {
    name: 'Budget Agent',
    icon: Calculator,
    desc: 'Calculating hotel, food, and transport expense breakdown',
    color: '#34d399',
  },
  {
    name: 'Planner Agent',
    icon: Map,
    desc: 'Constructing daily schedule & attraction timings',
    color: '#f59e0b',
  },
  {
    name: 'Executive Editor',
    icon: Sparkles,
    desc: 'Synthesizing comprehensive travel packet into clean Markdown',
    color: '#a855f7',
  },
];

export const LoadingProgress: React.FC<LoadingProgressProps> = ({ destination }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Advance progress indicator realistically
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < AGENTS.length - 1 ? prev + 1 : prev));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        marginBottom: '1rem',
      }}>
        <Loader2 size={32} color="#60a5fa" className="animate-spin" style={{
          animation: 'spin 1.5s linear infinite',
        }} />
      </div>

      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.4rem', color: '#f8fafc' }}>
        CrewAI Agents Collaborating
      </h3>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '2rem' }}>
        Designing custom travel blueprint for <strong style={{ color: '#ffffff' }}>{destination}</strong>...
      </p>

      {/* Stepper */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '480px', margin: '0 auto', textAlign: 'left' }}>
        {AGENTS.map((agent, index) => {
          const Icon = agent.icon;
          const isDone = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div
              key={agent.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                backgroundColor: isCurrent
                  ? 'rgba(59, 130, 246, 0.1)'
                  : isDone
                  ? 'rgba(16, 185, 129, 0.08)'
                  : 'rgba(15, 23, 42, 0.3)',
                border: isCurrent
                  ? '1px solid rgba(59, 130, 246, 0.4)'
                  : isDone
                  ? '1px solid rgba(16, 185, 129, 0.25)'
                  : '1px solid rgba(148, 163, 184, 0.1)',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isCurrent || isDone ? `${agent.color}22` : 'rgba(255, 255, 255, 0.05)',
                color: agent.color,
                flexShrink: 0,
              }}>
                <Icon size={18} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4 style={{
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: isCurrent ? '#ffffff' : isDone ? '#e2e8f0' : '#64748b',
                  }}>
                    {agent.name}
                  </h4>
                  {isDone ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#34d399', fontSize: '0.75rem', fontWeight: 600 }}>
                      <CheckCircle2 size={14} /> Completed
                    </span>
                  ) : isCurrent ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#60a5fa', fontSize: '0.75rem', fontWeight: 600 }}>
                      <Loader2 size={14} style={{ animation: 'spin 1.5s linear infinite' }} /> Processing
                    </span>
                  ) : (
                    <span style={{ color: '#475569', fontSize: '0.75rem' }}>Queued</span>
                  )}
                </div>
                <p style={{
                  fontSize: '0.775rem',
                  color: isCurrent || isDone ? '#94a3b8' : '#475569',
                  marginTop: '0.2rem',
                }}>
                  {agent.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
