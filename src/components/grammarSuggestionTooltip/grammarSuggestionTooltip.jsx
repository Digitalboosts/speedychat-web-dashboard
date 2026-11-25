import React from 'react';
import { Paper, Typography, IconButton, Link, Stack, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import GMobiledataIcon from '@mui/icons-material/GMobiledata'; // Placeholder Grammarly icon

export const GrammarSuggestionTooltip = ({
  anchorEl,
  suggestion = 'thank',
  label = 'Correct subject-verb agreement',
  onApply,
  onDismiss,
}) => {
  if (!anchorEl) return null;

  const rect = anchorEl.getBoundingClientRect();
  const style = {
    position: 'fixed',
    top: rect.bottom + 6,
    left: rect.left,
    width: 260,
    backgroundColor: 'white',
    borderRadius: 1.5,
    boxShadow: '0px 4px 16px rgba(0,0,0,0.15)',
    zIndex: 3000, // <-- Make this higher than any sidebar/drawer/modal
    padding: 1.5,
    fontFamily: 'sans-serif',
  };
  return (
    <Paper sx={style}>
      <Stack
        direction="column"
        sx={{
          mb: 1,
          padding: 0.4,
          borderRadius: '7px',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: '#f5f5f5', // light grey on hover
          },
        }}
        onClick={onApply}
      >
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body1" color="primary" fontWeight="bold">
          {suggestion}
        </Typography>
      </Stack>

      <Stack
        onClick={onDismiss}
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{
          cursor: 'pointer',
          borderRadius: '7px',
          padding: '5px 0px',
          '&:hover': {
            backgroundColor: '#f5f5f5', // light grey on hover
          },
        }}
      >
        <DeleteIcon fontSize="small" />
        <Typography variant="body2" color="text.secondary">
          Dimiss
        </Typography>
      </Stack>
    </Paper>
  );
};
