import React, { useState } from 'react';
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
import { FileManagerNewFolderDialog } from 'src/sections/file-manager/file-manager-new-folder-dialog';
import { useSelector } from 'react-redux';
import { SubscriptionModal } from './subscriptionModal/subscriptionModal';

export default function InsufficientCreditsDialog({ open, onClose }) {
  const [allowTopup, setAllowTopup] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  const { activeSubscription } = useSelector((store) => store.AuthReducer);

  return (
    <>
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
          Top Up Required
        </DialogTitle>

        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ChatBubbleOutlineIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              You don’t have enough credits to continue. Please top up.
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary">
            Unlock more responses and continue your experience without interruptions.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} startIcon={<CancelOutlinedIcon />} sx={{ color: '#888' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              if (activeSubscription?.is_active) {
                setAllowTopup(true);
              } else {
                setIsSubscriptionModalOpen(true);
              }
              onClose();
            }}
            endIcon={<MonetizationOnIcon />}
            autoFocus
          >
            Top Up Now
          </Button>
        </DialogActions>
      </Dialog>

      <FileManagerNewFolderDialog
        open={allowTopup}
        onClose={() => setAllowTopup(false)}
        title="Top Up Credits"
        credit
      />

      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
    </>
  );
}
