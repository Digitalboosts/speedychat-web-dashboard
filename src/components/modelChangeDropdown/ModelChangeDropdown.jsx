// components/ModelChangeDropdown.js

import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { useSelector, useDispatch } from 'react-redux';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import SpeedIcon from '@mui/icons-material/Speed';
import MemoryIcon from '@mui/icons-material/Memory';
import { store } from 'src/redux/store';
import AuthModal from '../authModal/authModal';
import LockIcon from '@mui/icons-material/Lock';
import CloseIcon from '@mui/icons-material/Close';

// ICONS
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import PixIcon from '@mui/icons-material/Pix';
import { logger } from 'src/utils/logger';
import {
  getRemainingChatLimit,
  updateRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';
import { toast } from 'sonner';

const ModelChangeDropdown = ({ setSlectedModelObject, data }) => {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedModel, setSelectedModel] = useState({});
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [showPaidModelsInfo, setShowPaidModelsInfo] = useState(false);
  const [prevFreeLimit, setPrevFreeLimit] = useState(data.freeLimitLeft);
  const [showIndianOnly, setShowIndianOnly] = useState(false);

  const [isSwitchModal, setIsSwitchModal] = useState(false);

  const open = Boolean(anchorEl);
  const modelButtonRef = useRef(null);
  const { allAiModels } = useSelector((store) => store.AiAssistantReducer);
  const { allMessage, isAuth, token } = useSelector((store) => store.AuthReducer);
  const remainingChatLimit = useSelector((store) => store.AiChatReducer.remainingChatLimit);
  const price = allMessage
    ?.filter((tool) => tool.tool_name === 'AiAssistance')
    .map((tool) => tool.price)[0];

  useEffect(() => {
    // logger.log('Test1:', data.aiSwitchToPaid, selectedModel.isFree, isSwitchModal);

    if (
      (data.freeLimitLeft <= 0 && selectedModel.isFree && data.paidLimitLeft > 0) ||
      (data.switchToPaid && selectedModel.isFree && data.paidLimitLeft > 0) ||
      (data.aiSwitchToPaid && selectedModel.isFree)
    ) {
      setIsSwitchModal(true);
      // logger.log('Test2:', data.aiSwitchToPaid, selectedModel.isFree, isSwitchModal);
    }

    const hasDecreased = data.freeLimitLeft < prevFreeLimit;

    if (
      selectedModel?.isFree && // Condition 1
      hasDecreased // Condition 2
    ) {
      // Show dialog only when free limit decreases while using a free model
      // logger.log('truee');
      setShowPaidModelsInfo(true);
    }

    // Always update previous value
    setPrevFreeLimit(data.freeLimitLeft);
  }, [data.freeLimitLeft, data.paidLimitLeft, data.switchToPaid, data.aiSwitchToPaid]);

  // Filter models based on country preference
  const filteredModels = showIndianOnly
    ? allAiModels?.filter(model => model.country === 'IN') || []
    : allAiModels || [];

  // Handle country filter change
  useEffect(() => {
    if (showIndianOnly && selectedModel && selectedModel.country !== 'IN') {
      // If switching to Indian only and current model is not Indian, select first Indian model
      const indianModel = allAiModels?.find(model => model.country === 'IN' && model.isFree);
      if (indianModel) {
        setSelectedModel(indianModel);
        setSlectedModelObject(indianModel);
      }
    } else if (!showIndianOnly && filteredModels?.length > 0 && !selectedModel?.model_name) {
      // If switching back to all models and no model selected, select first free model
      const defaultModel = filteredModels.find((model) => model.isFree);
      if (defaultModel) {
        setSelectedModel(defaultModel);
        setSlectedModelObject(defaultModel);
      }
    }
  }, [showIndianOnly, allAiModels]);

  // Automatically select the first free model if authenticated/not authenticated.
  useEffect(() => {
    if (filteredModels?.length > 0 && !selectedModel?.model_name) {
      const defaultModel = filteredModels.find((model) => model.isFree); // first free model
      // logger.log('defaultModel:', defaultModel);

      if (defaultModel) {
        setSlectedModelObject(defaultModel);
        setSelectedModel(defaultModel);
      }
    }
  }, [isAuth, filteredModels]);

  // Fetch user limit and initialize model filter preference (for Chat/AI Assistant)
  useEffect(() => {
    const fetchUserLimit = async () => {
      if (isAuth && token) {
        try {
          const response = await dispatch(getRemainingChatLimit(token.access));
          // Determine which config to read based on the tool
          const configField = data.toolName === 'Chat' ? 'chat_config' : 'aiassistant_config';
          const selectedModel = response?.data?.user_limit?.[configField]?.model_name;
          // Set to Indian models if the selected model is 'indian', otherwise default to Global (all models)
          setShowIndianOnly(selectedModel === 'indian');
          logger.log(`${data.toolName} model filter preference loaded:`, selectedModel);
        } catch (error) {
          logger.error('Error fetching user limit:', error);
        }
      }
    };
    fetchUserLimit();
  }, [dispatch, token, isAuth, data.toolName]);

  // Handler for model filter toggle
  const handleFilterToggle = async (showIndian) => {
    setShowIndianOnly(showIndian);

    if (isAuth && token) {
      try {
        // Determine which field to update based on the tool
        const fieldName = data.toolName === 'Chat' ? 'chat_config' : 'aiassistant_config';

        const payload = {
          [fieldName]: {
            model_name: showIndian ? 'indian' : 'global',
          },
        };

        await dispatch(updateRemainingChatLimit(payload, token.access));
        logger.log(`${data.toolName} model filter updated:`, showIndian ? 'Indian' : 'Global');
        toast.success(`Switched to ${showIndian ? 'Indian' : 'All'} models`);
      } catch (error) {
        logger.error('Error updating model filter preference:', error);
        toast.error('Failed to update model preference');
        // Revert the state on error
        setShowIndianOnly(!showIndian);
      }
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (model) => {
    // logger.log('model:', model);

    if (model) {
      setSelectedModel(model);
      setSlectedModelObject(model);
    }

    setAnchorEl(null);
  };

  const getModelIcon = (modelName) => {
    switch (modelName) {
      case 'gpt-4o':
        return <AutoAwesomeIcon fontSize="small" sx={{ color: '#facc15' }} />;
      case 'gpt-3.5':
        return <FlashOnIcon fontSize="small" sx={{ color: '#38bdf8' }} />;
      case 'grok-2':
        return <GraphicEqIcon fontSize="small" sx={{ color: '#fb7185' }} />;
      case 'mistral':
        return <SpeedIcon fontSize="small" sx={{ color: '#4ade80' }} />;
      case 'gpt-4.1-nano':
        return <MemoryIcon fontSize="small" sx={{ color: '#c084fc' }} />;
      case 'gpt-4.1-mini':
        return <FlashOnIcon fontSize="small" sx={{ color: '#60a5fa' }} />;
      case 'llama-3.3':
        return <AutoAwesomeIcon fontSize="small" sx={{ color: '#f59e0b' }} />;
      case 'mixtral-8x7b':
        return <GraphicEqIcon fontSize="small" sx={{ color: '#10b981' }} />;
      default:
        return <PixIcon fontSize="small" sx={{ color: '#e879f9' }} />;
    }
  };

  const handleSwitchModalClose = () => {
    setIsSwitchModal(false);
    data?.setSwitchToPaid && data?.setSwitchToPaid(false);
    data?.setAiSwitchToPaid && data?.setAiSwitchToPaid(false);
  };
  logger.log("allAiModels", allAiModels);

  return (
    <Box>
      <Box
        onClick={handleClick}
        ref={modelButtonRef}
        sx={{
          display: 'flex',
          alignItems: 'center',
          padding: '7px 14px',
          borderRadius: 2,
          backgroundColor: '#1e1e1e',
          border: '1px solid #333',
          cursor: 'pointer',
          width: 'fit-content',
          gap: 1,
        }}
      >
        {getModelIcon(selectedModel?.model_name)}
        <Typography variant="body2" color="#fff">
          {selectedModel?.model_name}
        </Typography>
        <ArrowDropDownIcon sx={{ color: '#fff' }} />
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
        PaperProps={{
          style: {
            width: '100%', // Full width to fit on small screens
            maxWidth: '900px', // Max width for larger screens
            padding: '16px',
          },
        }}
      >
        {/* Country Filter Toggle */}
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#f5f5f5',
              borderRadius: '25px',
              padding: '4px',
              border: '1px solid #e0e0e0',
              position: 'relative',
              width: 'fit-content',
            }}
          >
            {/* All Models Button */}
            <Box
              onClick={() => {
                handleFilterToggle(false);
                if (!selectedModel || !allAiModels?.find(m => m.model_name === selectedModel.model_name)) {
                  const defaultModel = allAiModels?.find(model => model.isFree);
                  if (defaultModel) {
                    setSelectedModel(defaultModel);
                    setSlectedModelObject(defaultModel);
                  }
                }
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '20px',
                cursor: 'pointer',
                backgroundColor: !showIndianOnly ? '#1976d2' : 'transparent',
                color: !showIndianOnly ? '#fff' : '#666',
                transition: 'all 0.3s ease',
                fontWeight: !showIndianOnly ? '600' : '400',
                fontSize: '14px',
                '&:hover': {
                  backgroundColor: !showIndianOnly ? '#1565c0' : '#e3f2fd',
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'inherit', fontSize: 'inherit' }}>
                🌍 All Models
              </Typography>
            </Box>

            {/* Indian Models Button */}
            <Box
              onClick={() => {
                handleFilterToggle(true);
                const indianModel = allAiModels?.find(model => model.country === 'IN' && model.isFree);
                if (indianModel) {
                  setSelectedModel(indianModel);
                  setSlectedModelObject(indianModel);
                }
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '20px',
                cursor: 'pointer',
                backgroundColor: showIndianOnly ? '#ff9800' : 'transparent',
                color: showIndianOnly ? '#fff' : '#666',
                transition: 'all 0.3s ease',
                fontWeight: showIndianOnly ? '600' : '400',
                fontSize: '14px',
                '&:hover': {
                  backgroundColor: showIndianOnly ? '#f57c00' : '#fff3e0',
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'inherit', fontSize: 'inherit' }}>
                🇮🇳 Indian Models
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Current Filter Info */}
        <Box sx={{ mb: 2, textAlign: 'center' }}>
          <Typography
            variant="caption"
            sx={{
              color: showIndianOnly ? '#ff9800' : '#1976d2',
              fontWeight: 500,
              backgroundColor: showIndianOnly ? '#fff3e0' : '#e3f2fd',
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '12px'
            }}
          >
            {showIndianOnly
              ? `Showing ${filteredModels?.length || 0} Indian models`
              : `Showing all ${filteredModels?.length || 0} models`
            }
          </Typography>
        </Box>

        {filteredModels?.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No models available for the selected region
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try switching to "All Models" to see more options
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              // flexDirection: { xs: 'column', sm:'row' }
            }}
          >
            {/* Paid Models Column */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: '10px' }}>
                <Typography variant="h6">Paid Models</Typography>
                {data.toolName == 'Chat' ? (
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#f87171',
                      filter: isAuth ? 'none' : 'blur(4px)',
                      transition: 'filter 0.3s ease',
                    }}
                  >
                    {data.paidLimitLeft}/{data.paidMessagesLimit}
                  </Typography>
                ) : (
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#f87171',
                      filter: isAuth ? 'none' : 'blur(4px)',
                      transition: 'filter 0.3s ease',
                    }}
                  >
                    {price} Credits/Response
                  </Typography>
                )}
                {!isAuth && <LockIcon sx={{ fontSize: 14, color: '#f87171' }} />}
              </Box>
              {filteredModels
                ?.filter((model) => !model.isFree)
                .map((ele) => {
                  const requiresAuth = !isAuth;
                  return (
                    <MenuItem
                      key={ele.model_name}
                      onClick={() => {
                        if (requiresAuth) {
                          setAuthModalVisible(true);
                        } else {
                          handleClose(ele);
                        }
                      }}
                      sx={{ alignItems: 'flex-start' }}
                    >
                      <ListItemIcon>{getModelIcon(ele.model_name)}</ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography>{ele.model_name}</Typography>
                            {!isAuth && <LockIcon sx={{ fontSize: 14, color: '#f87171' }} />}
                          </Box>
                        }
                        secondary={ele.description}
                        sx={{
                          whiteSpace: 'wrap',
                          width: '320px',
                        }}
                      />
                      {selectedModel.model_name === ele.model_name && !requiresAuth && (
                        <CheckIcon fontSize="small" />
                      )}
                    </MenuItem>
                  );
                })}
            </Box>

            <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

            {/* Free Models Column */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: '10px' }}>
                <Typography variant="h6">Free Models </Typography>
                <Typography variant="body1" sx={{ color: '#42ccb4' }}>
                  {data.freeLimitLeft}/{data.dailyFreeLimit}
                </Typography>
              </Box>
              {filteredModels
                .filter((model) => model.isFree)
                .map((ele) => (
                  <MenuItem
                    key={ele.model_name}
                    onClick={() => handleClose(ele)}
                    sx={{ alignItems: 'flex-start' }}
                  >
                    <ListItemIcon>{getModelIcon(ele.model_name)}</ListItemIcon>
                    <ListItemText
                      primary={<Typography>{ele.model_name}</Typography>}
                      secondary={ele.description}
                      sx={{
                        whiteSpace: 'wrap',
                        width: '320px',
                      }}
                    />
                    {selectedModel.model_name === ele.model_name && <CheckIcon fontSize="small" />}
                  </MenuItem>
                ))}
            </Box>
          </Box>
        )}
      </Menu>

      {showPaidModelsInfo && selectedModel.isFree && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            p: 2.5,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #1f2937, #111827)',
            border: '1px solid #333',
            color: '#fff',
            zIndex: 1500,
            width: 340,
            boxShadow: '0 0 12px rgba(255, 255, 255, 0.1)',
            animation: 'fadeInUp 0.4s ease',
            '@keyframes fadeInUp': {
              from: { opacity: 0, transform: 'translateY(20px)' },
              to: { opacity: 1, transform: 'translateY(0)' },
            },
          }}
        >

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#facc15' }}>
              🚀 Upgrade for Accurate Results
            </Typography>
            <CloseIcon
              fontSize="small"
              sx={{ cursor: 'pointer', color: '#9ca3af' }}
              onClick={() => setShowPaidModelsInfo(false)}
            />
          </Box>

          <Typography variant="body2" sx={{ mt: 1.5, color: '#d1d5db' }}>
            Get faster, sharper, and more reliable responses with advanced models like GPT-4 Turbo & Mistral.
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.5, mt: 2 }}>
            <AutoAwesomeIcon fontSize="medium" sx={{ color: '#facc15' }} />
            <FlashOnIcon fontSize="medium" sx={{ color: '#38bdf8' }} />
            <GraphicEqIcon fontSize="medium" sx={{ color: '#fb7185' }} />
          </Box>

          <Button
            variant="contained"
            size="small"
            fullWidth
            sx={{
              mt: 2,
              background: 'linear-gradient(to right, #facc15, #f97316)',
              color: '#000',
              fontWeight: 'bold',
              textTransform: 'none',
              '&:hover': {
                background: 'linear-gradient(to right, #facc15, #f59e0b)',
              },
            }}
            onClick={() => {
              if (modelButtonRef.current) {
                setAnchorEl(modelButtonRef.current); // anchor properly
              }
              setShowPaidModelsInfo(false);
            }}
          >
            ⚡ See Powerful Models
          </Button>
        </Box>
      )}

      <Dialog fullWidth maxWidth="xs" open={isSwitchModal} onClose={() => setIsSwitchModal(false)}>
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            fontWeight: 600,
          }}
        >
          <InfoOutlinedIcon color="warning" />
          Daily Free Limit Over
        </DialogTitle>

        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ChatBubbleOutlineIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {`You've reached your daily free ${data.toolName} limit – switch to paid models if you want to
              continue conversation.`}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            Unlock more chats and keep the conversation going without interruption.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleSwitchModalClose}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              const paidModel = filteredModels.find((model) => model.isFree == false);
              setSlectedModelObject(paidModel);
              setSelectedModel(paidModel);
              setIsSwitchModal(false);
              data.setSwitchToPaid && data?.setSwitchToPaid(false);
              data?.setAiSwitchToPaid && data?.setAiSwitchToPaid(false);
            }}
            endIcon={<MonetizationOnIcon />}
            autoFocus
          >
            Switch to paid model
          </Button>
        </DialogActions>
      </Dialog>


      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
    </Box>
  );
};

export default ModelChangeDropdown;
