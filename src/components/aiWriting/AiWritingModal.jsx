import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Input, Modal, Typography, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Form, Field } from 'src/components/hook-form';
import { useForm } from 'react-hook-form';
import { Iconify } from '../iconify';
import useGenerateContent from '../../hooks/useGenerateContent';
import { toast } from 'sonner';
import { useSelector } from 'react-redux';
import { logger } from 'src/utils/logger';

const AiWritingModal = ({ isAiWritingModalOpen, setIsAiWritingModalOpen }) => {
  const { allMessage } = useSelector((store) => store.AuthReducer);

  const [content, setContent] = React.useState('');
  const [output, setOutput] = React.useState({});
  const { generatedContent, generateContent, loading } = useGenerateContent(); // Use the hook
  const [dailyMessagesLeft, setDailyMessagesLeft] = useState();
  // logger.log('dailyMessagesLeft:', dailyMessagesLeft);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleClose = () => setIsAiWritingModalOpen(false);

  const handleGenerateContent = async () => {
    setDailyMessagesLeft(dailyMessagesLeft - 1);
    await generateContent(content);
  };

  const DAILY_FREE_MESSAGES = allMessage
    .filter((tool) => tool.tool_name === 'DAILY_FREE_MESSAGES')
    .map((tool) => tool.price)[0];
  const chatFreeLimit = allMessage.some(
    (tool) => tool.tool_name === 'DAILY_FREE_MESSAGES' && tool.status === 'active'
  );
  useEffect(() => {
    const loadState = () => {
      try {
        const savedDailyMessagesLeft = localStorage.getItem('dailyMessagesLeft');
        const savedLastResetDate = localStorage.getItem('lastResetDate');
        const now = new Date();
        const today = now.toDateString();

        if (savedLastResetDate === today) {
          if (savedDailyMessagesLeft !== null) {
            setDailyMessagesLeft(parseInt(savedDailyMessagesLeft));
          } else {
            setDailyMessagesLeft(DAILY_FREE_MESSAGES);
            localStorage.setItem('dailyMessagesLeft', DAILY_FREE_MESSAGES);
          }
        } else {
          // If it's a new day, reset the limit and update the reset date
          setDailyMessagesLeft(DAILY_FREE_MESSAGES);
          localStorage.setItem('lastResetDate', today);
        }
      } catch (error) {
        // logger.error('Failed to load state', error);
      }
    };

    loadState();
  }, [DAILY_FREE_MESSAGES, allMessage]);

  useEffect(() => {
    const saveState = async () => {
      try {
        localStorage.setItem('dailyMessagesLeft', dailyMessagesLeft.toString());
      } catch (error) { }
    };

    saveState();
  }, [dailyMessagesLeft, allMessage]);

  const methods = useForm({
    mode: 'all',
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async () => {
    try {
      // logger.log('Generating content...');
    } catch (error) {
      // logger.error(error);
    }
  });

  const handleCopy = () => {
    if (loading) {
      toast.warning('Please wait while generating the response!');
    } else {
      navigator.clipboard.writeText(generatedContent);
      toast.success('Copied to clipboard');
    }
  }

  return (
    <>
      <Modal
        open={isAiWritingModalOpen}
        onClose={handleClose}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box
          sx={{
            ...(!isSmallScreen && { position: 'absolute' }),
            top: '170px',
            right: '100px',
            height: '500px',
            width: '400px',
            backgroundColor: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'auto',
            borderRadius: '15px',
            padding: '10px',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              padding: '0px 10px 10px 10px',
            }}
          >
            {/* Heading */}
            <Typography
              variant="body2"
              sx={{ fontSize: '16px', fontWeight: 'bold', alignSelf: 'center',display:"flex",gap:"15px" }}
            >
              AI Writing
              <Typography variant="body1" sx={{ color: '#42ccb4' }}>
                {dailyMessagesLeft}/30
              </Typography>
            </Typography>

            {/* Exit Button */}
            <IconButton
              onClick={handleClose}
              sx={{
                color: 'black',
              }}
            >
              <CloseIcon sx={{ height: '20px', width: '20px' }} />
            </IconButton>
          </Box>

          <Box height="500px" width="100%" padding="0px 10px">
            <Form methods={methods} onSubmit={handleGenerateContent}>
              <Typography variant="body2" sx={{ margin: '0 0 15px 0', fontWeight: 'bold' }}>
                Prompt
              </Typography>
              <Field.Text
                multiline
                rows={3}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                }}
                sx={{ width: '100%' }}
                name="prompt"
                placeholder="Enter your prompt here"
              />
              <Button
                variant="contained"
                color="primary"
                size="medium"
                loading={isSubmitting}
                fullWidth
                sx={{ width: '100%', marginTop: '10px' }}
                onClick={handleGenerateContent}
              >
                Generate
              </Button>
              <Typography variant="body2" sx={{ margin: '15px 0', fontWeight: 'bold' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span>Generate Results</span>
                  <Iconify icon="material-symbols:content-copy" sx={{ cursor: "pointer" }} width={20} onClick={handleCopy} />
                </Box>
              </Typography>
              <Field.Text
                multiline
                rows={7}
                value={generatedContent}
                // onChange={(e) => {
                //   setGeneratedContent(e.target.value);
                // }}
                sx={{ width: '100%' }}
                name="prompt"
                placeholder="Enter your prompt here"
              />
            </Form>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default AiWritingModal;
