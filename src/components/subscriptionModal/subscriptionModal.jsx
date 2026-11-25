import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useRouter } from 'src/routes/hooks';

export function SubscriptionModal({ isSubscriptionModalOpen, setIsSubscriptionModalOpen }) {
  const router = useRouter();
  return (
    <Dialog 
      fullWidth
      maxWidth="xs"
      open={isSubscriptionModalOpen}
      onClose={() => setIsSubscriptionModalOpen(false)}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          fontWeight: 600,
        }}
      >
        <WarningAmberOutlinedIcon color="warning" />
        Subscription Required
      </DialogTitle>

      <DialogContent>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <CreditCardOutlinedIcon color="primary" />
          <Typography variant="body1" fontWeight={500}>
            You need an active subscription to add credits to your account.
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          Please subscribe to a plan to unlock credit top-ups and other premium features.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => setIsSubscriptionModalOpen(false)}
          startIcon={<CloseOutlinedIcon />}
          sx={{ color: '#888' }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            setIsSubscriptionModalOpen(false);
            // Redirect to pricing page
            router.push('/pricing');
          }}
          endIcon={<ShoppingCartOutlinedIcon />}
          autoFocus
        >
          Subscribe
        </Button>
      </DialogActions>
    </Dialog>
  );
}
