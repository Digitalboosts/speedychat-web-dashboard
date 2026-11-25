/* eslint-disable perfectionist/sort-imports */
import { useForm } from 'react-hook-form';
import React, { useState, useCallback, useEffect } from 'react';

import { DashboardContent } from 'src/layouts/dashboard';
/* eslint-disable-next-line perfectionist/sort-imports */
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Card,
  Stack,
  CardHeader,
  DialogContent,
  useMediaQuery,
  Button,
  CircularProgress,
} from '@mui/material';
// eslint-disable-next-line perfectionist/sort-imports
import { useTheme } from '@emotion/react';

import { Form, Field } from 'src/components/hook-form';
import { useDispatch, useSelector } from 'react-redux';

import {
  getUploadPreviewUrl,
  getAllPaidToolFiles,
  uploadScannedToNativeFile,
} from 'src/redux/aiToolsReducer/action';

import { Upload } from 'src/components/upload';

import PdfPreviewer from 'src/components/PdfPreviewer/PdfPreviewer';

/* eslint-disable-next-line import/order */
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { paths } from 'src/routes/paths';

import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { useNavigate, useParams } from 'react-router';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { useFileSizeCheck } from 'src/hooks/useFileSizeCheck';
import AuthModal from 'src/components/authModal/authModal';
import SideLabel from 'src/components/sideLabel/sideLabel';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay';
import { logger } from 'src/utils/logger';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { toast } from 'src/components/snackbar';

// match other modules: use node_modules worker path
pdfjsLib.GlobalWorkerOptions.workerSrc = '/node_modules/pdfjs-dist/build/pdf.worker.js';

