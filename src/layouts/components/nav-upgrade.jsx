import React, { useState, useEffect } from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { alpha as hexAlpha, useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';
import { varAlpha, bgGradient } from 'src/theme/styles';

import { Label } from 'src/components/label';
import { adDetails } from 'src/redux/authReducer/action';
import playStoreIcon from '../../assets/image/playstoreIcon.png';
import appStoreIcon from '../../assets/image/appStoreicon.png';

import xIcon from '../../assets/icons/x.png';
import discordIcon from '../../assets/icons/discord.png';
import { Icon } from '@iconify/react';
import gStore from '../../assets/image/gplay.jpg';
import aStore from '../../assets/image/itunes.jpg';
import AppModal from 'src/components/appModal/appModal';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import { useRouter } from 'src/routes/hooks';
import { logger } from 'src/utils/logger';
import packageJson from '../../../package.json';

// import { useEffect } from 'react';

// ----------------------------------------------------------------------

export function NavUpgrade({ sx, ...other }) {
  const { activeSubscription } = useSelector((store) => store.AuthReducer);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  // logger.log('activeSubscriptionL:', activeSubscription);

  return (
    <Stack sx={{ px: 2, pt: 1.5, textAlign: 'center', ...sx }} {...other}>
      <Box
        sx={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          padding: '8px 10px',
          background: isDark
            ? 'linear-gradient(180deg, rgba(66, 204, 180, 0.15) 0%, rgba(66, 204, 180, 0.25) 100%)'
            : 'linear-gradient(180deg, #E6F0FA 0%, #B3E5FC 100%)',
          borderRadius: '7px',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          border: isDark ? '1px solid rgba(66, 204, 180, 0.3)' : 'none',
          '&:hover': {
            background: isDark
              ? 'linear-gradient(180deg, rgba(66, 204, 180, 0.2) 0%, rgba(66, 204, 180, 0.35) 100%)'
              : 'linear-gradient(180deg, #D1ECFF 0%, #81D4FA 100%)',
            borderColor: isDark ? 'rgba(66, 204, 180, 0.5)' : 'transparent',
          },
        }}
        onClick={() => router.push('/pricing')}
      >
        <RocketLaunchIcon
          sx={{
            fontSize: 22,
            color: isDark ? '#42ccb4' : '#1e1e1e',
          }}
        />
        {activeSubscription && activeSubscription?.is_active ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: isDark ? '#fff' : '#1e1e1e',
              }}
            >
              {activeSubscription?.plan_details?.name.charAt(0).toUpperCase() +
                activeSubscription?.plan_details?.name.slice(1)}{' '}
              Plan
            </Typography>

            <Typography sx={{ fontSize: '14px', color: 'text.secondary' }}>
              Renews on{' '}
              {new Date(activeSubscription && activeSubscription?.end_date).toLocaleDateString(
                'en-US',
                {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                }
              )}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
            <Typography
              sx={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: isDark ? '#fff' : '#1e1e1e',
              }}
            >
              PRICING
            </Typography>

            <Typography sx={{ fontSize: '14px', color: 'text.secondary' }}>
              No active subscription!
            </Typography>
          </Box>
        )}
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          padding: '8px 10px',
          marginTop: '10px',
          background: isDark
            ? 'linear-gradient(180deg, rgba(255, 183, 77, 0.15) 0%, rgba(255, 183, 77, 0.25) 100%)'
            : 'linear-gradient(180deg, #FFF8E1 0%, #FFE082 100%)',
          borderRadius: '7px',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
          border: isDark ? '1px solid rgba(255, 183, 77, 0.3)' : 'none',
          '&:hover': {
            background: isDark
              ? 'linear-gradient(180deg, rgba(255, 183, 77, 0.2) 0%, rgba(255, 183, 77, 0.35) 100%)'
              : 'linear-gradient(180deg, #FFF8E1 0%, #FFE082 100%)',
            borderColor: isDark ? 'rgba(255, 183, 77, 0.5)' : 'transparent',
          },
        }}
        onClick={() => setOpen(true)}
      >
        <SmartphoneIcon
          sx={{
            fontSize: 22,
            color: isDark ? '#FFB74D' : '#1e1e1e',
          }}
        />

        <Typography
          sx={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: isDark ? '#fff' : '#1e1e1e',
          }}
        >
          App
        </Typography>
      </Box>
      <Box
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid #e9ecee',
          paddingTop: '10px',
        }}
      >
        <Typography
          sx={{
            color: 'var(--layout-nav-text-disabled-color)',
            marginBottom: '5px',
            fontSize: '12px',
            textAlign: 'left',
          }}
        >
          Developed by{' '}
          <Link sx={{ color: '#42ccb4' }} target="_blank" to="https://ehatech.co/">
            EhaTech
          </Link>
        </Typography>
        <Box style={{ display: 'flex', gap: '7px', padding: '0 5px', alignItems: 'center' }}>
          <a href="https://www.linkedin.com/company/speedychat/posts/?feedView=all" target="_blank" rel="noopener noreferrer">
            <Icon
              icon="bi:linkedin"
              width={18}
              style={{
                color: isDark ? '#ffffff' : '#1e1e1e',
                verticalAlign: 'middle',
              }}
            />
          </a>

          <a href="https://x.com/SpeedyChat_" target="_blank" rel="noopener noreferrer">
            {/* <img src={xIcon} alt="x_SpeedyChat" width={25} style={{ display: 'block' }} /> */}
            <Icon
              icon="fa6-brands:x-twitter"
              width={18}
              style={{
                color: isDark ? '#ffffff' : '#1e1e1e',
                verticalAlign: 'middle',
              }}
            />
          </a>
        </Box>
      </Box>

      {/* Version Display */}
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '12px',
          padding: '8px 12px',
          background: isDark
            ? 'linear-gradient(135deg, rgba(66, 204, 180, 0.1) 0%, rgba(66, 165, 245, 0.1) 100%)'
            : 'linear-gradient(135deg, rgba(66, 204, 180, 0.08) 0%, rgba(66, 165, 245, 0.08) 100%)',
          borderRadius: '8px',
          border: `1px solid ${isDark ? 'rgba(66, 204, 180, 0.2)' : 'rgba(66, 165, 245, 0.2)'}`,
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
          '&:hover': {
            background: isDark
              ? 'linear-gradient(135deg, rgba(66, 204, 180, 0.15) 0%, rgba(66, 165, 245, 0.15) 100%)'
              : 'linear-gradient(135deg, rgba(66, 204, 180, 0.12) 0%, rgba(66, 165, 245, 0.12) 100%)',
            borderColor: isDark ? 'rgba(66, 204, 180, 0.35)' : 'rgba(66, 165, 245, 0.35)',
            transform: 'translateY(-2px)',
            boxShadow: isDark
              ? '0 4px 12px rgba(66, 204, 180, 0.15)'
              : '0 4px 12px rgba(66, 165, 245, 0.15)',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Icon
            icon="mdi:code-tags"
            width={18}
            style={{
              color: isDark ? '#42ccb4' : '#42A5F5',
            }}
          />
          <Typography
            sx={{
              fontSize: '13px',
              fontWeight: 600,
              color: isDark ? '#fff' : '#1e1e1e',
              letterSpacing: '0.5px',
            }}
          >
            Version
          </Typography>
          <Box
            sx={{
              padding: '2px 10px',
              background: isDark
                ? 'linear-gradient(135deg, #42ccb4 0%, #42A5F5 100%)'
                : 'linear-gradient(135deg, #42ccb4 0%, #42A5F5 100%)',
              borderRadius: '12px',
              boxShadow: isDark
                ? '0 2px 8px rgba(66, 204, 180, 0.3)'
                : '0 2px 8px rgba(66, 165, 245, 0.3)',
            }}
          >
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 700,
                color: '#fff',
                letterSpacing: '0.5px',
              }}
            >
              v{packageJson.version}
            </Typography>
          </Box>
        </Box>
      </Box>
      <AppModal open={open} setOpen={setOpen} />
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function UpgradeBlock({ sx, ...other }) {
  const dispatch = useDispatch();
  const { downloadAd } = useSelector((store) => store.AuthReducer);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % downloadAd.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [downloadAd.length]);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <Stack
        sx={{
          borderRadius: 2,
          position: 'relative',
          overflow: 'hidden',
          ...sx,
        }}
        {...other}
      >
        <Box sx={{ display: 'flex', position: 'relative', width: '100%', overflow: 'hidden' }}>
          {downloadAd?.map((slide, index) => (
            <Box
              key={index}
              component="img"
              src={slide.image_url}
              sx={{
                width: '100%',
                height: '100px',
                display: currentSlide === index ? 'block' : 'none',
                transition: 'opacity 0.5s ease-in-out',
                borderRadius: 2,
              }}
              onClick={() => {
                if (slide?.target_url) {
                  window.open(slide.target_url, '_blank');
                }
              }}
            />
          ))}
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          {downloadAd.map((_, index) => (
            <Box
              key={index}
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: currentSlide === index ? 'white' : 'grey',
                mx: 0.5,
                cursor: 'pointer',
              }}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </Box>
      </Stack>
    </>
  );
}
