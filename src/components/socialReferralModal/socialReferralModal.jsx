import React, { useEffect, useState } from 'react';
import {
  Modal,
  Box,
  Button,
  IconButton,
  Dialog,
  DialogContent,
  Typography,
  TextField,
  InputAdornment,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Iconify } from '../iconify';
import { LoadingButton } from '@mui/lab';
import authModalPic from '../../assets/image/authModalPic.webp';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateReferralCode } from 'src/redux/authReducer/action';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';

export function SocialReferralModal({ showReferralModal, handleClose }) {
  const { token } = useSelector((store) => store.AuthReducer);

  const [referrer, setReferrer] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const location = useLocation();

    useEffect(() => {
      if (location?.search.includes('SpeedyChat_') || location?.search.includes('ExpediChat_')) {
        const ref = location.search.substring(1);
        setReferrer(ref);
      }
    }, [location]);

  const handleSkip = () => {
    localStorage.removeItem('isRegister');
    handleClose();
  };

  const handleUpdateReferral = () => {
    setLoading(true);
    if (referrer == '') {
      toast.error('Please enter a referral code');
      setLoading(false);
      return;
    }
    const payload = {
      referrer_by: referrer,
    };
    dispatch(updateReferralCode(payload, token))
      .then(() => {
        setLoading(false);
        handleClose();
        // logger.log('response:');
        toast.success('Referral code applied successfully');
      })
      .catch((err) => {
        setLoading(false);
        // logger.log('hi:', err);
        toast.error(err.response.data.error);
      });
  };

  return (
    <Dialog
      open={showReferralModal}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="auth-modal-title"
      style={{ padding: '0px' }}
    >
      <DialogContent style={{ padding: '0px' }}>
        <Box
          sx={{
            display: 'flex',
            // height: '450px',
            flexDirection: { xs: 'column', sm: 'row' },
            height: { xs: 'auto', sm: '450px' },
            width: '100%',
            overflow: 'hidden',
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleClose}
            sx={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              // color: '#1e1e1e',
              zIndex: 1,
            }}
          >
            <CloseIcon />
          </IconButton>

          <Box
            sx={{
              '& img': {
                width: '100%',
                height: { xs: '250px', md: '450px', sm: '450px' },
                objectFit: 'cover',
              },
            }}
          >
            <img src={authModalPic} alt="Login Illustration" />
          </Box>

          <Box style={{ padding: '20px' }}>
            {/* Heading */}
            <Typography
              //   variant="body2"
              sx={{
                textAlign: 'center',
                fontSize: '1.8rem',
                fontWeight: 'bold',
                marginTop: '3rem',
              }}
            >
              Enter referral code
            </Typography>

            {/* Description */}
            <Typography
              variant="body2"
              sx={{
                textAlign: 'center',
                color: 'text.secondary',
              }}
            >
             Referral Code (Optional): Enter a referral code to unlock additional benefits
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
              <TextField
                variant="standard"
                size="small"
                value={referrer}
                placeholder="Enter referral code here... "
                onChange={(e) => setReferrer(e.target.value)}
                sx={{ width: '96%', marginTop: '4.5rem' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="bitcoin-icons:coins-filled" width={20} />
                    </InputAdornment>
                  ),
                }}
                onKeyUp={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    continueRegistration();
                  }
                }}
              />
            </Box>

            {/* Authentication Buttons */}
            <Box sx={{ display: 'flex', gap: '20px' }}>
              <LoadingButton
                // loading={loading}
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '1rem',
                  marginBottom: '0.7rem',
                  background: '#fff',
                  border: '1px solid #42ccb4',
                  borderRadius: '50px',
                  color: '#1e1e1e',
                }}
                onClick={handleSkip}
              >
                Skip
              </LoadingButton>
              <LoadingButton
                loading={loading}
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '1rem',
                  marginBottom: '0.7rem',
                  backgroundColor: '#42ccb4',
                  borderRadius: '50px',
                }}
                onClick={handleUpdateReferral}
              >
                Continue
              </LoadingButton>
            </Box>

            <Box
              sx={{
                display: 'flex',
                // justifyContent: 'center',
                marginTop: '2rem',
                justifyContent: 'space-evenly',
              }}
            >
              <Button
                sx={{ color: '#42ccb4' }}
                component={Link}
                target="_blank"
                to="/privacy-policy"
              >
                Privacy Policy
              </Button>
              <Button
                sx={{ color: '#42ccb4' }}
                component={Link}
                target="_blank"
                to="/terms-and-conditions"
              >
                Terms of Service
              </Button>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
