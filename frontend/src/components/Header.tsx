import React from 'react';

export const Header: React.FC = () => {
  return (
    <div style={{ marginBottom: '1.75rem' }}>
      <h1 style={{
        fontSize: '2rem',
        fontWeight: 700,
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        letterSpacing: '-0.01em',
        marginBottom: '0.25rem',
      }}>
        Smart Travel & Weather Planning Agent
      </h1>
      <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
        CrewAI multi-agent crew · LangChain Groq · OpenWeatherMap live forecasts
      </p>
    </div>
  );
};
