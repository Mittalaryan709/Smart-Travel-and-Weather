import React, { useState } from 'react';
import { PlanResponse } from '../types';
import { Bookmark, BookmarkCheck, Copy, Check, Download, Clock, Zap } from 'lucide-react';

interface ItineraryViewProps {
  plan: PlanResponse;
  onSave: () => Promise<void>;
  isSaved: boolean;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({ plan, onSave, isSaved }) => {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(plan.report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([plan.report], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${plan.destination.toLowerCase().replace(/[^a-z0-9]/g, '_')}_itinerary.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveClick = async () => {
    if (isSaved || saving) return;
    setSaving(true);
    try {
      await onSave();
    } finally {
      setSaving(false);
    }
  };

  // Simple clean markdown parser for headings, lists, bold text, horizontal rules, and blockquotes
  const renderFormattedMarkdown = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // H1
      if (line.startsWith('# ')) {
        return <h1 key={idx}>{line.substring(2)}</h1>;
      }
      // H2
      if (line.startsWith('## ')) {
        return <h2 key={idx}>{line.substring(3)}</h2>;
      }
      // H3
      if (line.startsWith('### ')) {
        return <h3 key={idx}>{line.substring(4)}</h3>;
      }
      // HR
      if (line.trim() === '---' || line.trim() === '***') {
        return <hr key={idx} />;
      }
      // Blockquote
      if (line.startsWith('> ')) {
        return <blockquote key={idx}>{line.substring(2)}</blockquote>;
      }
      // Unordered list item
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const text = line.substring(2);
        return (
          <li key={idx} style={{ marginLeft: '1.25rem', marginBottom: '0.35rem' }}>
            {parseInlineMarkdown(text)}
          </li>
        );
      }
      // Empty line
      if (!line.trim()) {
        return <div key={idx} style={{ height: '0.5rem' }} />;
      }
      // Paragraph
      return (
        <p key={idx} style={{ marginBottom: '0.65rem' }}>
          {parseInlineMarkdown(line)}
        </p>
      );
    });
  };

  // Helper for bold and inline code
  const parseInlineMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} style={{ color: '#f8fafc' }}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={i}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              padding: '0.15rem 0.35rem',
              borderRadius: '4px',
              color: '#93c5fd',
              fontSize: '0.85em',
            }}
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      {/* Top Banner with Metadata & Actions */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--border-color)',
        marginBottom: '1.5rem',
      }}>
        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            color: '#60a5fa',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}>
            📍 {plan.destination}
          </span>
          <span style={{
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            color: '#34d399',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}>
            💰 ${plan.budget.toLocaleString()}
          </span>
          <span style={{
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            color: '#fbbf24',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}>
            ⏱️ {plan.days} Days
          </span>
          <span style={{
            backgroundColor: 'rgba(168, 85, 247, 0.15)',
            color: '#c084fc',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
          }}>
            🧭 {plan.travel_style.toUpperCase()}
          </span>

          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            color: '#94a3b8',
            fontSize: '0.75rem',
            marginLeft: '0.5rem',
          }}>
            <Clock size={13} /> {plan.execution_time_seconds}s
            {plan.is_mock && (
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem',
                color: '#f59e0b',
                marginLeft: '0.4rem',
              }}>
                <Zap size={13} /> Simulation
              </span>
            )}
          </span>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            onClick={handleSaveClick}
            disabled={isSaved || saving}
            className="btn-secondary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.9rem',
              borderRadius: '8px',
              fontSize: '0.825rem',
              fontWeight: 600,
              color: isSaved ? '#34d399' : '#f1f5f9',
              borderColor: isSaved ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.1)',
            }}
          >
            {isSaved ? <BookmarkCheck size={16} color="#34d399" /> : <Bookmark size={16} />}
            <span>{isSaved ? 'Saved in SQLite' : saving ? 'Saving...' : 'Save Itinerary'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="btn-secondary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.9rem',
              borderRadius: '8px',
              fontSize: '0.825rem',
              fontWeight: 600,
            }}
          >
            {copied ? <Check size={16} color="#34d399" /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="btn-secondary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 0.9rem',
              borderRadius: '8px',
              fontSize: '0.825rem',
              fontWeight: 600,
            }}
          >
            <Download size={16} />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Markdown Body */}
      <div className="markdown-body">
        {renderFormattedMarkdown(plan.report)}
      </div>
    </div>
  );
};
