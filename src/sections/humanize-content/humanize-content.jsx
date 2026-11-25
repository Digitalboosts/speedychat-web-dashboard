import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from '@emotion/react';
import { useForm } from 'react-hook-form';
import { useState, useCallback, useEffect } from 'react';

import { LoadingButton } from '@mui/lab';
import { Box, Stack, CardHeader, Typography, useMediaQuery, Button, Card } from '@mui/material';

import { paths } from 'src/routes/paths';

import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import {
  getAllPaidToolFiles,
  makeHumanizedContent,
  textToPdf,
} from 'src/redux/aiToolsReducer/action';

import { Form, Field } from 'src/components/hook-form';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay'
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { useNavigate, useParams } from 'react-router';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { t } from 'i18next';
import { saveAiContent } from 'src/redux/aiAssistantReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { set } from 'nprogress';
import axios from 'axios';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
import AuthModal from 'src/components/authModal/authModal';
import SideLabel from 'src/components/sideLabel/sideLabel';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';

export const HumanizeContent = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const { allMessage, token, activeSubscription } = useSelector((store) => store.AuthReducer);
  const [publish, setPublish] = useState('');
  const [content, setContent] = useState('');
  const [totalWord, setTotalWord] = useState(0);
  const [humanizeData, setHumanizeData] = useState('');
  // const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [finalContent, setFinalContent] = useState('');
  const [isEditorEnabled, setIsEditorEnabled] = useState(false);
  const [disable, setDisable] = useState(false);
  const [docsId, setDocsId] = useState('');
  const [responseReceived, setResponseReceived] = useState(false);
  const [edit, setEdit] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  // logger.log('newFolder:', newFolder);
  // logger.log('folderName:', folderName);



  const [id, setId] = useState('');

  // logger.log('responseReceived:', responseReceived);

  const _id = useParams().id;
  const confirm = useBoolean();
  const { isAuth } = useSelector((store) => store.AuthReducer);
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Humanize Content')
    .map((tool) => tool.price)[0];

  // logger.log('token', token);

  useEffect(() => {
    setTotalWord(content.trim().split(/\s+/).length);
  }, [content]);

  const handleInputChange = (e) => {
    setContent(e.target.value);
  };

  const handleTopup = () => {
    setShowInsufficientDialog(false);
    // You can add navigation or logic to redirect to top-up page if needed
  };
  const totalpageNumber = Math.ceil(totalWord / 100);

  const handleHumanizeContent = (e) => {
    logger.log("erc")
    e.preventDefault();

    // Step 1: Check authentication
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // Step 2: Validate content length
    if (content.trim().split(/\s+/).length >= 1000) {
      toast.warning('You have exceeded the word limit, Max word limit is 1000');
      return;
    }

    if (content.trim().split(/\s+/).length < 100) {
      toast.error('Please enter at least 100 words to proceed with humanization');
      return;
    }

    // Step 3: Calculate cost
    const cost = totalpageNumber * price;

    // Step 4: Check subscription and reward balance
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }

    // Step 5: Check if sufficient credits available
    if (cost <= amount) {
      setShowCreditDialog(true);
    } else {
      setShowInsufficientDialog(true);
    }
  };

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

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
    setIsGenerating(true);
    try {
      // logger.log('formData:', formData)
      setHumanizeData('');
      const response = await dispatch(makeHumanizedContent(payload, token));
      if (response.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
        setEdit(true);
      }
      setId(response?.data?.save_id);
      // logger.log('responsehumanize', response);
      setHumanizeData(response?.data?.humanized_answer);
      setDownloadBtnText('Download as PDF');
      setResponseReceived(true);
      // setFormData({});
      toast.success(response?.data?.msg);
    } catch (error) {
      // logger.error('Error during fetch ai assistant:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  });

  useEffect(() => {
    if (_id) {
      const fetchData = async () => {
        const response = await dispatch(
          getAllPaidToolFiles({
            toolName: 'humanized_content',
            docs_id: _id,
            token: token,
          })
        );
        setResponseReceived(true);
        // setText(response?.data?.data[0]?.text_response);
        setHumanizeData(response?.data?.data[0]?.text_response);
        setDownloadBtnText('Download as PDF');
        setIsEditorEnabled(true);
        setDisable(true);

        // logger.log("humanizeresponse", response)
      };
      fetchData();
    }
  }, [_id]);
  // logger.log("disable", disable);
  const handleEditorChange = useCallback((content) => {
    setFinalContent(`<!DOCTYPE html>
          <html>
          <head>
              <style>
                  body {font-family: 'Arial', sans-serif;}
                  h1 {text-align: center;}
              </style>
              ${content}
      </body>
        </html>         
    `);
    setDownloadBtnText('Save & Download');
  }, []);

  const handleSave = async (finalContent, id) => {
    const params = {
      docs_id: id,
      content: finalContent,
    };

    try {
      const response = await axios.put(`${API_KEY}update/ai/response/`, params, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.access}`,
        },
      });

      if (response.status >= 200 && response.status < 300) {
        dispatch(getAllAITools({ token: token.access }));
        navigation.goBack();
      } else {
        throw new Error('Failed to save data');
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        try {
          await refreshToken();
          await handleSave(); // Retry the handleSave function after token refresh
        } catch (refreshError) {
          // Handle refresh error
        }
      } else {
        // Handle other errors
        // logger.error('An error occurred:', error);
      }
    }
  };

  const downloadFile = async (url) => {
    // logger.log("downloadFile", url)
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'SpeedyChat.pdf'; // Name of the downloaded file
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      // logger.error('Error downloading the file:', error);
    }
  };

  const handleClick = async () => {
    // const dispatch = useDispatch();
    if (downloadBtnText === 'Save & Download') {
      const payload = {
        html_content: finalContent,
      };
      try {
        // const response = handleSave(finalContent,id)
        const res = await dispatch(textToPdf(payload, token));
        // window.open(res.data.res_blob_url);
        downloadFile(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
      } catch (err) {
        // logger.log(err);
      }
    } else if (downloadBtnText === 'Download as PDF') {
      // logger.log('hello');
      const payload = {
        html_content: humanizeData,
      };
      try {
        const res = await dispatch(textToPdf(payload, token));
        // window.open(res.data.res_blob_url);
        downloadFile(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
      } catch (err) {
        // logger.log(err);
      }
    }
  };

  const clearState = useCallback(() => {
    // setFormData(defaultValues); // Reset form data to default values
    setContent('');
    setHumanizeData('');
    setDownloadBtnText('');
    setFinalContent('');
    setDisable(false);
    setResponseReceived(false);
    setEdit(false);
    setShowCreditDialog(false);
    setShowInsufficientDialog(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  }, []);

  const handleCreateNew = () => {
    // logger.log("cliclked")
    clearState(); // Clear the form and reset the state
    navigate('/ai-tools/humanize-content'); // Navigate to the appropriate page
  };

  return (
    <Box
      sx={{
        pl: 4,
        pr: 4,
        // height: '80vh',
        flexGrow: 1,
        overflow: 'hidden',
        // border: '1px solid',
      }}
    >
      <ProductDetailsToolbar
        backLink={paths.dashboard.ai_tools.root}
        publish={publish}
        clearState={clearState}
        handleClick={handleClick}
        downloadBtnText={downloadBtnText}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink={'/all-files/humanize-content'}
        handleCreateNew={handleCreateNew} // Ensure this prop is passed
        responseReceived={responseReceived}
        setAuthModalVisible={setAuthModalVisible}
        heading="Humanize Content : Give AI Content A Human Touch."
        isResponseReceived={responseReceived}
        _id={id}
      />
      <Box
        display="flex"
        flexDirection={isSmallScreen ? 'column' : 'row'}
        justifyContent="space-between"
      // border={'1px solid red'}
      >
        <Box flex={1} sx={{ flexBasis: isSmallScreen ? '100%' : '40%' }} >

          <SideLabel price={price} unit="100 words" />

          <Form methods={methods}>
            <Stack sx={{ p: isSmallScreen ? 0 : 3, pl: 0, pt: 0, }}>
              <Card sx={{ p: 2, pt: 2, }}>
                {isGenerating && <LoadingOverlay message="Generating..." />}
                <Stack spacing={1.5}>
                  <Typography variant="subtitle2">
                    Paste your content here- {totalWord}/1000{' '}
                  </Typography>
                  <Field.Text
                    multiline
                    rows={12}
                    value={content}
                    onChange={(e) => {
                      handleInputChange(e);
                    }}
                    name="niche_of_blog"
                    placeholder="Write something awesome...."
                    disabled={disable}
                  />

                </Stack>
                {totalWord < 100 && totalWord > 1 && (
                  <Typography variant="body2" color="error">
                    Note : Minimum 100 words required to proceed
                  </Typography>
                )}
              </Card>
              <Box width={'100%'} margin={'auto'} mt={2}>
                <LoadingButton
                  type="button"
                  variant="contained"
                  size="large"
                  loading={isSubmitting}
                  fullWidth
                  disabled={totalWord < 100}
                  onClick={handleHumanizeContent}
                >
                  {isGenerating ? 'Generating...' : 'Create Content'}
                </LoadingButton>
              </Box>
            </Stack>

          </Form>
        </Box>
        <Box flex={1} sx={{ flexBasis: '60%' }}>
          <Form methods={methods} onSubmit={handleSubmit}>
            <Stack
              sx={
                !humanizeData
                  ? {
                    pointerEvents: 'none',
                    opacity: 0.6,
                  }
                  : null
              }
              spacing={1.5}
              // position={isSmallScreen ? '' : 'fixed'}
              // pr={isSmallScreen ? 0 : 3}
              pt={isSmallScreen ? 4 : 0}
            >
              <Field.Editor
                name="content"
                sx={{ height: `calc(100vh - 220px)` }}
                value={humanizeData}
                onChange={(content) => {
                  setEdit(false);
                  handleEditorChange(content);
                }}
              />
            </Stack>
          </Form>
        </Box>
      </Box>

      <CreditDeductionDialog
        open={showCreditDialog}
        onClose={() => setShowCreditDialog(false)}
        onConfirm={() => {
          setShowCreditDialog(false);
          onSubmit();
        }}
        price={price}
        description={`This content has ${totalWord} words. Proceeding will deduct ${Math.ceil(totalWord / 100) * price} credits (${price} credits per 100 words). Do you want to continue?`}
      />
      <InsufficientCreditsDialog
        open={showInsufficientDialog}
        onClose={() => setShowInsufficientDialog(false)}
        requiredCredits={totalpageNumber * price}
        currentCredits={amount}
        onTopUp={handleTopup}
      />

      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />

      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />

    </Box>
  );
};
