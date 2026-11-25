import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';

export default function CreditDeductionDialog({
  open,
  onClose,
  onConfirm,
  price,
  confirmText = 'Confirm',
  description = '',
  caption = 'Keep exploring! You have more free limits available today.',
}) {
  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          fontWeight: 600,
        }}
      >
        <MonetizationOnIcon color="warning" />
        Confirm Credit Deduction
      </DialogTitle>

      <DialogContent>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <ChatBubbleOutlineIcon color="primary" />
          <Typography variant="body1" fontWeight={500}>
            {description ||
              `The amount to be deducted is ${price} ${price > 1 ? 'credits' : 'credit'}. Do you want to proceed?`}
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {caption}
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} startIcon={<CancelOutlinedIcon />} sx={{ color: '#888' }}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onConfirm} endIcon={<MonetizationOnIcon />} autoFocus>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
