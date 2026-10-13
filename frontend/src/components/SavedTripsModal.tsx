import React, { useState } from 'react';
import { SavedTrip } from '../types';
import { X, Trash2, Eye, Calendar, DollarSign, Compass, Search, MapPin } from 'lucide-react';

interface SavedTripsModalProps {
  isOpen: boolean;
  onClose: () => void;
  trips: SavedTrip[];
  onSelectTrip: (trip: SavedTrip) => void;
  onDeleteTrip: (id: number) => Promise<void>;
}

export const SavedTripsModal: React.FC<SavedTripsModalProps> = ({
  isOpen,
  onClose,
  trips,
  onSelectTrip,
  onDeleteTrip,
}) => {
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  if (!isOpen) return null;

  const filtered = trips.filter(
    (t) =>
      t.destination.toLowerCase().includes(search.toLowerCase()) ||
      t.travel_style.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this trip record?')) return;
    setDeletingId(id);
    try {
      await onDeleteTrip(id);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1.5rem',
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '720px',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: '#1e293b',
      }}>
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 1.75rem',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc' }}>
              Saved Itineraries
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Persistent trip records stored in local SQLite database
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '0.4rem',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div style={{ padding: '1rem 1.75rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            padding: '0.6rem 0.85rem',
            borderRadius: '10px',
            border: '1px solid rgba(148, 163, 184, 0.15)',
          }}>
            <Search size={16} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search destination or style..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ffffff',
                outline: 'none',
                width: '100%',
                fontSize: '0.875rem',
              }}
            />
          </div>
        </div>

        {/* Trips List */}
        <div style={{ padding: '1.25rem 1.75rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748b' }}>
              <Compass size={40} style={{ margin: '0 auto 0.75rem auto', opacity: 0.5 }} />
              <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>No saved itineraries found</p>
              <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>
                Generate a travel plan and click "Save Itinerary" to persist it here.
              </p>
            </div>
          ) : (
            filtered.map((trip) => (
              <div
                key={trip.id}
                onClick={() => {
                  onSelectTrip(trip);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                  e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.12)';
                  e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.5)';
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={16} color="#60a5fa" />
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: '#f8fafc' }}>
                      {trip.destination}
                    </span>
                    <span style={{
                      backgroundColor: 'rgba(139, 92, 246, 0.15)',
                      color: '#c084fc',
                      fontSize: '0.725rem',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '9999px',
                      textTransform: 'capitalize',
                    }}>
                      {trip.travel_style}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={13} color="#f59e0b" /> {trip.days} days
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <DollarSign size={13} color="#34d399" /> ${trip.budget.toLocaleString()}
                    </span>
                    <span>Created: {formatDate(trip.created_at)}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => {
                      onSelectTrip(trip);
                      onClose();
                    }}
                    className="btn-secondary"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.45rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                    }}
                  >
                    <Eye size={14} /> View
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, trip.id)}
                    disabled={deletingId === trip.id}
                    style={{
                      background: 'none',
                      border: '1px solid rgba(239, 68, 68, 0.25)',
                      backgroundColor: 'rgba(239, 68, 68, 0.1)',
                      color: '#f87171',
                      borderRadius: '8px',
                      padding: '0.45rem 0.75rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.8rem',
                      transition: 'all 0.15s ease',
                    }}
                    title="Delete trip from SQLite"
                  >
                    <Trash2 size={14} />
                    {deletingId === trip.id ? '...' : 'Delete'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
