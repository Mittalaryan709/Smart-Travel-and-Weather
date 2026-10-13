import React from 'react';

interface ItineraryViewProps {
  report: string;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({ report }) => {
  // Simple, clean markdown renderer that outputs clean native HTML matching the screenshot
  const renderFormattedMarkdown = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // H2 Heading (matches ## Destination Overview, etc.)
      if (line.startsWith('## ')) {
        return (
          <h2 key={idx} style={{
            fontSize: '1.65rem',
            fontWeight: 700,
            color: '#ffffff',
            marginTop: '2rem',
            marginBottom: '0.85rem',
          }}>
            {line.substring(3)}
          </h2>
        );
      }
      // H3 Heading
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            color: '#f3f4f6',
            marginTop: '1.5rem',
            marginBottom: '0.5rem',
          }}>
            {line.substring(4)}
          </h3>
        );
      }
      // Unordered list item
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const text = line.substring(2);
        return (
          <li key={idx} style={{
            marginLeft: '1.5rem',
            marginBottom: '0.65rem',
            color: '#e5e7eb',
            fontSize: '1rem',
            lineHeight: 1.7,
          }}>
            {parseInline(text)}
          </li>
        );
      }
      // Empty line
      if (!line.trim()) {
        return <div key={idx} style={{ height: '0.4rem' }} />;
      }
      // Paragraph
      return (
        <p key={idx} style={{
          marginBottom: '1rem',
          color: '#e5e7eb',
          fontSize: '1.02rem',
          lineHeight: 1.75,
        }}>
          {parseInline(line)}
        </p>
      );
    });
  };

  const parseInline = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} style={{ color: '#ffffff', fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div>
      <div style={{
        backgroundColor: '#134e2f',
        color: '#4ade80',
        padding: '0.85rem 1.25rem',
        borderRadius: '6px',
        marginBottom: '2rem',
        fontSize: '0.95rem',
        fontWeight: 500,
      }}>
        Done.
      </div>

      <div style={{ maxWidth: '100%' }}>
        {renderFormattedMarkdown(report)}
      </div>
    </div>
  );
};
