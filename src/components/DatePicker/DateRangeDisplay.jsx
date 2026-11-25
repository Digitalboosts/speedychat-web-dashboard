import React, { useState } from 'react';
import { CalendarToday } from '@mui/icons-material';
import { toast } from 'sonner';
import MonthYearPicker from './MonthYearPicker';

const DateRangeDisplay = ({ 
  startDate, 
  endDate, 
  onStartDateChange, 
  onEndDateChange, 
  onPresentChange,
  isPresent,
  fontSize
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [activeTab, setActiveTab] = useState('start'); // 'start' or 'to'

  // Helper function to convert MM/YYYY to Date object for comparison
  const parseDate = (dateStr) => {
    if (!dateStr || dateStr === 'Present') return null;
    const [month, year] = dateStr.split('/');
    return new Date(parseInt(year), parseInt(month) - 1, 1);
  };

  // Validation function to check if start date is not greater than end date
  const validateDateRange = (startDateStr, endDateStr) => {
    if (!startDateStr || !endDateStr || endDateStr === 'Present') return true;
    
    const startDate = parseDate(startDateStr);
    const endDate = parseDate(endDateStr);
    
    if (!startDate || !endDate) return true;
    
    return startDate <= endDate;
  };

  const formatDisplayDate = (date) => {
    if (!date || date === 'Present') return date;
    return date; // Already in MM/YYYY format
  };

  const displayText = () => {
    const start = formatDisplayDate(startDate);
    const end = formatDisplayDate(endDate);
    
    if (!start && !end) return 'Click to add dates';
    if (!start) return end;
    if (!end) return start;
    
    return `${start} - ${end}`;
  };

  const handleDateSelection = (value) => {
    if (activeTab === 'start') {
      // Check if new start date is not greater than existing end date
      if (endDate && endDate !== 'Present' && !validateDateRange(value, endDate)) {
        toast.error('Start date cannot be greater than end date');
        return;
      }
      onStartDateChange(value);
      // Auto-switch to 'to' tab after selecting start date
      if (value) {
        setActiveTab('to');
      }
    } else {
      // Check if new end date is not less than existing start date
      if (startDate && !validateDateRange(startDate, value)) {
        toast.error('End date cannot be less than start date');
        return;
      }
      onEndDateChange(value);
      // Only close modal after selecting end date (not when Present is toggled off)
      if (value && value !== '') {
        setShowPicker(false);
      }
    }
  };

  const handlePresentToggle = (isPresent) => {
    onPresentChange(isPresent);
    if (!isPresent) {
      // When Present is turned off, keep the modal open and don't clear the date
      // Let user select a new date or click cancel to keep original state
    }
    // Don't close modal when Present is toggled - let user continue editing
  };

  return (
    <div style={{ position: 'relative', margin: '0' }}>
      <div
        onClick={() => {
          setShowPicker(true);
          // Start with 'start' tab if no start date, otherwise 'to' tab
          setActiveTab(!startDate ? 'start' : 'to');
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          // border: '1px solid #ddd',
          // borderRadius: '20px',
          cursor: 'pointer',
          // backgroundColor: '#f8f9fa',
          fontSize: fontSize,
          color: (startDate || endDate) ? '#333' : '#888',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#e9ecef';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#f8f9fa';
        }}
      >
        <CalendarToday style={{ fontSize: fontSize, color: '#666' }} />
        <span>{displayText()}</span>
      </div>

      {/* Date Picker Modal with Tabs */}
      {showPicker && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setShowPicker(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              minWidth: '350px',
              maxWidth: '400px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              overflow: 'hidden',
            }}
          >
            {/* Tab Header */}
            <div style={{ 
              display: 'flex', 
              borderBottom: '1px solid #e0e0e0',
              backgroundColor: '#f8f9fa' 
            }}>
              <button
                onClick={() => setActiveTab('start')}
                style={{
                  flex: 1,
                  padding: '16px',
                  border: 'none',
                  backgroundColor: activeTab === 'start' ? '#1976d2' : 'transparent',
                  color: activeTab === 'start' ? 'white' : '#666',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                Start
              </button>
              <button
                onClick={() => setActiveTab('to')}
                style={{
                  flex: 1,
                  padding: '16px',
                  border: 'none',
                  backgroundColor: activeTab === 'to' ? '#1976d2' : 'transparent',
                  color: activeTab === 'to' ? 'white' : '#666',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                To
              </button>
            </div>

            {/* Tab Content */}
            <div style={{ padding: '20px' }}>
              <h3 style={{ 
                margin: '0 0 16px 0', 
                fontSize: '18px', 
                textAlign: 'center',
                color: '#333'
              }}>
                {activeTab === 'start' ? 'Select Start Date' : 'Select End Date'}
              </h3>
              
              <MonthYearPicker
                value={activeTab === 'start' ? startDate : endDate}
                onChange={handleDateSelection}
                placeholder={activeTab === 'start' ? 'Select start date...' : 'Select end date...'}
                allowPresent={activeTab === 'to'}
                isPresent={activeTab === 'to' && endDate === 'Present'}
                onPresentChange={handlePresentToggle}
              />
            </div>

            {/* Footer */}
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              padding: '16px 20px',
              borderTop: '1px solid #e0e0e0',
              backgroundColor: '#f8f9fa',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setShowPicker(false)}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: 'white',
                  color: '#666',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Check if we're in "To" tab and no valid end date is selected
                  if (activeTab === 'to' && !endDate) {
                    toast.warning('Please select an end date or enable Present option');
                    return;
                  }
                  
                  // Final validation check for date range
                  if (startDate && endDate && endDate !== 'Present' && !validateDateRange(startDate, endDate)) {
                    toast.error('Start date cannot be greater than end date. Please adjust your dates.');
                    return;
                  }
                  
                  setShowPicker(false);
                }}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '4px',
                  backgroundColor: '#1976d2',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default DateRangeDisplay;
