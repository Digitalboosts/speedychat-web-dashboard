import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { useRouter } from 'src/routes/hooks';

const bounce = keyframes`
  0%, 100% {
    transform: rotate(180deg) translateY(0);
  }
  50% {
    transform: rotate(180deg) translateY(-5px);
  }
`;

const SideLabel = ({ price, unit = 'slide' }) => {
  const router = useRouter();
  return (
    <Box
      sx={{
        cursor: 'pointer',
        position: 'fixed',
        bottom: 16,
        right: 12,
        writingMode: 'vertical-rl',
        transform: 'rotate(180deg)',
        background: 'linear-gradient(to right, #facc15, #f97316)',
        color: '#ffffff',
        px: 1.5,
        py: 2,
        borderRadius: 1,
        fontWeight: 'bold',
        boxShadow: 4,
        animation: `${bounce} 1.6s ease-in-out infinite`,
        zIndex: 1300,
      }}
      onClick={() => router.push('/pricing')}
    >
      <Typography variant="body2" fontWeight={600}>
        {price == 1 ? `${price} credit/${unit}` : `${price} credits/${unit}`}
      </Typography>
    </Box>
  );
};

export default SideLabel;