export const ScanToNativePdf = () => {
  const theme = useTheme();
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [hasFile, setHasFile] = useState(false);
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [publish, setPublish] = useState('');
  const [output, setOutput] = useState('');
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [responseReceived, setResponseReceived] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const [id, setId] = useState('');
  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const _id = useParams().id;
  const { allMessage, token } = useSelector((store) => store.AuthReducer);
  const { isAuth, activeSubscription } = useSelector((store) => store.AuthReducer);
  const handleTopup = () => {
    setShowInsufficientDialog(false);
    // You can add navigation or logic to redirect to top-up page if needed
  };
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Scanned to Native PDF')
    .map((tool) => tool.price)[0];

  // logger.log("price", price, amount)

  const handleDocumentLoadSuccess = (numPages) => {
    setTotalPageNumber(numPages);
  };
  const acceptedFiles = { 'application/pdf': ['.pdf'] };

  const handleScannedToText = (e) => {
    e.preventDefault();

    // Step 1: Check authentication
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // Step 2: Check if file is uploaded
    if (file == null) {
      toast.error('Upload any file to proceed');
      return;
    }

    // Step 3: Calculate cost based on page count
    const cost = totalpageNumber * price;

    // Step 4: Check subscription and reward balance
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }

    // Step 5: Has subscription or sufficient reward balance - check if sufficient credits
    if (cost <= amount) {
      // Sufficient credits - show credit confirmation dialog
      setShowCreditDialog(true);
      return;
    }

    // Step 6: Has subscription but insufficient credits - show topup dialog
    setShowInsufficientDialog(true);
  };

  const methods = useForm({
    mode: 'all',
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async () => {
    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append('files', file[0]);
      const payload = {
        // eslint-disable-next-line object-shorthand
        formData: formData,
      };
      // logger.log('acceptedFiles', file[0]);
      const uploadResponse = await dispatch(uploadScannedToNativeFile(payload, token));
      // logger.log('ScannedToImage:', uploadResponse);
      const response = await dispatch(
        getAllPaidToolFiles({
          toolName: 'scan_to_native',
          docs_id: uploadResponse?.data?.save_id,
          token: token,
        })
      );
      if (uploadResponse.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
      setId(uploadResponse?.data?.save_id);
      // setText(response?.data?.data[0]?.text_response);
      setOutput(response?.data?.data[0]?.res_blob_url);
      setDownloadBtnText('Download as PDF');
      setResponseReceived(true);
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
          getAllPaidToolFiles({ toolName: 'scan_to_native', docs_id: _id, token: token })
        );
        setOutput(response?.data?.data[0]?.res_blob_url);
        setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
        setDownloadBtnText('Download as PDF');
        setResponseReceived(true);
      };
      fetchData();
    }
  }, [_id]);

  const handleDrop = async (selectedFile) => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    if (selectedFile) {
      // Check file size before proceeding
      const fileItem = selectedFile[0];

      // first, basic size check (50 MB)
      const MAX_BYTES = 50 * 1024 * 1024;
      if (fileItem.size > MAX_BYTES) {
        toast.error('File must be less than 50MB.');
        return;
      }

      // allow hook to run (if it shows its own toasts)
      const isValidSize = await useFileSizeCheck(fileItem);
      if (!isValidSize) {
        return; // Exit if file size exceeds limit per hook
      }

      setFileUploading(true); // Show loader before upload starts

      try {
        // Client-side validation for PDFs
        const isPdf = fileItem.type === 'application/pdf' || fileItem.name?.toLowerCase().endsWith('.pdf');
        setFile(selectedFile);

        if (isPdf) {
          // Read file and validate using pdfjs
          const arrayBuffer = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsArrayBuffer(fileItem);
          });

          try {
            const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
            const timeout = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('PDF loading timeout')), 15000)
            );
            const pdf = await Promise.race([loadingTask.promise, timeout]);
            const numPages = pdf?.numPages || (pdf?._pdfInfo && pdf._pdfInfo.numPages) || 0;
            setTotalPageNumber(numPages);

            if (numPages > 50) {
              toast.error('PDF must be 50 pages or less.');
              setFile(null);
              setFileUploading(false);
              setHasFile(false);
              return;
            }
          } catch (err) {
            const name = err && err.name ? err.name : '';
            if (name === 'PasswordException') {
              toast.error('This PDF is password-protected. Please upload an unlocked PDF.');
            } else {
              toast.error('Uploaded PDF appears to be corrupted or unreadable. Please try another file.');
            }
            setFile(null);
            setFileUploading(false);
            setHasFile(false);
            return;
          }
        }

        // proceed to upload to get preview url
        const formData = new FormData();
        formData.append('files', fileItem);
        const payload = { formData };
        const uploadResponse = await dispatch(getUploadPreviewUrl(payload, token));
        setHasFile(true);
        setPdfUrl(uploadResponse.data.res_blob_url);
      } catch (err) {
        // logger.log('Error uploading file:', err);
        toast.error('Failed to upload file. Please try again.');
      } finally {
        setFileUploading(false); // Hide loader after upload finishes
      }
    } else {
      toast.error('No file selected');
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
    // window.open(output);
    downloadFile(output);
  };

  const clearState = useCallback(() => {
    setFile(null);
    setPdfUrl('');
    setOutput('');
    setResponseReceived(false);
    setHasFile(false);
    setDownloadBtnText('');
    setShowCreditDialog(false);
    setShowInsufficientDialog(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  }, []);

  const handleCreateNew = () => {
    clearState();
    navigate('/ai-tools/scanned-to-native-pdf');
  };

  return (
    <DashboardContent>
      <ProductDetailsToolbar
        backLink={!file ? paths.dashboard.ai_tools.root : null}
        publish={publish}
        handleClick={handleClick}
        clearState={clearState}
        downloadBtnText={downloadBtnText}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink={'/all-files/scanned-to-native-pdf'}
        handleCreateNew={handleCreateNew}
        responseReceived={responseReceived}
        setAuthModalVisible={setAuthModalVisible}
        heading="Scanned To Native PDF: Convert To Editable Formats."
        isResponseReceived={responseReceived}
        _id={id}
      // downloadBtnText={downloadBtnText}
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          width: '100%',
          gap: '10px',
        }}
      >
        <Box
          flex={1}
          sx={{ flexBasis: isSmallScreen ? '100%' : '50%' }}
          width={{ xs: '100%', md: '50%' }}
        >
          <SideLabel price={price} unit="page" />
          <Stack sx={{ p: isSmallScreen ? 0 : 3, pl: 0, pt: 0 }}>
            <Card sx={{ pt: 3, pb: 3 }}>
              <Stack spacing={1.5}>
                {hasFile ? (
                  <Box sx={{ position: 'relative' }}>
                    {isGenerating && <LoadingOverlay message="Generating..." />}
                    <PdfPreviewer
                      pdfUrl={pdfUrl}
                      onDocumentLoadSuccess={handleDocumentLoadSuccess}
                    />
                  </Box>
                ) : (
                  <>
                    {(fileUploading || isGenerating) && (
                      <LoadingOverlay
                        message={fileUploading ? 'File Uploading...' : 'Generating...'}
                      />
                    )}
                    <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                      <Upload onDrop={handleDrop} accept={acceptedFiles} />
                    </DialogContent>
                  </>
                )}
                <Box width="90%" margin="auto" mt={5}>
                  <LoadingButton
                    type="submit"
                    variant="contained"
                    size="large"
                    loading={isSubmitting}
                    fullWidth
                    onClick={handleScannedToText}
                    disabled={!hasFile}
                  >
                    Create Content
                  </LoadingButton>
                </Box>
              </Stack>
            </Card>
          </Stack>
        </Box>
        <Box
          flex={1}
          sx={{ flexBasis: isSmallScreen ? '100%' : '50%' }}
          width={{ xs: '100%', md: '50%' }}
        >
          <Form methods={methods}>
            <Stack spacing={1.5} position={isSmallScreen ? '' : 'fixed'} pr={isSmallScreen ? 0 : 5}>
              {output ? (
                <PdfPreviewer pdfUrl={output} />
              ) : (
                <Field.Editor name="content" sx={{ height: `calc(100vh - 250px)` }} value="" />
              )}
            </Stack>
          </Form>
        </Box>
      </Box>

      <CreditDeductionDialog
        open={showCreditDialog}
        onClose={() => setShowCreditDialog(false)}
        credits={totalpageNumber * price}
        wordCount={totalpageNumber}
        description={`This PDF has ${totalpageNumber} ${totalpageNumber > 1 ? "pages" : "page"}. Proceeding will deduct ${totalpageNumber * price} credits (${price} credits/page). Do you want to continue?`}
        price={price}
        unitLabel="page"
        onConfirm={() => {
          setShowCreditDialog(false);
          onSubmit();
        }}
      />
      <InsufficientCreditsDialog
        open={showInsufficientDialog}
        onClose={() => setShowInsufficientDialog(false)}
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
