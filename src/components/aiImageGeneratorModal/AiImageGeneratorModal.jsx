import React, { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Input,
  Modal,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Form, Field } from 'src/components/hook-form';
import { useForm } from 'react-hook-form';
import { Iconify } from '../iconify';
import useGenerateContent from '../../hooks/useGenerateContent';
import { toast } from 'sonner';
import { Image } from 'src/components/image';
import aiImagePlaceholder from '../../assets/image/aiImageGeneratorPlaceholder.webp';
import { aiImageGenerator } from 'src/redux/aiToolsReducer/action';
import { useDispatch, useSelector } from 'react-redux';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import { LoadingButton } from '@mui/lab';
import { ConfirmDialog } from '../custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { logger } from 'src/utils/logger';

const AiImageGeneratorModal = ({ isAiImageGeneratorModalOpen, setIsAiImageGeneratorModalOpen }) => {
  const [content, setContent] = useState('');
  const [generatedContent, setGeneratedContent] = useState(null);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const dispatch = useDispatch();
  const { allMessage, token } = useSelector((store) => store.AuthReducer);
  const amount = useSelector((store) => store.AuthReducer.account);
  const price = allMessage
    .filter((tool) => tool.tool_name === 'image generator')
    .map((tool) => tool.price)[0];


  const handleClose = () => setIsAiImageGeneratorModalOpen(false);
  const newFolder = useBoolean();
  const confirm = useBoolean();

  const handleGenerateContent = async (e) => {
    e.preventDefault();

    if (price < amount) {
      if (confirm.onTrue()) {
        onSubmit(); // Call onSubmit when condition is met
      }
    } else {
      if (confirm.onTrue()) {
        handleTopup(); // Call handleTopup for topping up
      }
    }
  };

  const methods = useForm({
    mode: 'all',
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async () => {
    const payload = {
      img_prompt: content,
      enhance_prompt: true,
    };
    try {
      setGeneratedContent('');
      const response = await dispatch(aiImageGenerator(payload, token));
      if (response.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
      // logger.log('responseAiImage', response);
      setGeneratedContent(response?.data?.res);
      toast.success('Image generated successfully');
    } catch (error) {
      throw error;
    }
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast.success('Image URL copied to clipboard');
  };

  const handleTopup = () => {
    newFolder.onTrue();
  };

  return (
    <>
      <Modal
        open={isAiImageGeneratorModalOpen}
        onClose={handleClose}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box
          sx={{
            ...(!isSmallScreen && { position: 'absolute' }),
            top: '170px',
            right: '100px',
            height: '520px',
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
              AI Image Generator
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
              <Typography variant="body2" sx={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>
                Prompt
              </Typography>
              <Field.Text
                multiline
                rows={2}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                }}
                sx={{ width: '100%' }}
                name="prompt"
                placeholder="Enter your prompt here"
              />

              <LoadingButton
                type="submit"
                variant="contained"
                size="medium"
                loading={isSubmitting}
                fullWidth
                onClick={handleGenerateContent}
                sx={{ margin: '5px 0px' }}
              >
                Generate
              </LoadingButton>

              <Typography variant="body2" sx={{ margin: '10px 0', fontWeight: 'bold' }}>
                <Box sx={{ width: '100%' }}>Generate Results</Box>
              </Typography>

              {generatedContent ? (
                <Image
                  src={generatedContent}
                  alt="Generated Image"
                  sx={{ width: '100%', height: '200px', borderRadius: '5px' }}
                />
              ) : (
                <Image
                  src={aiImagePlaceholder}
                  alt="Generated Image"
                  sx={{ width: '100%', height: '200px', borderRadius: '10px' }}
                />
              )}

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '5px',
                  width: '100%',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    margin: '7px 0',
                    fontSize: '12px',
                    border: '1px solid #bababa',
                    borderRadius: '5px',
                    width: '100%',
                    padding: '5px',
                    height: '30px',
                    overflow: 'hidden',
                  }}
                >
                  {generatedContent}
                </Typography>
                <Iconify
                  icon="material-symbols:content-copy"
                  sx={{ cursor: 'pointer' }}
                  width={20}
                  onClick={handleCopy}
                />
              </Box>
            </Form>
          </Box>
        </Box>
      </Modal>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Confirmation"
        content={
          price <= amount
            ? `${price} credits per page will be deducted. Please confirm to proceed.`
            : `You have ${amount} but you need ${price}. Please TopUp your wallet.`
        }
        action={
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              confirm.onFalse(); // Close the dialog
              if (price <= amount) {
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

export default AiImageGeneratorModal;
