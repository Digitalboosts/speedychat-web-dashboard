import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Input, Modal, Typography, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Form, Field } from 'src/components/hook-form';
import { useForm } from 'react-hook-form';
import { Iconify } from '../iconify';
import { makeHumanizedContent } from 'src/redux/aiToolsReducer/action';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import { ConfirmDialog } from '../custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { LoadingButton } from '@mui/lab';
import { logger } from 'src/utils/logger';

const HumanizeModal = ({ isHumanizeModalOpen, setIsHumanizeModalOpen }) => {
  const [content, setContent] = React.useState('');
  const [generatedContent, setGeneratedContent] = React.useState('');
  const [totalWord, setTotalWord] = useState(0);


    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const newFolder = useBoolean();
  const confirm = useBoolean();

  const dispatch = useDispatch();
  const {allMessage, token } = useSelector((store) => store.AuthReducer);
  const amount = useSelector((store) => store.AuthReducer.account);
  const price = allMessage
  .filter((tool) => tool.tool_name === 'Humanize Content')
  .map((tool) => tool.price)[0];

  useEffect(() => {
    setTotalWord(content.trim().split(/\s+/).length);
  }, [content]);

  // logger.log('tokenHu:', token);

  const handleClose = () => setIsHumanizeModalOpen(false);
  const totalpageNumber = Math.ceil(totalWord / 100);

  const methods = useForm({
    mode: 'all',
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async () => {
    const payload = {
      content: content,
      tools_type: 'humanized_content',
      chat_id: '',
      total_word: content.trim().split(/\s+/).length,
    };

    try {
      setGeneratedContent('');
      const response = await dispatch(makeHumanizedContent(payload, token));
      if (response.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
      // logger.log('responsehumanize', response);
      setGeneratedContent(response?.data?.humanized_answer);
      toast.success(response?.data?.msg);
    } catch (error) {
      throw error;
    }
  });

  const handleTopup = () => {
    newFolder.onTrue();
  };

  const handleGenerate = (e) => {
    e.preventDefault();

    // Check word limit
    if (content.trim().split(/\s+/).length >= 10000) {
      toast.warning('You have exceeded the word limit, Max word limit is 10000');
      return;
    }

    // Check if a file is uploaded
    if (totalpageNumber != null) {
      // Compare total page number with the amount
      if (Number(totalpageNumber) < amount) {
        if (confirm.onTrue()) {
          onSubmit(); // Call onSubmit when condition is met
        }
      } else {
        if (confirm.onTrue()) {
          handleTopup(); // Call handleTopup for topping up
        }
      }
    } else {
      window.alert('Upload any file to proceed');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast.success('Copied to clipboard');
  }

  return (
    <>
      <Modal
        open={isHumanizeModalOpen}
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
              sx={{ fontSize: '16px', fontWeight: 'bold', alignSelf: 'center' }}
            >
              Humanize Content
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
            <Form methods={methods} onSubmit={handleSubmit}>
              <Typography variant="body2" sx={{ margin: '0 0 15px 0', fontWeight: 'bold' }}>
                Enter your text- {totalWord}/10000{' '}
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
              {totalWord < 3 && totalWord > 1 && (
                <Typography variant="body2" color="error">
                  Note : Minimum 3 words required to proceed
                </Typography>
              )}
              <LoadingButton
                type="submit"
                variant="contained"
                size="medium"
                loading={isSubmitting}
                fullWidth
                disabled={totalWord < 3}
                onClick={handleGenerate}
                sx={{margin:'15px 0px'}}
              >
                Generate
              </LoadingButton>
              <Typography variant="body2" sx={{ margin: '15px 0', fontWeight: 'bold' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span>Generate Results</span>
                  <Iconify sx={{cursor:'pointer'}} onClick={handleCopy}  icon="material-symbols:content-copy" width={20} />
                </Box>
              </Typography>
              <Field.Text
                multiline
                rows={6}
                value={generatedContent}
                onChange={(e) => {
                  setGeneratedContent(e.target.value);
                }}
                sx={{ width: '100%' }}
                name="prompt"
                placeholder="Humanized content will be displayed here"
              />
            </Form>
          </Box>
        </Box>
      </Modal>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Confirmation"
        content={
          totalpageNumber * price <= amount
            ? // ? `${price} credit per 100 words will be deducted. Please confirm to proceed.`
              `Your document comprises ${
                totalWord
              } words. Deductions are calculated at ${price} credits per 100 words. Confirm to proceed with deductions as necessary`
            : `You have ${amount} but you need ${totalpageNumber * price}. Please TopUp your wallet.`
        }
        action={
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              confirm.onFalse(); // Close the dialog
              if (totalpageNumber * price <= amount) {
                onSubmit(); // Proceed with the action
              } else {
                handleTopup(); // Redirect to top up the wallet
              }
            }}
          >
            Confirm
          </Button>
        }
      />
    </>
  );
};

export default HumanizeModal;
