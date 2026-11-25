import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { RouterLink } from 'src/routes/components';
import { Iconify } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { useSelector } from 'react-redux';
import { Typography, useTheme } from '@mui/material';
import ModelChangeDropdown from 'src/components/modelChangeDropdown/ModelChangeDropdown';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function ProductDetailsToolbar({
  publish,
  backLink,
  editLink,
  liveLink,
  publishOptions,
  onChangePublish,
  downloadBtnText,
  sx,
  handleClick,
  draftLink,
  allFilesLink,
  _id,
  slug,
  text,
  handleCreateNew,
  isResponseReceived,
  responseReceived,
  handleHumanizeContent,
  humanizedContent,
  showHumanizedContent,
  setShowHumanizedContent,
  setDialogOpen,
  clearState,
  heading,
  setAuthModalVisible,
  AiAssistantFreeLimitLeft,
  AiAssitantDailyFreeLimit,
  setSlectedModelObject,
  selectedModelObject,
  aiAssistantPrice,
  aiSwitchToPaid,
  setAiSwitchToPaid,
  responseText,
  ...other
}) {
  const popover = usePopover();
  const { isAuth } = useSelector((store) => store.AuthReducer);
  const navigate = useNavigate();
  // logger.log('downloadBtnText:', downloadBtnText);
  // logger.log('_id:', _id);

  const handleButtonClick = () => {
    if (isAuth) {
      navigate(allFilesLink); // Navigate to the specified route
    } else {
      setAuthModalVisible(true);
    }
  };
  // logger.log('isResponseReceived:', isResponseReceived);
  // logger.log('selectedModelObject?.isFree:', selectedModelObject?.isFree);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const handleCopyResponse = async () => {
    try {
      if (!responseText || responseText.trim() === '') {
        toast.error('Nothing to copy');
        return;
      }
      await navigator.clipboard.writeText(responseText);
      toast.success('Response copied to clipboard');
    } catch (err) {
      console.error('Copy failed', err);
      toast.error('Failed to copy');
    }
  };
  return (
    <>
      <Stack
        spacing={1.5}
        direction="row"
        sx={{
          mb: { xs: 3, md: 4 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'flex-start', md: 'flex-start' },
          justifyContent: { md: 'space-between' },
          ...sx,
        }}
        {...other}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Button
            component={RouterLink}
            href={backLink}
            onClick={clearState}
            startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
          >
            Back
          </Button>
          {allFilesLink.includes('ai-assistant') && (
            <>
              <ModelChangeDropdown
                setSlectedModelObject={setSlectedModelObject}
                data={{
                  toolName: 'AI Assistant',
                  freeLimitLeft: AiAssitantDailyFreeLimit - AiAssistantFreeLimitLeft,
                  dailyFreeLimit: AiAssitantDailyFreeLimit,
                  aiSwitchToPaid: aiSwitchToPaid,
                  setAiSwitchToPaid: setAiSwitchToPaid,
                }}
              />
              {selectedModelObject?.isFree ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                      Daily free limit
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#42ccb4', fontWeight: 600 }}>
                      {AiAssitantDailyFreeLimit - AiAssistantFreeLimitLeft}/
                      {AiAssitantDailyFreeLimit}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      height: 8,
                      backgroundColor: '#2d2d2d',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        width: `${((AiAssitantDailyFreeLimit - AiAssistantFreeLimitLeft) / AiAssitantDailyFreeLimit) * 100}%`,
                        backgroundColor: '#42ccb4',
                        height: '100%',
                        transition: 'width 0.3s ease-in-out',
                      }}
                    />
                  </Box>
                </Box>
              ) : (
                <Typography variant="body2" sx={{ color: '#f87171', fontWeight: 600 }}>
                  {aiAssistantPrice} Credits/Response
                </Typography>
              )}
            </>
          )}
        </Box>

        <Typography variant="h5" sx={{ alignContent: 'justify', marginLeft: '15px', fontSize: { xs: '16px', md: '20px' } }}>
          {heading}
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px', ml: '10px' }}>
          {publish === 'published' && (
            <Tooltip title="Go Live">
              <IconButton component={RouterLink} href={liveLink}>
                <Iconify icon="eva:external-link-fill" />
              </IconButton>
            </Tooltip>
          )}
          {humanizedContent ? (
            showHumanizedContent ? (
              <Box
                size="large"
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  cursor: 'pointer',
                  marginRight: '5px',
                }}
                onClick={() => {
                  setShowHumanizedContent((prev) => !prev);
                }}
              >
                <Iconify icon="eos-icons:ai" width={20} color="#549ac9" />{' '}
                <Typography
                  variant="body2"
                  sx={{
                    alignContent: 'center',
                    fontSize: '8px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  Show AI
                </Typography>
              </Box>
            ) : (
              <Box
                size="large"
                sx={{
                  color: '#42ccb4',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  cursor: 'pointer',
                  marginRight: '5px',
                }}
                onClick={() => {
                  setShowHumanizedContent((prev) => !prev);
                }}
              >
                <Iconify icon="material-symbols:auto-awesome" width={20} />
                <Typography
                  variant="body2"
                  sx={{
                    alignContent: 'center',
                    fontSize: '8px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  Humanize
                </Typography>
              </Box>
            )
          ) : null}

          {responseReceived || _id ? (
            <Box
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                cursor: 'pointer',
                marginRight: '5px',
              }}
              title="Create"
              onClick={() => {
                clearState(); // Clear state when clicking "Create New"
                handleCreateNew(); // Call handleCreateNew function if additional logic is needed
              }}
            >
              <Iconify
                icon="fluent:form-new-28-filled"
                color="#549ac9"
                width={20}
                title="Create New"
              />
              <Typography
                variant="body2"
                sx={{
                  alignContent: 'center',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                Create New
              </Typography>
            </Box>
          ) : null}

          {downloadBtnText || _id ? (
            <Box
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                cursor: 'pointer',
                marginRight: '5px',
              }}
              title="Download"
              onClick={handleClick}
            >
              <Iconify icon="line-md:download-loop" width={20} />
              <Typography
                variant="body2"
                sx={{
                  alignContent: 'center',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                {allFilesLink.includes('ai-assistant') ? downloadBtnText : 'Download'}
              </Typography>
            </Box>
          ) : null}

            {/* Copy Response Button */}
            {typeof responseText !== 'undefined' && (
              <Box
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  cursor: 'pointer',
                  marginRight: '5px',
                }}
                title="Copy Response"
                onClick={handleCopyResponse}
              >
                  <Iconify icon="eva:copy-fill" width={20} color="#549ac9" />
                <Typography
                  variant="body2"
                  sx={{
                    alignContent: 'center',
                    fontSize: '8px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                  }}
                >
                  Copy
                </Typography>
              </Box>
            )}

          {/* <Link to={`${allFilesLink}`}>
        

        <Link to={`${allFilesLink}`}>
        <Button variant="contained" color="primary">
        All Files
        </Button>
        </Link> */}
          {allFilesLink == '/all-files/ppt-generator' && (
            <Box
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2px',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
              title="View Drafts"
              component={Link}
              to={`${draftLink}`}
              onClick={handleButtonClick}
            >
              <Iconify icon="carbon:rule-draft" color="#ffab00" width={20} />
              <Typography
                variant="body2"
                sx={{
                  alignContent: 'center',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  color: isDark && '#fff' ,
                }}
              >
                Drafts
              </Typography>
            </Box>
          )}

          <Box
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              cursor: 'pointer',
            }}
            title="Files"
            onClick={handleButtonClick}
          >
            <Iconify icon="solar:folder-with-files-bold-duotone" color="#42ccb4" width={20} />
            <Typography
              variant="body2"
              sx={{
                alignContent: 'center',
                fontSize: '8px',
                fontWeight: 'bold',
                textAlign: 'center',
              }}
            >
              All Files
            </Typography>
          </Box>
        </Box>
      </Stack>

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'top-right' } }}
      >
        <MenuList>
          {publishOptions.map((option) => (
            <MenuItem
              key={option.value}
              selected={option.value === publish}
              onClick={() => {
                popover.onClose();
                onChangePublish(option.value);
              }}
            >
              {option.value === 'published' && <Iconify icon="eva:cloud-upload-fill" />}
              {option.value === 'draft' && <Iconify icon="solar:file-text-bold" />}
              {option.label}
            </MenuItem>
          ))}
        </MenuList>
      </CustomPopover>
    </>
  );
}
