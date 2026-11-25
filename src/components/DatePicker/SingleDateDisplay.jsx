import React, { useState } from 'react';
import { CalendarToday } from '@mui/icons-material';
import MonthYearPicker from './MonthYearPicker';

const SingleDateDisplay = ({ 
  value, 
  onChange, 
  placeholder = 'Click to add date',
  allowPresent = false,
  isPresent = false,
  onPresentChange,
  fontSize = '14px' 
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const formatDisplayDate = (date) => {
    if (!date || date === 'Present') return date;
    return date; // Already in MM/YYYY format
  };

  const displayText = () => {
    const formattedDate = formatDisplayDate(value);
    if (!formattedDate) return placeholder;
    return formattedDate;
  };

  const handleDateSelection = (selectedValue) => {
    onChange(selectedValue);
    // Close modal after selecting date (but not when Present is toggled off)
    if (selectedValue && selectedValue !== '') {
      setShowPicker(false);
    }
  };

  const handlePresentToggle = (isPresent) => {
    if (onPresentChange) {
      onPresentChange(isPresent);
    }
    // Don't close modal when Present is toggled - let user continue editing
  };

  return (
    <div style={{ position: 'relative', margin: '8px 0' }}>
      <div
        onClick={() => setShowPicker(true)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          border: '1px solid #ddd',
          borderRadius: '20px',
          backgroundColor: '#f8f9fa',
          cursor: 'pointer',
          minWidth: '120px',
          fontSize: fontSize,
          color: value ? '#333' : '#999',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#e9ecef';
          e.target.style.borderColor = '#007bff';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#f8f9fa';
          e.target.style.borderColor = '#ddd';
        }}
      >
        <CalendarToday style={{ fontSize: '16px', color: '#666' }} />
        <span>{displayText()}</span>
      </div>

      {showPicker && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowPicker(false);
            }
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '24px',
              minWidth: '320px',
              maxWidth: '400px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              marginBottom: '20px',
              borderBottom: '1px solid #eee',
              paddingBottom: '15px'
            }}>
              <h3 style={{ 
                margin: 0, 
                fontSize: '18px', 
                fontWeight: '600',
                color: '#333'
              }}>
                Select Date
              </h3>
              <button
                onClick={() => setShowPicker(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#666',
                  padding: '0',
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#f0f0f0';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                ×
              </button>
            </div>

            <MonthYearPicker
              value={value}
              onChange={handleDateSelection}
              allowPresent={allowPresent}
              isPresent={isPresent}
              onPresentChange={handlePresentToggle}
            />

            <div style={{ 
              marginTop: '20px', 
              paddingTop: '15px', 
              borderTop: '1px solid #eee',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '10px'
            }}>
              <button
                onClick={() => setShowPicker(false)}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  backgroundColor: 'white',
                  color: '#666',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#f8f9fa';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'white';
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleDateDisplay;
