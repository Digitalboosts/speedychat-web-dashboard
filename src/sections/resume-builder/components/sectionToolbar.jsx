import React, { useRef, useEffect } from 'react';
import { Box, Button, IconButton, Popover, FormControlLabel, Switch } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import SettingsIcon from '@mui/icons-material/Settings';

export default function SectionToolbar({
  onAdd,
  onDelete,
  showUp,
  showDown,
  onMoveUp,
  onMoveDown,
  settings = null,
  position = null, // {top, left} or null for default
  sectionKey = null, // Add sectionKey to customize positioning
}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const toolbarRef = useRef(null);
  const popoverContentRef = useRef(null);

  const handleSettingsClick = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };
  const handleSettingsClose = () => {
    setAnchorEl(null);
  };

  // Prevent popover from closing when clicking inside
  const handlePopoverMouseDown = (e) => {
    e.stopPropagation();
  };

  // Close toolbar when clicking outside of toolbar and popover content
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        toolbarRef.current &&
        !toolbarRef.current.contains(event.target) &&
        (!popoverContentRef.current || !popoverContentRef.current.contains(event.target))
      ) {
        setAnchorEl(null);
      }
    }
    if (anchorEl) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [anchorEl]);

  // Calculate style for toolbar position
  const toolbarStyle = position
    ? {
        position: 'absolute',
        top: position.top,
        left: position.left,
        transform: sectionKey === 'skills' 
          ? 'translate(-50%, calc(-100% - 25px))' // Reduced space above for skills
          : 'translate(-50%, -100%)', // center horizontally, above anchor
        bgcolor: '#fff',
        borderRadius: 8,
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)', // More prominent shadow for skills
        display: 'flex',
        alignItems: 'center',
        zIndex: sectionKey === 'skills' ? 1000 : 10, // Higher z-index for skills
        gap: 1,
        paddingRight: 3,
        // Ensure toolbar stays within viewport bounds
        maxWidth: sectionKey === 'skills' ? '300px' : 'none',
        right: sectionKey === 'skills' ? 'auto' : 'auto',
      }
    : {
        position: 'absolute',
        top: sectionKey === 'skills' ? -55 : -40, // Brought down from -75 to -55
        left: '50%',
        transform: 'translateX(-50%)',
        bgcolor: '#fff',
        borderRadius: 8,
        boxShadow: sectionKey === 'skills' ? '0 4px 20px rgba(0,0,0,0.15)' : 2,
        display: 'flex',
        alignItems: 'center',
        zIndex: sectionKey === 'skills' ? 1000 : 10, // Higher z-index for skills
        gap: 1,
        paddingRight: 3,
        // Ensure toolbar stays within bounds for skills section
        maxWidth: sectionKey === 'skills' ? '300px' : 'none',
      };

  return (
    <Box
      ref={toolbarRef}
      sx={toolbarStyle}
    >
      <Button
        startIcon={<AddIcon />}
        variant="contained"
        color="success"
        size="small"
        onMouseDown={onAdd}
        sx={{
          minWidth: 0,
          p: 2.3,
          fontWeight: 600,
          borderTopLeftRadius: 50,
          borderBottomLeftRadius: 50,
        }}
      >
        Add
      </Button>
      <IconButton size="small" onMouseDown={onDelete}>
        <DeleteIcon />
      </IconButton>
      {showUp && (
        <IconButton size="small" onMouseDown={onMoveUp}>
          <ArrowUpwardIcon />
        </IconButton>
      )}
      {showDown && (
        <IconButton size="small" onMouseDown={onMoveDown}>
          <ArrowDownwardIcon />
        </IconButton>
      )}
      {settings && (
        <>
          <IconButton size="small" onMouseDown={handleSettingsClick}>
            <SettingsIcon />
          </IconButton>
          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={handleSettingsClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            transformOrigin={{ vertical: 'top', horizontal: 'center' }}
            sx={{
              zIndex: 9999, // High z-index to ensure it appears above everything
            }}
            PaperProps={{
              sx: { 
                p: 2, 
                minWidth: 220,
                backgroundColor: '#ffffff', // Solid white background
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)', // Better shadow
                border: '1px solid rgba(0,0,0,0.1)', // Subtle border
              },
              onMouseDown: handlePopoverMouseDown,
            }}
          >
            <Box
              ref={popoverContentRef}
              component="ul"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                listStyle: 'none',
                p: 0,
                m: 0,
              }}
            >
              {settings.options.map((opt) => (
                <li key={opt.key}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.values[opt.key] !== false}
                        onChange={(_, checked) =>
                          settings.onChange({ ...settings.values, [opt.key]: checked })
                        }
                        color="primary"
                      />
                    }
                    label={opt.label}
                    sx={{ mb: 0 }}
                  />
                </li>
              ))}
            </Box>
          </Popover>
        </>
      )}
    </Box>
  );
}
