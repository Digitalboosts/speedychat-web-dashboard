import { useState, useEffect, useCallback, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme } from '@mui/material/styles';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;
const POLLING_INTERVAL = 5000;

const isEqual = (a, b) =>
  JSON.stringify(a.map((i) => i._id)) === JSON.stringify(b.map((i) => i._id));

export const CustomCircularProgress = ({ size = 40, strokeWidth = 5, progress = 0 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <Box sx={{ width: size, height: size, display: 'inline-block', position: 'relative' }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff5630" />
            <stop offset="100%" stopColor="#ff8a50" />
          </linearGradient>
        </defs>
        <circle
          stroke="#eee"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          stroke="url(#progressGradient)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            transition: 'stroke-dashoffset 0.7s ease',
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
          }}
        />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontWeight: 600,
          fontSize: '12px',
          color: '#ff5630',
        }}
      >
        {`${Math.round(progress)}%`}
      </Box>
    </Box>
  );
};

export default function ProcessingDrawer() {
  const theme = useTheme();
  const { token, isAuth } = useSelector((s) => s.AuthReducer);
  const [open, setOpen] = useState(false);
  const [processingItems, setProcessingItems] = useState([]);
  const prevProcessingItemsRef = useRef([]);

  const fetchProcessingData = useCallback(async () => {
    if (!token?.access) return;

    try {
      const response = await axios.get(
        `${API_KEY}get/tools/data/?docs_type=assured_seo,humanized_content,ppt_data,summarizer,scanned_to_text,scan_to_native,Aiassistent`,
        {
          headers: {
            Authorization: `Bearer ${token.access}`,
          },
        }
      );
      logger.log("responseppp", response);
      const newProcessingItems = response?.data?.data?.filter(
        (item) => item?.status?.toLowerCase() === "processing"
      );

      logger.log("newProcessingItems", newProcessingItems);
      const prevProcessingItems = prevProcessingItemsRef?.current;

      if (!isEqual(prevProcessingItems, newProcessingItems)) {
        setProcessingItems(newProcessingItems);
        prevProcessingItemsRef.current = newProcessingItems;

        const completedPptItems = prevProcessingItems
          .filter(
            (prevItem) => prevItem.docs_type === 'ppt_data' && prevItem.status === 'processing'
          )
          .filter((prevItem) => {
            const currentItem = newProcessingItems.find((item) => item._id === prevItem._id);
            return (
              !currentItem ||
              (currentItem.status !== 'processing' && currentItem.progress_percentage >= 100)
            );
          });

        if (completedPptItems.length > 0) {
          logger.log('Completed PPT items:', completedPptItems);
          // await checkAndGenerateImages(completedPptItems);
        }
      }
    } catch (error) {
      logger.error('Error fetching processing data:', error);
      setProcessingItems([]);
    }
  }, [token]);

  useEffect(() => {
    if (!isAuth || !token?.access) return;

    let interval;

    const startPolling = async () => {
      await fetchProcessingData();
      interval = setInterval(fetchProcessingData, POLLING_INTERVAL);
    };

    startPolling();

    return () => clearInterval(interval);
  }, [fetchProcessingData, isAuth, token?.access]);

  const shouldShowDrawer = processingItems.length > 0;
  const firstItem = processingItems[0] || {};
  const progress = Math.min(Math.max(firstItem.progress_percentage || 0, 0), 100);

  const renderDrawerContent = () => (
    <Scrollbar>
      <Box sx={{ p: 3, pt: 8 }}>
        {/* Header */}
        <Box sx={{ mb: 3, pl: 1 }}>
          <Typography variant="h6" fontWeight={700} sx={{ color: 'text.primary', mb: 0.5 }}>
            Processing Tasks
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {processingItems.length} {processingItems.length === 1 ? 'task' : 'tasks'} in progress
          </Typography>
        </Box>

        {processingItems.map(({ _id, file_name, docs_type, progress_percentage }) => {
          // Better progress logic
          const rawProgress = progress_percentage || 0;
          const progressValue = Math.min(Math.max(rawProgress, 0), 100);
          const isCompleted = progressValue >= 100;
          const isProcessing = progressValue > 0 && progressValue < 100;
          const isStarting = progressValue === 0;

          return (
            <Paper
              key={_id}
              elevation={0}
              sx={{
                mb: 2.5,
                p: 0,
                borderRadius: 1.5,
                border: '1px solid',
                borderColor: isCompleted ? 'success.light' : 'divider',
                bgcolor: 'background.paper',
                overflow: 'hidden',
                position: 'relative',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
                  borderColor: isCompleted ? 'success.main' : '#1e1e1e',
                  transform: 'translateY(-1px)',
                },
                '&:before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: isCompleted
                    ? 'linear-gradient(90deg, #00c853 0%, #4caf50 100%)'
                    : 'linear-gradient(90deg, #1e1e1e 0%, #1e1e1e 100%)',
                  opacity: 0.8,
                },
              }}
            >
              <Box sx={{ p: 1.75 }}>
                {/* Header Row */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    mb: 2,
                  }}
                >
                  <Box sx={{ flex: 1, mr: 2 }}>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{
                        color: 'text.primary',
                        mb: 0.5,
                        lineHeight: 1.3,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        fontSize: '0.875rem', // Increased from 12px
                      }}
                      title={file_name || 'Untitled Document'}
                    >
                      {file_name || 'Untitled Document'}
                    </Typography>


                  </Box>

                  {/* Progress Badge */}
                  {/* <Box
                  sx={{
                    px: 0.75,
                    py: 0.55,
                    borderRadius: 2,
                    background: isCompleted
                      ? 'linear-gradient(135deg, #00c853 0%, #4caf50 100%)'
                      : 'linear-gradient(135deg, #ff5630 0%, #ff8a50 100%)',
                    color: '#fff',
                    minWidth: 48,
                    textAlign: 'center',
                    boxShadow: isCompleted
                      ? '0 2px 8px rgba(0, 200, 83, 0.25)'
                      : '0 2px 8px rgba(255, 86, 48, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.5,
                  }}
                >
                  <Typography variant="caption" fontWeight={700} sx={{ fontSize: '0.65rem' }}>
                    {Math.round(progressValue)}%
                  </Typography>
                </Box> */}

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        bgcolor: isCompleted ? 'success.lighter' : 'warning.lighter',
                        display: 'inline-flex',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          textTransform: 'capitalize',
                          color: isCompleted ? 'success.dark' : 'warning.dark',
                          fontWeight: 500,
                          fontSize: '0.7rem',
                        }}
                      >
                        {docs_type.replace(/_/g, ' ')}
                      </Typography>
                    </Box>

                    {isCompleted && (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          color: 'success.main',
                          ml: 0.5,
                        }}
                      >
                        <Iconify icon="mingcute:check-circle-fill" width={14} />
                      </Box>
                    )}
                  </Box>
                </Box>

                {/* Progress Bar */}
                <Box sx={{ position: 'relative', mb: 1.5 }}>
                  <LinearProgress
                    variant="determinate"
                    value={progressValue}
                    sx={{
                      height: 4,
                      borderRadius: 3,
                      backgroundColor: 'grey.100',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 3,
                        background: isCompleted
                          ? 'linear-gradient(90deg, #00c853 0%, #4caf50 100%)'
                          : 'linear-gradient(90deg, #ff5630 0%, #ff8a50 100%)',
                        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                      },
                    }}
                  />

                  {/* Progress Glow Effect - Fixed color */}
                  <Box
                    sx={{
                      position: 'absolute',
                      height: 4,
                      borderRadius: 3,
                      background: isCompleted
                        ? 'linear-gradient(90deg, transparent 0%, rgba(0, 200, 83, 0.3) 50%, transparent 100%)'
                        : 'linear-gradient(90deg, transparent 0%, rgba(255, 86, 48, 0.3) 50%, transparent 100%)',
                      transform: `translateX(${progressValue - 100}%)`,
                      transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                      pointerEvents: 'none',
                    }}
                  />
                </Box>

                {/* Status Text */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: isCompleted ? 'success.main' : '#FF5630',
                      fontWeight: 600,
                      fontSize: '0.75rem', // Slightly increased
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    {isCompleted ? (
                      <>
                        <Iconify icon="mingcute:check-circle-fill" width={12} />
                        Completed
                      </>
                    ) : isProcessing ? (
                      <>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            fontSize: '0.65rem',
                            bgcolor: '#FF5630',
                            animation: 'pulse 2s infinite',
                            '@keyframes pulse': {
                              '0%': { opacity: 1 },
                              '50%': { opacity: 0.5 },
                              '100%': { opacity: 1 },
                            },
                          }}
                        />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            bgcolor: '#FF5630',
                            animation: 'blink 1.5s infinite',
                            '@keyframes blink': {
                              '0%': { opacity: 0.3 },
                              '50%': { opacity: 1 },
                              '100%': { opacity: 0.3 },
                            },
                          }}
                        />
                        Starting...
                      </>
                    )}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.65rem', // Slightly increased
                    }}
                  >
                    {isCompleted
                      ? 'Ready to view'
                      : isProcessing
                        ? `${Math.round(progressValue)}%`
                        : 'Initializing...'
                    }
                  </Typography>
                </Box>
              </Box>
            </Paper>
          );
        })}
      </Box>
    </Scrollbar>
  );

  if (!shouldShowDrawer) return null;

  return (
    <>
      <Box
        sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px', cursor: 'pointer' }}
        onClick={() => setOpen(true)}
      >
        <CustomCircularProgress progress={progress} size={40} />
      </Box>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: 340 } }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          sx={{ position: 'absolute', top: 12, left: 12, zIndex: 9 }}
        >
          <Iconify icon="mingcute:close-line" />
        </IconButton>

        {renderDrawerContent()}
      </Drawer>
    </>
  );
}
