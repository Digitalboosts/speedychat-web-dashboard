import React, { useState, useRef, useEffect } from 'react';
import { IconButton, Paper, Typography, Box, Switch, FormControlLabel } from '@mui/material';
import { ChevronLeft, ChevronRight, Edit } from '@mui/icons-material';

const MonthYearPicker = ({ 
  value, 
  onChange, 
  placeholder = "Select date...", 
  allowPresent = false,
  isPresent = false,
  onPresentChange 
}) => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [isPresentMode, setIsPresentMode] = useState(isPresent);

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const currentYear = new Date().getFullYear();

  // Parse existing value
  useEffect(() => {
    if (value && value !== 'Present') {
      // Handle MM/YYYY format
      if (value.includes('/')) {
        const parts = value.split('/');
        if (parts.length === 2) {
          const month = parseInt(parts[0]) - 1; // Convert to 0-based index
          const year = parseInt(parts[1]);
          if (!isNaN(month) && !isNaN(year) && month >= 0 && month <= 11) {
            setSelectedMonth(month);
            setSelectedYear(year);
          }
        }
      }
      // Handle "Month Year" format (legacy)
      else if (value.includes(' ')) {
        const parts = value.split(' ');
        if (parts.length >= 2) {
          const monthName = parts[0];
          const year = parseInt(parts[1]);
          const monthIndex = months.indexOf(monthName);
          if (monthIndex !== -1 && !isNaN(year)) {
            setSelectedMonth(monthIndex);
            setSelectedYear(year);
          }
        }
      }
    }
  }, [value]);

  useEffect(() => {
    setIsPresentMode(isPresent);
    // Also check if the actual value is "Present"
    if (value === 'Present') {
      setIsPresentMode(true);
    } else if (value && value !== 'Present') {
      setIsPresentMode(false);
    }
  }, [isPresent, value]);

  const handleMonthSelect = (monthIndex) => {
    setSelectedMonth(monthIndex);
    const monthNumber = String(monthIndex + 1).padStart(2, '0');
    const dateString = `${monthNumber}/${selectedYear}`;
    onChange(dateString);
  };

  const handlePresentToggle = (event) => {
    const checked = event.target.checked;
    setIsPresentMode(checked);
    if (checked) {
      onChange('Present');
      onPresentChange && onPresentChange(true);
    } else {
      // When turning off Present, don't call onChange with empty string
      // Just update the Present state and let user select a date
      onPresentChange && onPresentChange(false);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      {allowPresent && (
        <FormControlLabel
          control={
            <Switch
              checked={isPresentMode}
              onChange={handlePresentToggle}
              size="small"
              color="primary"
            />
          }
          label="Present"
          style={{ marginBottom: '16px', display: 'flex' }}
        />
      )}

      {!isPresentMode && (
        <>
          {/* Year Selection */}
          <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
            <IconButton
              size="small"
              onClick={() => setSelectedYear(selectedYear - 1)}
              disabled={selectedYear <= currentYear - 50}
            >
              <ChevronLeft />
            </IconButton>
            <Typography variant="h6" style={{ minWidth: '80px', textAlign: 'center' }}>
              {selectedYear}
            </Typography>
            <IconButton
              size="small"
              onClick={() => setSelectedYear(selectedYear + 1)}
              disabled={selectedYear >= currentYear}
            >
              <ChevronRight />
            </IconButton>
          </Box>

          {/* Month Grid */}
          <Box
            display="grid"
            gridTemplateColumns="repeat(4, 1fr)"
            gap={1}
          >
            {months.map((month, index) => (
              <Box
                key={month}
                onClick={() => handleMonthSelect(index)}
                style={{
                  padding: '8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  backgroundColor: selectedMonth === index ? '#1976d2' : 'transparent',
                  color: selectedMonth === index ? 'white' : '#000',
                  border: '1px solid #ddd',
                  fontSize: '14px',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (selectedMonth !== index) {
                    e.target.style.backgroundColor = '#f5f5f5';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedMonth !== index) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {month}
              </Box>
            ))}
          </Box>
        </>
      )}
    </div>
  );
};

export default MonthYearPicker;
