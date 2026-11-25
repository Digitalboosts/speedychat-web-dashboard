import React, { useState, useCallback, useEffect } from 'react';
import { LoadingButton } from '@mui/lab';
import { DashboardContent } from 'src/layouts/dashboard';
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
import { Form, Field } from 'src/components/hook-form';
import { useTheme } from '@emotion/react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUploadPreviewUrl,
  uploadImageToTextFile,
  getAllPaidToolFiles,
  textToPdf,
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
import { set } from 'nprogress';
import { useFileSizeCheck } from 'src/hooks/useFileSizeCheck';
import AuthModal from 'src/components/authModal/authModal';
import SideLabel from 'src/components/sideLabel/sideLabel';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
// import { toolbarPlugin } from '@react-pdf-viewer/toolbar';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay'
import { logger } from 'src/utils/logger';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { toast } from 'src/components/snackbar';

// use same worker path pattern as other modules
pdfjsLib.GlobalWorkerOptions.workerSrc = '/node_modules/pdfjs-dist/build/pdf.worker.js';

export const ImageToText = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [hasFile, setHasFile] = useState(false);
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [publish, setPublish] = useState('');
  const [text, setText] = useState('');
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [finalContent, setFinalContent] = useState('');
  const [responseReceived, setResponseReceived] = useState(false);
  const [disable, setDisable] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [id, setId] = useState('');
  const dispatch = useDispatch();
  const { allMessage, token, activeSubscription } = useSelector((store) => store.AuthReducer);
  const { isAuth } = useSelector((store) => store.AuthReducer);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);



  // logger.log('id:', id);
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Image to Text')
    .map((tool) => tool.price)[0];

  // logger.log("price", price, amount)

  const _id = useParams().id;
  const confirm = useBoolean();

  const handleTopup = () => {
    setShowInsufficientDialog(false);
    // You can add navigation or logic to redirect to top-up page if needed
  };
  const handleDocumentLoadSuccess = (numPages) => {
    setTotalPageNumber(numPages);
  };
  const acceptedFiles = {
    'image/*': ['.jpg', '.jpeg', '.png'],
    'application/pdf': ['.pdf'],
  };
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

    // Step 3: Calculate cost based on file type
    let cost = 0;
    if (file && file[0]) {
      if (file[0].type === 'application/pdf' || file[0].name?.toLowerCase().endsWith('.pdf')) {
        // For PDFs, cost is based on page count
        cost = totalpageNumber * price;
      } else if (file[0].type && file[0].type.startsWith('image/')) {
        // For images, cost is flat price per image
        cost = price;
      }
    }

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
    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append('files', file[0]);
      const payload = {
        // eslint-disable-next-line object-shorthand
        formData: formData,
      };
      // logger.log('acceptedFiles', file[0]);
      const uploadResponse = await dispatch(uploadImageToTextFile(payload, token));
      // logger.log('ScannedToImage:', uploadResponse);
      const response = await dispatch(
        getAllPaidToolFiles({
          toolName: 'scanned_to_text',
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
      // logger.log('response:', response);
      setText(response?.data?.data[0]?.text_response);
      setDownloadBtnText('Download as PDF');
      setResponseReceived(true);
      // setHasFile(false);
      setDisable(false);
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
            toolName: 'scanned_to_text',
            docs_id: _id,
            token: token,
          })
        );
        setText(response?.data?.data[0]?.text_response);
        setHasFile(true);
        setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
        // logger.log("response:", response)
        setDownloadBtnText('Download as PDF');
        setResponseReceived(true);
        // setDisable(true);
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
      const isValidSize = await useFileSizeCheck(selectedFile[0]);

      if (!isValidSize) {
        return; // Exit if file size exceeds the limit
      }
      setFileUploading(true); // Show loader before upload starts

      try {
        const fileItem = selectedFile[0];

        // Client-side validation for PDFs: detect corrupted or password-protected files before uploading
        const isPdf =
          fileItem.type === 'application/pdf' ||
          fileItem.name?.toLowerCase().endsWith('.pdf');

        // keep local file state
        setFile(selectedFile);

        if (isPdf) {
          // Read file as ArrayBuffer
          const arrayBuffer = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsArrayBuffer(fileItem);
          });

          // Try loading with pdfjs to detect corruption/password
          try {
            const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
            // guard with timeout
            const timeout = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('PDF loading timeout')), 15000)
            );
            const pdf = await Promise.race([loadingTask.promise, timeout]);
            const numPages = pdf?.numPages || (pdf?._pdfInfo && pdf._pdfInfo.numPages) || 0;
            setTotalPageNumber(numPages);

            // Enforce maximum page limit
            if (numPages > 50) {
              toast.error('PDF must be 50 pages or less.');
              // reset states
              setFile(null);
              setFileUploading(false);
              setDisable(false);
              return;
            }

            // PDF validated locally, proceed to request preview from server
          } catch (err) {
            // Handle known pdfjs exceptions
            const name = err && err.name ? err.name : '';
            if (name === 'PasswordException') {
              toast.error('This PDF is password-protected. Please upload an unlocked PDF.');
            } else {
              toast.error('Uploaded PDF appears to be corrupted or unreadable. Please try another file.');
            }
            // reset states
            setFile(null);
            setFileUploading(false);
            setDisable(false);
            return;
          }
        }

        // If validation passed (or file is image), upload to server to get preview URL
        const formData = new FormData();
        formData.append('files', fileItem);
        const payload = {
          // eslint-disable-next-line object-shorthand
          formData: formData,
        };
        setDisable(true);
        // logger.log('acceptedFiles', acceptedFiles[0]);
        const uploadResponse = await dispatch(getUploadPreviewUrl(payload, token));
        setHasFile(true);
        setPdfUrl(uploadResponse?.data?.res_blob_url);
        toast.success('File uploaded successfully');
        // logger.log('uploadResponse:', uploadResponse);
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

  const handleEditorChange = useCallback((content) => {
    // logger.log('Edited:', content);
    setFinalContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          padding: 30px;
        }
        h1 {
          text-align: center;
        }
      </style>
    </head>
    <body>
      ${content}
    </body>
    </html>
  `);
    setDownloadBtnText('Save & Download');
  }, []);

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
        const res = await dispatch(textToPdf(payload, token));
        // window.open(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
        downloadFile(res.data.res_blob_url);
      } catch (err) {
        // logger.log(err);
      }
    } else if (downloadBtnText === 'Download as PDF') {
      // logger.log("text:",text)
      const payload = {
        html_content: `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          padding: 30px;
        }
        h1 {
          text-align: center;
        }
      </style>
    </head>
    <body>
      ${text}
    </body>
    </html>
  `,
      };
      try {
        const res = await dispatch(textToPdf(payload, token));
        // window.open(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
        downloadFile(res.data.res_blob_url);
      } catch (err) {
        // logger.log(err);
      }
    }
    // if (file || text) clearState();
  };

  const clearState = useCallback(() => {
    setFile(null);
    setPdfUrl('');
    setText('');
    setResponseReceived(false);
    setId('');
    setHasFile(false);
    setDownloadBtnText('');
    setDisable(false);
    setFileUploading(false);
    setShowCreditDialog(false);
    setShowInsufficientDialog(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  }, []);

  const handleCreateNew = () => {
    clearState();
    navigate('/ai-tools/image-to-text');
  };

  return (
    <DashboardContent>
      <ProductDetailsToolbar
        backLink={!file && !text ? paths.dashboard.ai_tools.root : null}
        publish={publish}
        handleClick={handleClick}
        clearState={clearState}
        downloadBtnText={downloadBtnText}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink={'/all-files/image-to-text'}
        handleCreateNew={handleCreateNew}
        responseReceived={responseReceived}
        setAuthModalVisible={setAuthModalVisible}
        heading="Image To Text: Quickly Convert Photos/PDFs Into Text!"
        isResponseReceived={responseReceived}
        _id={id}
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
              {/* {isGenerating && <LoadingOverlay message="Generating..." />}
                {fileUploading ? (
                  <LoadingOverlay message="File Uploading..." />
                ) : hasFile ? (
                  <PdfPreviewer pdfUrl={pdfUrl} onDocumentLoadSuccess={handleDocumentLoadSuccess} />
                ) : ( 
                  <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                    <Upload onDrop={handleDrop} accept={acceptedFiles} disabled={disable} />
                  </DialogContent>
                )} */}
              <Stack spacing={1.5}>
                {hasFile ? (
                  <Box sx={{ position: 'relative' }}>
                    {isGenerating && <LoadingOverlay message="Generating..." />}
                    <PdfPreviewer pdfUrl={pdfUrl} onDocumentLoadSuccess={handleDocumentLoadSuccess} />
                  </Box>
                ) : (
                  <>
                    {(fileUploading || isGenerating) && (
                      <LoadingOverlay message={fileUploading ? 'File Uploading...' : 'Generating...'} />
                    )}
                    <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                      <Upload onDrop={handleDrop} accept={acceptedFiles} disabled={disable} />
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
                    disabled={!disable}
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
            <Stack
              spacing={1.5}
              position={isSmallScreen ? '' : 'fixed'}
              pr={isSmallScreen ? 0 : 5}
              pt={isSmallScreen ? 4 : 0}
            >
              <Field.Editor
                name="content"
                sx={{ height: `calc(100vh - 250px)` }}
                value={text}
                onChange={(content) => handleEditorChange(content)}
              />
            </Stack>
          </Form>
        </Box>
      </Box>

      <CreditDeductionDialog
        open={showCreditDialog}
        onClose={() => setShowCreditDialog(false)}
        price={price}
        description={(() => {
          if (file && file[0]) {
            if (file[0].type === 'application/pdf' || file[0].name?.toLowerCase().endsWith('.pdf')) {
              return `This PDF has ${totalpageNumber} ${totalpageNumber > 1 ? 'pages' : 'page'}. Uploading will deduct ${totalpageNumber * price} credits (${price} credit per page). Do you want to proceed?`;
            } else if (file[0].type && file[0].type.startsWith('image/')) {
              return `This image upload will deduct ${price} credit${price > 1 ? 's' : ''} (${price} credit per image). Do you want to proceed?`;
            }
          }
          return '';
        })()}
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
