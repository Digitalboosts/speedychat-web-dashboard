import React from 'react';
import { logger } from 'src/utils/logger';

export default function AIIconWithTooltip({
  show,
  entryNode,
  anchorPosition,
  onClick,
  showAITooltip,
  setShowAITooltip,
  onImproveWriting,
  onGenerateSummary,
  onCustomRequest,
  sectionKey
}) {
  const [customRequest, setCustomRequest] = React.useState("");
  const [isIconHovered, setIsIconHovered] = React.useState(false);
  // Store last response for debugging if needed
  const [lastCustomResponse, setLastCustomResponse] = React.useState(null);
  if (!show) return null;
  // logger.log("entryNode:",entryNode)
  return (
    <span
      style={{
        position: 'absolute',
        left: -32,
        top: (anchorPosition && typeof anchorPosition.top === 'number')
          ? anchorPosition.top + 8
          : (entryNode && typeof entryNode.offsetTop === 'number' ? entryNode.offsetTop + 8 : 32),
        zIndex: 1400,
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        transition: 'all 0.25s cubic-bezier(.4,0,.2,1)',
      }}
      onClick={onClick}
      title="AI Suggestion"
      onMouseEnter={() => setIsIconHovered(true)}
      onMouseLeave={() => setIsIconHovered(false)}
    >
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'row-reverse',
          background: isIconHovered
            ? 'linear-gradient(90deg,#7b1fa2 60%,#6c63ff 100%)'
            : '#fff',
          color: isIconHovered ? '#fff' : '#7b1fa2',
          borderRadius: isIconHovered ? '20px 48px 48px 20px / 20px 48px 48px 20px' : '50%',
          boxShadow: isIconHovered
            ? '0 2px 12px rgba(123,31,162,0.18)'
            : '0 2px 8px rgba(0,0,0,0.10)',
          padding: isIconHovered ? '0 10px 0 10px' : '2px',
          minWidth: isIconHovered ? 120 : 32,
          height: 32,
          fontWeight: 600,
          fontSize: isIconHovered ? 18 : 24,
          letterSpacing: 0.2,
          transition: 'all 0.25s cubic-bezier(.4,0,.2,1)',
          position: 'relative',
          left: isIconHovered ? -130 : -10,
          clipPath: isIconHovered
            ? 'polygon(0 8, 16 0, calc(100% - 24px) 0, 100% 50%, calc(100% - 24px) 32, 16 32, 0 24)'
            : 'none',
        }}
      >
        <svg width={isIconHovered ? 32 : 24} height={isIconHovered ? 32 : 24} viewBox="0 0 24 24" fill="none" style={{ transition: 'width 0.2s, height 0.2s' }} xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" fill={isIconHovered ? '#fff' : '#7b1fa2'} />
          <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4zm4-2a2 2 0 100 4 2 2 0 000-4z" fill={isIconHovered ? '#7b1fa2' : '#fff'} />
          <rect x="10.5" y="7" width="3" height="1.5" rx="0.75" fill={isIconHovered ? '#7b1fa2' : '#fff'} />
        </svg>
        <span style={{ fontWeight: 700, fontSize: isIconHovered ? 18 : 0, opacity: isIconHovered ? 1 : 0, transition: 'opacity 0.2s', marginLeft: isIconHovered ? 1 : 0, display: 'flex', alignItems: 'center' }}>
          AI Assistant
        </span>
      </span>
      {showAITooltip && (
        <div style={{
          position: 'absolute',
          left: '-260px',
          top: 0,
          background: '#e0e0e0',
          border: 'none',
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.16)',
          zIndex: 30,
          minWidth: 260,
          maxWidth: 340,
          fontFamily: 'inherit',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          padding: 0,
        }}>
          <div style={{ position: 'absolute', right: -12, top: 18, width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '12px solid #e0e0e0', zIndex: 31 }} />
          <div style={{ background: '#fff', borderRadius: 10, padding: '16px 18px 12px 18px', width: '100%' }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8, color: '#3f51b5', letterSpacing: 0.2 }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#3f51b5', marginRight: 8, verticalAlign: 'middle' }}></span>
              AI ASSISTANT
            </div>
            <button
              style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', background: 'none', border: 'none', borderRadius: 6, padding: '8px 0', marginBottom: 6, fontWeight: 500, fontSize: 15, cursor: 'pointer', color: '#222' }}
              onClick={e => { e.stopPropagation(); if (onImproveWriting) onImproveWriting(); }}
            >
              <span style={{ fontSize: 18, color: '#6c63ff', display: 'flex', alignItems: 'center' }}>
                {/* Pencil SVG icon */}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ marginRight: 4 }} xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.5 3.5L16.5 5.5M3 17L7.5 15.5L15.5 7.5L12.5 4.5L4.5 12.5L3 17Z" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Improve Writing
            </button>
                <div style={{ display: 'flex', alignItems: 'center', width: '100%', margin: '8px 0 6px 0' }}>
                  <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #eee', margin: 0 }} />
                  <div style={{ padding: '0 8px', color: '#888', fontSize: 13 }}>or</div>
                  <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #eee', margin: 0 }} />
                </div>
                <form
              onSubmit={e => {
                e.preventDefault();
                if (onCustomRequest && customRequest.trim()) {
                  // Only pass user_prompt, SectionWrapper will get the entry text
                  onCustomRequest({ user_prompt: customRequest.trim() });
                }
              }}
              style={{ width: '100%' }}
            >
              <input
                type="text"
                placeholder="Enter a custom request"
                style={{ width: '100%', border: '1px solid #ccc', borderRadius: 6, padding: '7px 10px', fontSize: 15, outline: 'none', marginBottom: 2 }}
                value={customRequest}
                onChange={e => setCustomRequest(e.target.value)}
                onClick={e => e.stopPropagation()}
                onFocus={e => e.stopPropagation()}
              />
            </form>
          </div>
        </div>
      )}
    </span>
  );
}
