import React, { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import phoneMockup from '../../assets/image/phoneMockup.webp';
import gStore from '../../assets/image/gplay.jpg';
import aStore from '../../assets/image/itunes.jpg';
import AppleIcon from '@mui/icons-material/Apple';
import AndroidIcon from '@mui/icons-material/Android';

const AppModal = ({open, setOpen}) => {

  const handleClose = () => setOpen(false);

  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" fill="#4CAF50" />
      <path
        d="M9 12l2 2 4-4"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5"> Get SpeedyChat as an App</Typography>
        <Button onClick={handleClose}>✕</Button>
      </DialogTitle>
      <DialogContent>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: 2,
            paddingBottom: '20px',
          }}
        >
          {/* iOS Section */}
          <Box
            sx={{
              flex: '1 1 300px',
              textAlign: 'left',
              padding: '30px',
              background: 'linear-gradient(180deg, #E6F0FA 0%, #B3E5FC 100%)',
              borderRadius: '20px',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <AppleIcon sx={{ fontSize: 32, color: '#1e1e1e', mr: 1 }} />
              <Typography variant="h4" sx={{ color: '#1e1e1e' }}>
                iOS APP
              </Typography>
            </Box>
            <Typography sx={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1e1e1e' }}>
              <CheckIcon />
              Access AI tools anytime, anywhere
            </Typography>
            <Typography
              sx={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '15px 0', color: '#1e1e1e' }}
            >
              <CheckIcon />
              Professional daily task assistance
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <img src={phoneMockup} alt="iOS Phone" style={{ maxWidth: '130px' }} />
              <Box
                component="img"
                src={aStore}
                alt="Google Play"
                sx={{ width: '130px', borderRadius: '10px', cursor: 'pointer' }}
                onClick={() =>
                  window.open(
                    'https://apps.apple.com/in/app/speedychat-pdf-chat-ai-tools/id6670736743',
                    '_blank'
                  )
                }
              />
            </Box>
          </Box>

          <Divider orientation="vertical" flexItem />

          {/* Android Section */}
          <Box
            sx={{
              flex: '1 1 300px',
              textAlign: 'left',
              padding: '30px',
              background: 'linear-gradient(180deg, #E6F0FA 0%, #B3E5FC 100%)',
              borderRadius: '20px',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <AndroidIcon sx={{ fontSize: 32, color: '#1e1e1e', mr: 1 }} />
              <Typography variant="h4" sx={{ color: '#1e1e1e' }}>
                Android APP
              </Typography>
            </Box>
            <Typography sx={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1e1e1e' }}>
              <CheckIcon />
              Access AI tools anytime, anywhere
            </Typography>
            <Typography
              sx={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '15px 0', color: '#1e1e1e' }}
            >
              <CheckIcon />
              Professional daily task assistance
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <img src={phoneMockup} alt="iOS Phone" style={{ maxWidth: '130px' }} />
              <Box
                component="img"
                src={gStore}
                alt="Google Play"
                sx={{ width: '150px', borderRadius: '10px', cursor: 'pointer' }}
                onClick={() =>
                  window.open(
                    'https://play.google.com/store/apps/details?id=com.writingassistantapp',
                    '_blank'
                  )
                }
              />

              {/* <Button
                variant="contained"
                // color="#1e1e1e"
                //   startIcon={<img src="https://via.placeholder.com/20?text=Apple" alt="Apple Icon" />}
                sx={{ marginBottom:'10px', width:'80%' }}
              >
                Play Store
              </Button> */}
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AppModal;
