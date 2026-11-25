import React from 'react';

export default function AISuggestionsModal({ suggestions = [], onSelect, onClose }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.25)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 2px 24px rgba(0,0,0,0.18)',
        padding: '32px 24px',
        minWidth: 400,
        maxWidth: 520,
        maxHeight: '80vh',
        overflowY: 'auto',
        position: 'relative',
      }}>
        <button
          style={{ position: 'absolute', top: 12, right: 16, fontSize: 22, background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}
          onClick={onClose}
        >×</button>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18, color: '#3f51b5' }}>AI Suggestions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {suggestions.map((s, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f7f7f7', borderRadius: 8, padding: '12px 16px' }}>
              <span style={{ flex: 1, fontSize: 15, color: '#222' }}>{s}</span>
              <button
                style={{ marginLeft: 16, background: '#6c63ff', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', fontWeight: 600, cursor: 'pointer', fontSize: 16 }}
                onClick={() => onSelect(s)}
              >+
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
