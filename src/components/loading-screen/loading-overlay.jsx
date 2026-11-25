import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { keyframes } from '@emotion/react';

// Define animations
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
`;

export const LoadingOverlay = ({ message = 'Processing...' }) => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        bgcolor: isDarkMode
          ? 'rgba(22, 28, 36, 0.9)'
          : 'rgba(255, 255, 255, 0.9)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
        borderRadius: 2,
        backdropFilter: 'blur(3px)',
      }}
      role="alert"
      aria-busy="true"
      aria-label={message}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          border: '3px solid transparent',
          borderTop: '3px solid #42ccb4',
          borderRight: '3px solid #3ab8a0',
          borderRadius: '50%',
          animation: `${spin} 1s linear infinite`,
          position: 'relative',
          '&:before': {
            content: '""',
            position: 'absolute',
            top: 4,
            left: 4,
            right: 4,
            bottom: 4,
            borderRadius: '50%',
            border: '3px solid transparent',
            borderTop: '3px solid #42ccb4',
            animation: `${spin} 1.5s linear infinite reverse`,
          },
        }}
      />
      <Typography
        variant="caption"
        sx={{
          mt: 1,
          color: isDarkMode ? 'grey.400' : 'grey.700',
          animation: `${pulse} 2s ease-in-out infinite`,
          fontWeight: 'medium',
        }}
      >
        {message}
      </Typography>
    </Box>
  );
};

