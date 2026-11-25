import { useDispatch, useSelector } from 'react-redux';
import { useState, useCallback, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod'; // Make sure to import this
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { DashboardContent } from 'src/layouts/dashboard';
import {
  getAllPaidToolFiles,
  performUndetectableSeoAction,
  textToPdf,
} from 'src/redux/aiToolsReducer/action';
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { paths } from 'src/routes/paths';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { Box, Stack, CardHeader, Typography, useMediaQuery, Button, Card } from '@mui/material';
import { useTheme } from '@emotion/react';
import { Form, Field } from 'src/components/hook-form';
import { SelectField } from 'src/components/select-field/SelectField';
import { LoadingButton } from '@mui/lab';
import { useLocation, useNavigate, useParams } from 'react-router';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { toast } from 'sonner';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { useBoolean } from 'src/hooks/use-boolean';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import AuthModal from 'src/components/authModal/authModal';
import SideLabel from 'src/components/sideLabel/sideLabel';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay';
import { logger } from 'src/utils/logger';

const NewJobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  keywords: z.string().min(1, 'Keywords are required'),
  language: z.string().optional(),
  tone: z.string().optional(),
});

const defaultValues = {
  title: '',
  keywords: '',
  language: '',
  tone: '',
};

export const AssuredSeo = () => {
  // Dialog state for credit deduction and insufficient credits
  const [creditDialogOpen, setCreditDialogOpen] = useState(false);
  const [insufficientDialogOpen, setInsufficientDialogOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const dispatch = useDispatch();
  const theme = useTheme();
  const { allMessage, token } = useSelector((store) => store.AuthReducer);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [publish, setPublish] = useState('');
  const [formData, setFormData] = useState(defaultValues);
  const [humanizeData, setHumanizeData] = useState('');
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [finalContent, setFinalContent] = useState('');
  const [display, setDisplay] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [responseReceived, setResponseReceived] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const _id = useParams().id;
  const confirm = useBoolean();
  const navigate = useNavigate();
  const location = useLocation();
  const [edit, setEdit] = useState(true);
  const [id, setId] = useState('');
  // Removed newFolder, folderName, isSubscriptionModalOpen (no longer needed)
  const [isGenerating, setIsGenerating] = useState(false);

  // Removed handleChangeFolderName (no longer needed)

  const { isAuth, activeSubscription } = useSelector((store) => store.AuthReducer);

  const amount = useSelector((store) => store.AuthReducer.account);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Assured SEO')
    .map((tool) => tool.price)[0];
  console.log('token:', token);
  // Removed handleTopup (no longer needed)

  const handleScannedToText = (e) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    
    // Check if user has active subscription
    if (!activeSubscription || !activeSubscription.is_active) {
      setIsSubscriptionModalOpen(true);
      return;
    }
    
    // Check if user has sufficient credits
    if (price > amount) {
      setInsufficientDialogOpen(true);
      return;
    }
    
    setCreditDialogOpen(true);
  };

  // Called when user confirms deduction in CreditDeductionDialog
  const handleCreditConfirm = () => {
    setCreditDialogOpen(false);
    onSubmit();
  };

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  const methods = useForm({
    // mode: 'all',
    // resolver: zodResolver(NewJobSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onInputChange = (fieldName, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  };
  useEffect(() => {
    if ((formData.title !== '') & (formData.keywords !== '')) {
      setDisplay(true);
    } else if (formData.title === '' || formData.keywords === '') {
      setDisplay(false);
    }
  }, [formData]);

  const handleFieldChange = (fieldName, value) => {
    onInputChange(fieldName, value);
  };

  const onSubmit = handleSubmit(async () => {
    setIsGenerating(true);
    try {
      setHumanizeData('');
      setIsLoading(true);
      const response = await dispatch(performUndetectableSeoAction(formData, token));
      if (response.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
        setEdit(true);
      }
      setId(response?.data?.save_id);
      setHumanizeData(response?.data?.res_data);
      setDownloadBtnText('Download as PDF');
      toast.success(response?.data?.msg);
      setResponseReceived(true);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      throw error;
    } finally {
      // CHANGED: Reset isGenerating in finally block
      setIsGenerating(false);
    }
  });

  useEffect(() => {
    if (_id) {
      const fetchData = async () => {
        const response = await dispatch(
          getAllPaidToolFiles({ toolName: 'assured_seo', docs_id: _id, token: token })
        );
        setHumanizeData(response?.data?.data[0]?.text_response);
        setDownloadBtnText('Download as PDF');
        setResponseReceived(true);
        setDisable(true);
      };
      fetchData();
    }
  }, [_id, dispatch]);

  const handleEditorChange = useCallback((content) => {
    setFinalContent(`<!DOCTYPE html>
      <html>
      <head>
          <style>
              body {font-family: 'Arial', sans-serif;}
              h1 {text-align: center;}
          </style>
      </head>
      <body>
          ${content}
      </body>
    </html>`);
    setDownloadBtnText('Save & Download');
  }, []);

  const downloadFile = async (url) => {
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
    if (downloadBtnText === 'Save & Download') {
      const payload = {
        html_content: finalContent,
      };
      try {
        if (finalContent) {
          const res = await dispatch(textToPdf(payload, token));
          // window.open(res.data.res_blob_url);
          downloadFile(res.data.res_blob_url);
          // toast.success('File Downloaded Successfully');
        } else {
          toast.error('Please enter the content to download');
        }
      } catch (err) { }
    } else if (downloadBtnText === 'Download as PDF') {
      const payload = {
        html_content: humanizeData,
      };
      try {
        const res = await dispatch(textToPdf(payload, token));
        downloadFile(res.data.res_blob_url);
        // window.open(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
      } catch (err) { }
    }
  };

  const clearState = useCallback(() => {
    setFormData(defaultValues); // Reset form data to default values
    setHumanizeData('');
    setDownloadBtnText('');
    setFinalContent('');
    setDisplay(false);
    setIsLoading(false);
    setDisable(false);
    setResponseReceived(false);
    setEdit(false);
    setCreditDialogOpen(false);
    setInsufficientDialogOpen(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
    // Removed folderName, newFolder, isSubscriptionModalOpen cleanup (no longer needed)
  }, []);

  const handleCreateNew = () => {
    clearState();
    navigate('/ai-tools/assured-seo');
  };

  return (
    <DashboardContent>
      <ProductDetailsToolbar
        backLink={paths.dashboard.ai_tools.root}
        publish={publish}
        clearState={clearState}
        handleClick={handleClick}
        downloadBtnText={downloadBtnText}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink={'/all-files/assured-seo'}
        handleCreateNew={handleCreateNew} // Ensure this prop is passed
        responseReceived={responseReceived}
        setAuthModalVisible={setAuthModalVisible}
        heading="Assured Seo: Guaranteed Ranking With SEO-Optimized Content."
        isResponseReceived={responseReceived}
        _id={id}
      />
      <Box
        display="flex"
        flexDirection={isSmallScreen ? 'column' : 'row'}
        justifyContent="space-between"
      >
        <Box flex={1} sx={{ flexBasis: isSmallScreen ? '100%' : '40%' }}>
          <SideLabel price={price} unit="response" />

          <Form methods={methods} onSubmit={handleScannedToText}>
            <Stack sx={{ p: isSmallScreen ? 0 : 3, pl: 0, pt: 0 }}>
              <Card sx={{ p: 3, pt: 3 }}>
                {isGenerating && <LoadingOverlay message="Generating..." />}
                <Stack spacing={1.5}>
                  <Typography variant="subtitle2">Enter the title of your content</Typography>
                  <Field.Text
                    value={formData.title}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                    name="title"
                    disabled={disable}
                    placeholder="e.g. Advantages of using an AI Presentation Maker For Professional Settings"
                  />
                  <Typography variant="subtitle2">
                    Enter the keyword you want to add in the content
                  </Typography>
                  <Field.Text
                    multiline
                    rows={4}
                    value={formData.keywords}
                    onChange={(e) => handleFieldChange('keywords', e.target.value)}
                    name="keywords"
                    disabled={disable}
                    placeholder="e.g : best ai presentation maker"
                  />
                  <SelectField
                    setFormData={setFormData}
                    formData={formData}
                    showLanguage
                    showTone
                    disabled={disable}
                  />
                </Stack>
              </Card>
            </Stack>
            <Box
              width={isSmallScreen ? '100%' : '95%'}
              margin={isSmallScreen ? 'auto' : '0'}
              mt={isSmallScreen ? 3 : 1}
            >
              <LoadingButton
                type="submit"
                variant="contained"
                size="large"
                loading={isLoading}
                disabled={!display} // Add this line
                fullWidth
              >
                Create Content
              </LoadingButton>
            </Box>
          </Form>
        </Box>
        <Box flex={1} sx={{ flexBasis: '60%' }}>
          <Form methods={methods}>
            <Stack
              sx={
                !humanizeData
                  ? {
                    pointerEvents: 'none',
                    opacity: 0.6,
                  }
                  : null
              }
              click={disable}
              spacing={1.5}
              position={isSmallScreen ? '' : 'fixed'}
              pr={isSmallScreen ? 0 : 5}
              pt={isSmallScreen ? 4 : 0}
            >
              <Field.Editor
                name="content"
                sx={{ height: `calc(100vh - 250px)` }}
                value={humanizeData}
                onChange={(content) => {
                  setEdit(false);
                  handleEditorChange(content);
                }}
                // disabled={true}
                disabled={false}
                editable={true}
              />
            </Stack>
          </Form>
        </Box>
      </Box>
      <InsufficientCreditsDialog
        open={insufficientDialogOpen}
        onClose={() => setInsufficientDialogOpen(false)}
      />
      <CreditDeductionDialog
        open={creditDialogOpen}
        onClose={() => setCreditDialogOpen(false)}
        onConfirm={handleCreditConfirm}
        price={price}
        confirmText="Confirm"
        description={`The amount to be deducted is ${price} credits. Do you want to proceed?`}
        caption="This action will deduct credits for generating your SEO content."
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
    </DashboardContent>
  );
};
