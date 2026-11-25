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
  Divider,
  CardHeader,
  DialogContent,
  useMediaQuery,
  Typography,
  Button,
  Modal,
} from '@mui/material';

import { Form, Field } from 'src/components/hook-form';
import { useTheme } from '@emotion/react';
import { useDispatch, useSelector } from 'react-redux';

import {
  getUploadPreviewUrl,
  getAllPaidToolFiles,
  uploadSummarizerFile,
  uploadSummarizerText,
  textToPdf,
} from 'src/redux/aiToolsReducer/action';
import { Upload } from 'src/components/upload';
import PdfPreviewer from 'src/components/PdfPreviewer/PdfPreviewer';

/* eslint-disable-next-line import/order */
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { paths } from 'src/routes/paths';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { h } from '@fullcalendar/core/preact';
import { hash } from 'stylis';
import { form } from 'src/theme/core/components/form';
import { useNavigate, useNavigation, useParams } from 'react-router';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { set } from 'nprogress';
import { useFileSizeCheck } from 'src/hooks/useFileSizeCheck';
import { toast } from 'sonner';
import AuthModal from 'src/components/authModal/authModal';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import SideLabel from 'src/components/sideLabel/sideLabel';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';

export const Summarizer = () => {
  const theme = useTheme();
  const confirm = useBoolean();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [hasFile, setHasFile] = useState(false);
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [textRes, setTextRes] = useState('');
  const [publish, setPublish] = useState('');
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [disable, setDisable] = useState(false);
  const [responseReceived, setResponseReceived] = useState(false);
  const [loading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const { freeToken, allMessage, token, isAuth, activeSubscription } = useSelector((store) => store.AuthReducer);
  const [finalContent, setFinalContent] = useState('');
  const newFolder = useBoolean();
  const [folderName, setFolderName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false)
  const [isUploading, setIsUploading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  useEffect(() => {
    if (totalpageNumber > 50) {
      setShowModal(true);
    }
  }, [totalpageNumber]);

  const handleCloseModal = () => {
    setFile(null);
    setTotalPageNumber(0);
    setDisable(true);
    setPdfUrl('');
    setHasFile(false);
    setShowModal(false);
  };

  //   const toolbarPluginInstance = toolbarPlugin();
  //   const { Toolbar } = toolbarPluginInstance;
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const _id = useParams().id;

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

  // .....................................................................................................
  // .............................................summarizer for file.....................................

  const amount = useSelector((store) => store.AuthReducer.account);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Summarizer')
    .map((tool) => tool.price)[0];

  // logger.log("price", price, amount)

  const handleTopup = () => {
    newFolder.onTrue();
  };
  const handleDocumentLoadSuccess = (numPages) => {
    setTotalPageNumber(numPages);
  };
  const acceptedFiles = {
    'image/*': ['.jpg', '.jpeg', '.png'],
    'application/pdf': ['.pdf'],
    'text/plain': ['.txt'],
  };
  // logger.log('acceptedFiles', acceptedFiles[0]);
  const handleScannedToText = () => {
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
    
    // const totalpageNumber = 1;
    if (file != null) {
      // Check if user has sufficient credits
      if (totalpageNumber * price > amount) {
        newFolder.onTrue();
        return;
      }
      
      if (totalpageNumber * price <= amount) {
        if (confirm.onTrue()) {
          onSubmit();
        }
      }
    } else {
      window.alert('Upload any file to proceed');
    }
  };

  const onSubmit = handleSubmit(async () => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    setIsGenerating(true);
    try {
      const formData = new FormData();
      formData.append('files', file[0]);
      formData.append('language', JSON.stringify(['en']));
      formData.append('filetype', 'summarizer');
      const payload = {
        // eslint-disable-next-line object-shorthand
        formData: formData,
      };
      // logger.log('acceptedFiles', file[0]);
      const uploadResponse = await dispatch(uploadSummarizerFile(payload, token));
      // logger.log('uploadResponse:', uploadResponse);
      const save_ids = uploadResponse?.data?.save_id;
      for (let i = 0; i < save_ids.length; i++) {
        if (save_ids.length === 1) {
          // eslint-disable-next-line no-await-in-loop
          const response = await dispatch(
            getAllPaidToolFiles({
              toolName: 'summarizer',
              docs_id: save_ids[i],
              token: token,
            })
          );
          // logger.log('response:', response?.data);
          setOutput(response?.data?.data[0]?.res_blob_url);
          setHasFile(true);
          setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
          setTextRes(response?.data?.data[0]?.text_response);
          setDownloadBtnText('Download as PDF');
          setDisable(true);
          // setText(response.data?.data[0]?.text_response);
          // setHasFile(false);
          setResponseReceived(true);
        }
        // logger.log("response:", response?.data?.data)
      }
      if (uploadResponse.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
    } catch (error) {
      // logger.error('Error during fetch ai assistant:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  });

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file); // Read file as Base64
    });
  };

  const handleDrop = async (selectedFile) => {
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
    
    if (text !== '') {
      toast.warning('Please remove the text first to upload any file');
      return;
    }
    if (selectedFile) {
      setIsUploading(true);
      setLoading(true);
      // Check file size before proceeding
      const isValidSize = await useFileSizeCheck(selectedFile[0]);

      if (!isValidSize) {
        return; // Exit if file size exceeds the limit
      }
      try {
        // logger.log('accepted files:', selectedFile);
        setDisable(false);
        setFile(selectedFile);
        // logger.log('files:', file);
        const formData = new FormData();
        formData.append('files', selectedFile[0]);
        const payload = {
          // eslint-disable-next-line object-shorthand
          formData: formData,
        };

        // logger.log('acceptedFiles', acceptedFiles[0]);
        const uploadResponse = await dispatch(getUploadPreviewUrl(payload, token));
        setHasFile(true);
        setPdfUrl(uploadResponse.data.res_blob_url);
        setLoading(false);
        // logger.log('uploadResponse:', uploadResponse);
      } catch (err) {
        // logger.log('Error uploading file:', err);
      } finally {
        setIsUploading(false);
      }
    } else {
      toast.error('No file selected');
    }
  };

  // ....................................................................................................
  // .............................................get single summarizer response..........................................................................

  useEffect(() => {
    if (_id) {
      const fetchData = async () => {
        const response = await dispatch(
          getAllPaidToolFiles({
            toolName: 'summarizer',
            docs_id: _id,
            token: token,
          })
        );
        setOutput(response?.data?.data[0]?.res_blob_url);
        setTextRes(response?.data?.data[0]?.text_response);
        setHasFile(true);
        setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
        setDownloadBtnText('Download as PDF');
        setDisable(true);
        setResponseReceived(true);
        // setResponseReceived(true);
        // setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
      };
      fetchData();
    }
  }, [_id]);
  // .......................................................................................................................
  // .............................................summarizer for text.......................................................
  const [totalWord, setTotalWord] = useState(0);

  const handleValidationForTextSummarizer = () => {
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
    
    if (text.trim().split(/\s+/).length > 2000) {
      toast.warning('You have exceeded the word limit, Max word limit is 2000');
      return;
    }
    const totalpageNumber = Math.ceil(totalWord / 200);
    // const totalpageNumber = 1;
    if (text != null) {
      // Check if user has sufficient credits
      if (totalpageNumber * price > amount) {
        newFolder.onTrue();
        return;
      }
      
      if (totalpageNumber * price <= amount) {
        if (confirm.onTrue()) {
          handlesubmitText();
        }
      }
    }
  };
  useEffect(() => {
    if (text != null) {
      setTotalWord(text.trim().split(/\s+/).length);
    } else {
      setTotalWord(0);
    }
  }, [text]);

  const handlesubmitText = async () => {
    setIsGenerating(true);
    setLoading(true);
    try {
      const payload = {
        para: text,
        language: 'en',
        filetype: 'summarizer',
      };
      // logger.log("payload", payload)
      const uploadResponse = await dispatch(uploadSummarizerText(payload, token));
      // logger.log('ScannedToImage:', uploadResponse);
      const response = await dispatch(
        getAllPaidToolFiles({
          toolName: 'summarizer',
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
      setLoading(false);
      // logger.log('response:', response);
      setId(response?.data?.data[0]?._id);
      setOutput(response?.data?.data[0]?.res_blob_url);
      setHasFile(true);
      setPdfUrl(response?.data?.data[0]?.pdf_blob_url);
      setTextRes(response?.data?.data[0]?.text_response);
      setDownloadBtnText('Download as PDF');
      setDisable(true);
      setResponseReceived(true);
    } catch (error) {
      setLoading(false);

      // logger.error('Error during fetch ai assistant:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditorChange = useCallback((content) => {
    setFinalContent(`<!DOCTYPE html>
      <html>
      <head>
          <style>
      * {
        margin: 0;
        padding: 0;
      }
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        border: 20px solid #42ccb4;
        padding: 30px;
      }

      footer {
        background-color: #42ccb4;
        color: #fff;
        text-align: center;
        padding: 0.2em;
        position: fixed;
        bottom: 0;
        width: 100%;
      }

      main {
        width: 100%;
        margin: auto;
      }

      .container {
        width: 100%;
        margin: 20px auto;
      }
      h2 {
        background-color: #42ccb536;
        padding: 5px;
        border-radius: 10px 10px 0 0;
        font-size: 20px;
        margin: 25px 0;
      }
      h3 {
        padding: 12px;
      }
      p {
        margin-bottom: 10px;
        line-height: 1.3;
      }
      img {
        position: fixed;
        top: 40%;
        left: 10%;
        opacity: 0.1;
        transform: rotate(-30deg);
        z-index: -2;
        width: 80%;
      }
      ul {
        margin-left: 20px;
      }
      li {
        line-height: 23px;
      }
      a {
        text-decoration: none;
        color: inherit;
      }
      ul + p {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        padding: 2px;
        background-color: #42ccb4;
        text-align: center;
        color: #fff;
        margin-top: 15px;
        /* border: 10px solid #42ccb4; */
      }

      @media (max-width: 768px) {
        h1 {
          font-size: 16px;
          padding: 5px;
        }

        h2 {
          margin-top: 10px;
          margin-bottom: 10px;
          font-size: 15px;
        }

        h3 {
          padding: 2px;
        }

        p {
          margin-bottom: 8px;
          line-height: 1.2;
        }

        img {
          top: 30%;
          left: 5%;
          width: 90%;
        }

        ul + p {
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          padding: 0.2in;
          border: 10px solid #42ccb4;
        }

        footer p {
          padding: 2px;
        }
      }
    </style>
          </head>
      <body>
          ${content}
      </body>
    </html>`);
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

  const clearState = useCallback(() => {
    setTextRes('');
    setFile(null);
    setPdfUrl('');
    setText('');
    setResponseReceived(false);
    setHasFile(false);
    setOutput('');
    setDisable(false);
    setTotalWord(0);
    setDownloadBtnText('');
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  }, []);

  // const handleClick = async () => {
  //   downloadFile(output);
  //   if (file !== null || text !== '') {
  //     clearState();
  //   }
  // };

  const handleClick = async () => {
    // logger.log('downloadBtnText:', downloadBtnText);
    if (finalContent !== '') {
      const payload = {
        html_content: finalContent,
      };
      try {
        const res = await dispatch(textToPdf(payload, token));
        downloadFile(res.data.res_blob_url);
        // window.open(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
      } catch (err) { }
    } else {
      downloadFile(output);
    }
  };

  const handleCreateNew = () => {
    clearState();
    navigate('/ai-tools/summarizer');
  };

  logger.log('totalpageNumber:', totalpageNumber * price <= amount);
  logger.log('totalpageNumber:', totalpageNumber);
  logger.log('price:', price);
  logger.log('amount:', amount);

  return (
    <DashboardContent>
      <ProductDetailsToolbar
        backLink={file === null && text === '' ? paths.dashboard.ai_tools.root : null}
        publish={publish}
        clearState={clearState}
        handleClick={handleClick}
        downloadBtnText={downloadBtnText}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink="/all-files/summarizer"
        handleCreateNew={handleCreateNew}
        responseReceived={responseReceived}
        setAuthModalVisible={setAuthModalVisible}
        heading="Summarizer: Turn Long Paragraphs Into Quick Clarity."
        isResponseReceived={responseReceived}
        _id={id}
      />

      <Box
        // display="flex"
        // flexDirection={isSmallScreen ? 'column' : 'row'}
        // justifyContent="space-between"
        // border='1px solid red'
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Box
          flex={1}
          sx={{ flexBasis: isSmallScreen ? '100%' : '50%' }}
          width={{ xs: '100%', md: '50%' }}
        >
          {/* <CardHeader
            title="Summarizer"
            subheader="Convert your lengthy paragraphs into relevant information."
            sx={{ mb: 3, p: isSmallScreen ? 0 : 3 }}
          /> */}

          <SideLabel price={price} unit="page or 200 words" />

          {/* <Form methods={methods} onSubmit={onSubmit}> */}
          <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pt: 0 }}>
            <Stack spacing={1.5}>
              {hasFile ? (
                <Box sx={{ position: 'relative' }}>
                  {isGenerating && <LoadingOverlay message="Generating..." />}
                  <PdfPreviewer pdfUrl={pdfUrl} onDocumentLoadSuccess={handleDocumentLoadSuccess} />
                </Box>
              ) : (
                <Card sx={{ pt: 3, pb: 3, textAlign: 'center' }}>
                  {(isUploading || isGenerating) && (
                    <LoadingOverlay message={isUploading ? 'File Uploading...' : 'Generating...'} />
                  )}
                  <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                    <Box
                      onClick={() => {
                        text === ''
                          ? ''
                          : toast.warning('Please remove the text first to upload any file');
                      }}
                    >
                      <Upload
                        disabled={text === '' ? false : true}
                        onDrop={handleDrop}
                        accept={acceptedFiles}
                      />
                    </Box>
                  </DialogContent>
                  {/* <Typography mt={2} mb={2}>
                    ------------------------ OR -----------------------
                  </Typography> */}
                  <Divider
                    sx={{
                      width: '85%',
                      margin: 'auto',
                      my: 2,
                      typography: 'overline',
                      color: 'text.disabled',
                      '&::before, :after': { borderTopStyle: 'dashed' },
                    }}
                  >
                    OR
                  </Divider>
                  <Form methods={methods}>
                    <Typography variant="subtitle2" textAlign={'justify'} pl={2.5} pb={1}>
                      Paste your content here- {totalWord}/2000
                    </Typography>
                    <Field.Text
                      style={{ width: '90%' }}
                      name="description"
                      multiline
                      rows={7}
                      placeholder="Mention here the description for your post. E.g. Traveling to GOA."
                      value={text}
                      onChange={(e) => {
                        if (hasFile) {
                          toast.warning('Please remove the file first');
                        }
                        setText(e.target.value);
                      }}
                    // disabled={disable}
                    />
                    <Typography
                      boder={'1px solid red'}
                      variant="caption"
                      color={
                        text.split(' ').filter(Boolean).length < 100
                          ? 'error' // Red color when below minimum or above maximum
                          : 'textSecondary' // Default gray color
                      }
                    >
                      {text.split(' ').filter(Boolean).length < 100 &&
                        text.split(' ').filter(Boolean).length > 0
                        ? 'Minimum 100 words required'
                        : ''}
                    </Typography>
                  </Form>
                </Card>
              )}
              <Box width="90%" margin="auto" mt={3}>
                {hasFile ? (
                  <LoadingButton
                    type="submit"
                    variant="contained"
                    size="large"
                    loading={isSubmitting}
                    fullWidth
                    disabled={disable}
                    onClick={handleScannedToText}
                  >
                    Create Content
                  </LoadingButton>
                ) : (
                  <LoadingButton
                    type="submit"
                    variant="contained"
                    size="large"
                    loading={loading}
                    fullWidth
                    disabled={totalWord < 100}
                    onClick={handleValidationForTextSummarizer}
                  >
                    Create Content
                  </LoadingButton>
                )}
              </Box>
            </Stack>
          </Stack>
          {/* </Form> */}
        </Box>
        <Box
          flex={1}
          sx={{ flexBasis: isSmallScreen ? '100%' : '50%' }}
          width={{ xs: '100%', md: '50%' }}
        >
          <Form methods={methods} onSubmit={onSubmit}>
            <Stack
              sx={
                !textRes
                  ? {
                    pointerEvents: 'none',
                    opacity: 0.6,
                  }
                  : null
              }
              spacing={1.5}
              position={isSmallScreen ? '' : 'fixed'}
              pr={isSmallScreen ? 0 : 3}
              pt={isSmallScreen ? 4 : 0}
            >
              <Field.Editor
                name="content"
                sx={{ height: `calc(100vh - 250px)` }}
                value={textRes}
                onChange={(content) => {
                  // setEdit(false);
                  handleEditorChange(content);
                }}
              />
            </Stack>
          </Form>
        </Box>
      </Box>
      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Confirmation"
        content={
          totalpageNumber * price <= amount
            ? `${price} credits per 200 words will be deducted. Please confirm to proceed.`
            : `You have ${amount} credits but you need ${totalpageNumber * price} credits. Please TopUp your wallet.`
        }
        action={
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              confirm.onFalse(); // Close the dialog
              if (price <= amount) {
                if (hasFile) {
                  onSubmit(); // Proceed with the action
                } else {
                  handlesubmitText();
                }
              } else {
                handleTopup(); // Redirect to top up the wallet
              }
            }}
          >
            Confirm
          </Button>
        }
      />
      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
      <FileManagerNewFolderDialog
        newFolder={newFolder}
        open={newFolder.value}
        onClose={newFolder.onFalse}
        title="Top Up Credits"
        onCreate={() => {
          newFolder.onFalse();
          setFolderName('');
          // logger.info('CREATE NEW FOLDER', folderName);
        }}
        folderName={folderName}
        onChangeFolderName={handleChangeFolderName}
        credit
      />
      <Modal open={showModal} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            width: 400,
            textAlign: 'center',
          }}
        >
          <Typography variant="h6" gutterBottom>
            PDF Upload Limit Exceeded
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            The uploaded PDF contains more than 50 pages, which exceeds the allowed limit. Please
            upload a PDF with 50 pages or fewer to proceed with the preview or processing.
          </Typography>
          <Button variant="contained" color="primary" onClick={handleCloseModal}>
            Got it
          </Button>
        </Box>
      </Modal>
      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
    </DashboardContent>
  );
};
