import { useForm } from 'react-hook-form';
import React, { useState, useCallback, useEffect } from 'react';

import { DashboardContent } from 'src/layouts/dashboard';
import { LoadingButton } from '@mui/lab';
import {
  Box,
  Card,
  Stack,
  Button,
  Dialog,
  Divider,
  CardHeader,
  IconButton,
  Typography,
  ListItemText,
  DialogActions,
  DialogContent,
  useMediaQuery,
  DialogTitle,
  Skeleton,
  CircularProgress,
  Switch,
  FormControlLabel,
  Tooltip,
} from '@mui/material';
import { Form, Field } from 'src/components/hook-form';
import { useTheme } from '@emotion/react';
import { useDispatch, useSelector } from 'react-redux';
import { Upload } from 'src/components/upload';
import {
  postPPTDetails,
  getAllPaidToolFiles,
  getUploadPreviewUrl,
  postPPTImageDetails,
  getAllTemp,
} from 'src/redux/aiToolsReducer/action';
import PdfPreviewer from 'src/components/PdfPreviewer/PdfPreviewer';
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { paths } from 'src/routes/paths';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { Iconify } from 'src/components/iconify';
import { Image } from 'src/components/image';
import { useNavigate, useParams } from 'react-router';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import {
  getRemainingChatLimit,
  updateRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { toast } from 'sonner';
import AuthModal from 'src/components/authModal/authModal';
import axios from 'axios';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import topic_intro_slides from 'src/components/pptxPreviewer/OutLines/topic_intro_slides';
import ContentSlide from 'src/components/pptxPreviewer/OutLines/contentSlide';
// import contentSlide from 'src/components/pptxPreviewer/OutLines/contentSlide';
import single_section_slides from 'src/components/pptxPreviewer/OutLines/single_section_slides';
import all_section_content from 'src/components/pptxPreviewer/OutLines/all_section_content';
import StructuredContentGenerator from 'src/components/pptxPreviewer/OutLines/StructuredContentGenerator';
import ComprehensivePresentationOutlineGenerator from 'src/components/pptxPreviewer/OutLines/ComprehensivePresentationOutlineGenerator';
import DetailedContentSummaryGenerator from 'src/components/pptxPreviewer/OutLines/DetailedContentSummaryGenerator';
import KeyAspectsPresentationGenerator from 'src/components/pptxPreviewer/OutLines/KeyAspectsPresentationGenerator';
import BenefitSectionsPresentationGenerator from 'src/components/pptxPreviewer/OutLines/BenefitSectionsPresentationGenerator';
import KeyAspectsPresentationGeneratorWithImage from 'src/components/pptxPreviewer/OutLines/KeyAspectsPresentationGeneratorWithImage';
import DetailedContentSummaryGeneratorwithimage from 'src/components/pptxPreviewer/OutLines/DetailedContentSummaryGeneratorwithimage';
import Structured5WHContentGenerator from 'src/components/pptxPreviewer/OutLines/Structured5WHContentGenerator';
import FiveKeyAspectsContentGenerator from 'src/components/pptxPreviewer/OutLines/FiveKeyAspectsContentGenerator';
import ProsAndConsPresentationGenerator from 'src/components/pptxPreviewer/OutLines/ProsAndConsPresentationGenerator';
import ConclusionContentSummaryGenerator from 'src/components/pptxPreviewer/OutLines/ConclusionContentSummaryGenerator';
// import thankyou from 'src/components/pptxPreviewer/OutLines/thankyou';
// import DetailedContentSummaryGenerator from 'src/components/pptxPreviewer/OutLines/DetailedContentSummaryGenerator';
// import KeyAspectsPresentationGenerator from 'src/components/pptxPreviewer/OutLines/KeyAspectsPresentationGenerator';
// import KeyAspectsPresentationGeneratorWithImage from 'src/components/pptxPreviewer/OutLines/KeyAspectsPresentationGeneratorWithImage';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
import { m, motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { RingLoader, ScaleLoader } from 'react-spinners';
import four_content_without_imageprompt from 'src/components/pptxPreviewer/OutLines/four_content_without_imageprompt';
import three_content_without_imageprompt from 'src/components/pptxPreviewer/OutLines/three_content_without_imageprompt';
import three_content_with_imageprompt from 'src/components/pptxPreviewer/OutLines/three_content_with_imageprompt';
import two_content_with_imageprompt from 'src/components/pptxPreviewer/OutLines/two_content_with_imageprompt';
import two_content_with_single_imageprompt from 'src/components/pptxPreviewer/OutLines/two_content_with_single_imageprompt';
import three_content_with_single_imageprompt from 'src/components/pptxPreviewer/OutLines/three_content_with_single_imageprompt';
import two_content_without_imageprompt from 'src/components/pptxPreviewer/OutLines/two_content_without_imageprompt';
import useDownloadPPTX from 'src/hooks/useDownloadPptx';
import ThankYou from 'src/components/pptxPreviewer/OutLines/thankyou';
import SideLabel from 'src/components/sideLabel/sideLabel';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';

const slideFunctions = {
  all_section_content,
  single_section_slides,
  StructuredContentGenerator,
  ComprehensivePresentationOutlineGenerator,
  DetailedContentSummaryGenerator,
  KeyAspectsPresentationGenerator,
  // KeyAspectsPresentationGeneratorationGenerator,
  BenefitSectionsPresentationGenerator,
  KeyAspectsPresentationGeneratorWithImage,
  DetailedContentSummaryGeneratorwithimage,
  Structured5WHContentGenerator,
  ProsAndConsPresentationGenerator,
  FiveKeyAspectsContentGenerator,
  ConclusionContentSummaryGenerator,
  ThankYou,

  two_content_with_imageprompt,
  two_content_without_imageprompt,
  two_content_with_single_imageprompt,
  three_content_without_imageprompt,
  three_content_with_imageprompt,
  three_content_with_single_imageprompt,
  four_content_without_imageprompt,
};

export const PPTGenerator = () => {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between('sm', 'md')); // Tablets (medium screens)
  const [hasFile, setHasFile] = useState(false);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [noOfSlides, setNoOfSlides] = useState('');
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState('');
  const [publish, setPublish] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedCardImage, setSelectedCardImage] = useState('');
  const [selectedCardPdf, setSelectedCardPdf] = useState('');
  const [selectedCardIndex, setSelectedCardIndex] = useState(null); // Track selected card index
  const { pptTemp } = useSelector((store) => store.AiToolsReducer);
  const [templateName, setTemplateName] = useState('');
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [pptUrl, setPptUrl] = useState('');
  const [totalWord, setTotalWord] = useState(0);
  const [disablefile, setDisablefile] = useState(false);
  const [disableText, setDisableText] = useState(false);
  const [recomendedSlide, setRecomendedSlide] = useState(1);
  const [responseReceived, setResponseReceived] = useState(false);
  const [res, setRes] = useState(false);
  const [blobUrl, setBlobUrl] = useState('');
  const [disable, setDisable] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const _id = useParams().id;
  const confirm = useBoolean();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [processingCount, setProcessingCount] = useState(5);
  const [isPopupVisible, setIsPopupVisible] = useState(false); // State for popup visibility
  const [draftSaved, setDraftSaved] = useState(false);
  const [openPopup, setOpenPopup] = useState(false); // To control the popup visibility
  const [draftData, setDraftData] = useState(JSON.parse(localStorage.getItem('drafts')) || []);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [selectedDraft, setSelectedDraft] = useState(null);
  const [draftFile, setDraftFile] = useState(null);
  const [isValid, setIsValid] = useState(true);
  const newFolder = useBoolean();
  const [folderName, setFolderName] = useState('');
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [pptJson, setPptJson] = useState(null);
  const [finalPptJson, setFinalPptJson] = useState(null);
  const [showOutline, setShowOutline] = useState(false);
  const [isOutlineGenerated, setIsOutlineGenerated] = useState(false);
  const [isImageGenerated, setIsImageGenerated] = useState(false);
  const [docsId, setDocsId] = useState('');
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [useIndianModels, setUseIndianModels] = useState(false);
  const downloadPPTX = useDownloadPPTX(); // ✅ Get the function, no arguments here
  useEffect(() => {
    // Clear the stored pptData on initial page load
    localStorage.removeItem('pptData');

    // Fetch data if needed (optional)
    const storedData = localStorage.getItem('pptData');
    if (storedData) {
      setPptJson(JSON.parse(storedData));
    }
  }, []);

  logger.log('finalPptJson:', finalPptJson);

  useEffect(() => {
    setFinalPptJson(pptJson);
  }, [pptJson]);

  // Auto-select first template when templates are loaded
  useEffect(() => {
    if (pptTemp && pptTemp.length > 0 && !selectedCardIndex) {
      const firstTemplate = pptTemp[0];
      setSelectedCardIndex(firstTemplate._id);
      setTemplateName(firstTemplate.template_name);
    }
  }, [pptTemp, selectedCardIndex]);

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  const handleGeneratePpt = async () => {
    // Store in localStorage
    // Update pptJson correctly

    pptJson.tempName = templateName;
    pptJson.docs_id = docsId;
    // logger.log('tempp1:', pptJson);
    localStorage.setItem('pptData', JSON.stringify(pptJson));

    // logger.log('tempp:', pptJson);

    downloadPPTX(pptJson, templateName); // ✅ Pass arguments here

    // Navigate to the new page
    navigate('/pptx-previewer'); // Change to your actual route
  };

  const validateWallet = (e) => {
    e.preventDefault();

    // Check if user is authenticated
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }


    const pages = totalpageNumber;
    const cost = pages * price;
    // amount 10
    // refrel 51

    // Check if user has active subscription and reward balance is less than cost
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }
    // console.log("reward_balance00:", reward_balance);
    if (pages < 1) {
      toast.error('Please enter number of slides to proceed');
      return;
    }

    // Check if user has sufficient credits
    // 50 > 10
    if (cost > amount ) {
      setShowInsufficientDialog(true);
      return;
    }

    if (cost <= amount ) {
      setShowCreditDialog(true);
      return;
    }
  };

  // logger.log('filesndfdsfjdfjdf: ' + file);
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    // logger.log('searchParams: ' + searchParams);

    const id = searchParams.get('draftId'); // Retrieve 'draftId' from query params

    // Ensure both are strings for comparison
    const foundDraft = draftData.find((draft) => String(draft.id) === id);
    setSelectedDraft(foundDraft);
  }, [draftData, setSelectedDraft]);

  useEffect(() => {
    let file = {};
    if (selectedDraft) {
      const newfile = getBinaryDataFromLocalStorage();
      // logger.log('File Object:', newfile);
      setFile(newfile);
    }
    if (selectedDraft) {
      setTitle(selectedDraft?.title);
      setName(selectedDraft?.presenter_name);
      setContent(selectedDraft?.user_text);
      setNoOfSlides(selectedDraft?.number_of_slide);
    }
  }, [selectedDraft]);

  // logger.log('selectedDraft:', selectedDraft);

  // Check local storage for the "Don't show again" preference on component mount
  useEffect(() => {
    const dontShow = localStorage.getItem('dontShowDraftPopup');
    if (!dontShow) {
      setOpenPopup(true); // Show the popup only if the preference is not set
    }
  }, []);

  const handlePopupClose = (action) => {
    if (dontShowAgain) {
      localStorage.setItem('dontShowDraftPopup', true); // Save the preference in local storage
    }
    setOpenPopup(false);

    if (action === 'process') {
      navigate('/drafts/ppt-generator');
    }
  };

  const handlePreviewOpen = (image, pdf, template_blob_url) => {
    setSelectedCardImage(image);
    setSelectedCardPdf(pdf);
    setPreviewOpen(true);
    setBlobUrl(template_blob_url);
    // logger.log("template_blob_urlppp:", template_blob_url)
  };
  // logger.log('recomendedSlide:', recomendedSlide);

  const handlePreviewClose = () => {
    setPreviewOpen(false);
  };
  const handleCardSelect = (id, template_name) => {
    setSelectedCardIndex(id);
    setTemplateName(template_name);
  };

  // logger.log("selectedCardIndex:", selectedCardIndex)

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);
  // 40
  // 10
  // logger.log('hasFile:', hasFile);
  // ............................................process ppt from prompt or form...............................................
  const { freeToken, allMessage, token, isAuth, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
  const remainingChatLimit = useSelector((store) => store.AiChatReducer.remainingChatLimit);
  // logger.log('rabitokkkken:', token);
  logger.log("reward_balance:", reward_balance)
  logger.log("amountsss:", amount)
  const price = allMessage
    .filter((tool) => tool.tool_name === 'PPT Generator')
    .map((tool) => tool.price)[0];

  logger.log("reward_balance", reward_balance)

  const handleTopup = () => {
    newFolder.onTrue();
  };
  // Credit calculation: 1 slide = 1 page
  const totalpageNumber = Number(noOfSlides) || 0;
  // logger.log("totalpageNumber:", totalpageNumber)
  const handleScannedToText = (e) => {
    e.preventDefault();

    // Check if user is authenticated
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    const pages = totalpageNumber;
    const cost = pages * price;

    // Check if user has active subscription and reward balance is less than cost
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }

    if (content.trim().split(/\s+/).length >= 10000) {
      toast.warning('You have exceeded the word limit, Max word limit is 9999');
      return;
    }
    if (content == '' && title == '' && noOfSlides == 0 && name == '' && content === '' && !file) {
      toast.error('Please fill in all fields before proceeding.');
      return;
    }

    if (totalpageNumber < 10 || totalpageNumber > 21) {
      toast.error('Please enter number of slides between 10 and 21');
      return;
    }

    if (templateName === '') {
      toast.error('Please select a template to proceed');
    } else {
      // const totalpageNumber = 1;
      if (totalpageNumber != null) {
        // Check if user has sufficient credits
        if (totalpageNumber * price > amount) {
          setShowInsufficientDialog(true);
          return;
        }

        if (totalpageNumber * price <= amount) {
          setShowCreditDialog(true);
        }
      }
    }
  };

  useEffect(() => {
    setTotalWord(content.trim().split(/\s+/).length);
    setRecomendedSlide(Math.ceil(totalWord / 200));
    // logger.log('content: ' + content);
  }, [content]);

  // Validation useEffect
  useEffect(() => {
    const slideCount = parseInt(noOfSlides);
    const isSlideValid = noOfSlides !== '' && slideCount >= 10 && slideCount <= 21;
    const isTitleValid = title.trim().split(' ').filter(Boolean).length >= 3;
    const isNameValid = name.trim().length > 0;
    const isContentValid = content.trim().length > 0 || (file && file.length > 0);
    const isTemplateValid = templateName !== '';

    setIsValid(isSlideValid && isTitleValid && isNameValid && isContentValid && isTemplateValid);
  }, [noOfSlides, title, name, content, file, templateName]);

  // Fetch user limit and initialize model preference
  useEffect(() => {
    const fetchUserLimit = async () => {
      if (isAuth && token) {
        try {
          const response = await dispatch(getRemainingChatLimit(token.access));
          const selectedModel = response?.data?.user_limit?.ppt_config?.model_name;
          // Set to Indian models if the selected model is 'indian', otherwise default to Global
          setUseIndianModels(selectedModel === 'indian');
          logger.log('PPT user limit response:', response);
        } catch (error) {
          logger.error('Error fetching user limit:', error);
        }
      }
    };
    fetchUserLimit();
  }, [dispatch, token, isAuth]);

  // Handler for model toggle
  const handleModelToggle = async (useIndian) => {
    setUseIndianModels(useIndian);

    if (isAuth && token) {
      try {
        const payload = {
          ppt_config: {
            model_name: useIndian ? 'indian' : 'global',
          },
        };
        await dispatch(updateRemainingChatLimit(payload, token.access));
        logger.log('PPT model preference updated:', useIndian ? 'Indian' : 'Global');
        toast.success(`Switched to ${useIndian ? 'Indian' : 'Global'} AI models`);
      } catch (error) {
        logger.error('Error updating model preference:', error);
        toast.error('Failed to update model preference');
        // Revert the state on error
        setUseIndianModels(!useIndian);
      }
    }
  };

  const methods = useForm({ mode: 'all' });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const checkIsServerBusy = async () => {
    try {
      // Request processing for GET request
      const response = await axios.get(`${API_KEY}get/status/count/?doc_type=ppt_data`, {
        headers: {
          Authorization: `Bearer ${token.access}`, // Replace "Bearer" with your scheme if different
          'Content-Type': 'application/json',
        },
      });
      // logger.log('Status Result:', response); // Assuming response is JSON
      // logger.log('Status Result:', response.data.processing_count); // Assuming response is JSON
      return response?.data?.permission;
    } catch (error) {
      // logger.error('Error checking server status:', error);
      toast.error('Unable to check server status. Please try again later.');
      throw error; // Re-throw error to stop further execution
    }
  };

  // Utility to convert a file to a Base64 string
  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file); // Read file as Base64
    });
  };

  // Function to convert Base64 string to File object
  const base64ToFile = () => {
    const base64String = selectedDraft.files;
    if (base64String) {
      // Optionally convert Base64 back to a Blob/File if needed
      const byteString = atob(base64String.split(',')[1]); // Decode Base64
      const mimeString = base64String.split(',')[0].split(':')[1].split(';')[0]; // Extract MIME type
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      const blob = new Blob([ab], { type: mimeString });
      return blob; // This is the file content as a Blob
    }
    // logger.log('No file found in localStorage.');
    1;
    return null;
  };

  const getBinaryDataFromLocalStorage = () => {
    const base64String = selectedDraft.files;
    if (base64String) {
      // Decode Base64 string
      const byteString = atob(base64String.split(',')[1]); // Decode Base64 to binary string
      const mimeString = base64String.split(',')[0].split(':')[1].split(';')[0]; // Extract MIME type
      const binaryData = new Uint8Array(byteString.length); // Create Uint8Array for binary data

      // logger.log('binaryData:', binaryData);
      for (let i = 0; i < byteString.length; i++) {
        binaryData[i] = byteString.charCodeAt(i); // Fill Uint8Array with binary data
      }

      // Create a Blob object with the binary data and MIME type
      const fileObject = new Blob([binaryData], { type: mimeString });

      // logger.log('Retrieved File Object:', fileObject);
      return fileObject; // Return the file object
    }

    // logger.log('No file found in localStorage.');
    return null;
  };

  // Handle Save as Draft
  const saveAsDraft = async (availableFile) => {
    // logger.log('Saving', availableFile);
    try {
      // Retrieve existing drafts from local storage or initialize an empty array
      const existingDrafts = JSON.parse(localStorage.getItem('drafts')) || [];

      // Create a new draft object (replace the following keys/values with your actual PPT values)
      const newDraft = {
        status: 'draft',
        id: Date.now(),
        title: title,
        user_text: content,
        presentation_title: title,
        number_of_slide: noOfSlides,
        presenter_name: name,
        template_choice: templateName,
        insert_image: true,
      };

      if (content === '' && availableFile) {
        // Convert file to Base64
        const base64String = await convertFileToBase64(availableFile[0]);
        newDraft.files = base64String; // Store Base64 string
      }

      // logger.log('newDraft:', newDraft);

      // Add the new draft to the existing drafts
      existingDrafts.push(newDraft);

      // Save the updated drafts array back to local storage
      localStorage.setItem('drafts', JSON.stringify(existingDrafts));

      // Set state indicating the draft was saved
      setDraftSaved(true);

      // Show a success toast
      toast.success('Your work has been saved as a draft');
    } catch (error) {
      // logger.error('Error saving draft:', error);
      toast.error('Failed to save as draft. Please try again.');
    } finally {
      setIsPopupVisible(false);
    }
  };

  // ...existing code...

  /**
   * Normalize backend payload into expected object shape.
   * - If payload is JSON string -> parse
   * - If payload is plain string -> treat as error (show toast) and return null
   * - If payload is object -> basic shape check and return or null
   */
  const normalizePptJson = (payload) => {
    try {
      if (payload === null || payload === undefined) return null;

      if (typeof payload === 'string') {
        try {
          const parsed = JSON.parse(payload);
          if (parsed && typeof parsed === 'object') return parsed;
          toast.error('Server returned an error: ' + payload);
          logger.error('pptJson string payload (not JSON):', payload);
          return null;
        } catch (e) {
          toast.error('Server returned an error: ' + payload);
          logger.error('pptJson string payload (parse failed):', payload);
          return null;
        }
      }

      if (typeof payload === 'object') {
        if (payload.section === undefined || Array.isArray(payload.section)) return payload;
        // unexpected shape
        toast.error('Server returned unexpected data structure.');
        logger.error('pptJson unexpected object shape:', payload);
        return null;
      }

      return null;
    } catch (err) {
      logger.error('normalizePptJson error', err);
      return null;
    }
  };

  // ...existing code...

  const onSubmit = handleSubmit(async () => {
    // Retry logic: retry once for specific transient errors and show a single toast on retry
    const shouldRetryError = (err) => {
      const status = err?.response?.status;
      const msg = err?.message || '';
      // include 500 as retryable (adjust if you only want specific codes)
      return (
        status === 500 ||
        status === 503 ||
        status === 429 ||
        /Network Error/i.test(msg) ||
        err?.code === 'ECONNABORTED'
      );
    };

    let attempts = 0;
    const maxAttempts = 2;
    let shownRetryToast = false;
    let lastError = null;

    // keep outline/loading visible while retrying
    setShowOutline(true);
    setIsOutlineGenerated(false);
    setIsImageGenerated(false);

    while (attempts < maxAttempts) {
      attempts += 1;
      try {
        const serverPermission = await checkIsServerBusy();
        if (serverPermission === false) {
          setIsPopupVisible(true);
          // restore UI
          setShowOutline(false);
          setIsOutlineGenerated(false);
          return;
        }

        if (parseFloat(amount) < parseFloat(price)) {
          toast.error('You have insufficient balance to proceed');
          setShowOutline(false);
          return;
        }

        const formData = new FormData();
        formData.append('user_text', content);
        formData.append('presentation_title', title);
        formData.append('number_of_slide', noOfSlides);
        formData.append('presenter_name', name);
        formData.append('template_choice', templateName);
        formData.append('insert_image', true);

        if (useIndianModels) formData.append('country', 'IN');
        if (content === '' && file?.[0]) formData.append('files', file[0]);

        const res = await dispatch(postPPTDetails(formData, token));

        // If backend returned a 200 with an error payload e.g. { data: { error: "..." } }
        if (res?.data?.error) {
          // treat as non-retryable server message (or make this retryable if you want)
          toast.error(res.data.error || 'Server returned an error');
          // restore UI and exit
          setPptJson(null);
          setFinalPptJson(null);
          setIsOutlineGenerated(false);
          setShowOutline(false);
          return;
        }

        setIsOutlineGenerated(true);

        if (res.status) {
          const imagePayload = { ppt_json: JSON.stringify(res.data.res), docs_id: res.data.docs_id };

          const normalized = normalizePptJson(res?.data?.res);
          setPptJson(normalized);
          setFinalPptJson(normalized);
          setDocsId(res.data.docs_id);
          console.log("imagePayload:", imagePayload)
          try {
            const imageRes = await dispatch(postPPTImageDetails(imagePayload, token));
            const normalizedImage = normalizePptJson(imageRes?.data?.res);
            if (normalizedImage) {
              setPptJson(normalizedImage);
              setIsImageGenerated(true);
            } else {
              // keep existing pptJson if image payload invalid
            }
          } catch (error) {
            // image post failed — not retrying image generation here
            logger.error('postPPTImageDetails error', error);
          }

          await Promise.all([dispatch(walletBalance(token)), dispatch(walletTransactionHistory(token))]);
        }

        const response = await dispatch(
          getAllPaidToolFiles({ toolName: 'ppt_data', docs_id: res.data.save_id, token: token })
        );

        if (response?.data?.data?.[0]) {
          setRes(true);
          setBlobUrl(response.data.data[0].res_blob_url);
          setPptUrl(response.data.data[0].download_blob_url);
          setDownloadBtnText('Download as PPT');
          setResponseReceived(true);
        }

        // success -> exit retry loop
        lastError = null;
        break;
      } catch (error) {
        lastError = error;
        const retryable = shouldRetryError(error);

        // If retryable and we have attempts left, show a single toast and retry
        if (retryable && attempts < maxAttempts) {
          if (!shownRetryToast) {
            toast.error('Temporary server issue detected — retrying once.');
            shownRetryToast = true;
          }
          // continue to retry without hiding outline/loading
          continue;
        }

        // non-retryable or exhausted retries -> tell user server is down and restore form
        logger.error('onSubmit final error:', error);
        toast.error('Server is currently unavailable. Please try again later.');
        // restore UI
        setShowOutline(false);
        setIsOutlineGenerated(false);
        setIsImageGenerated(false);
        // optionally clear pptJson so outline area shows the form again
        setPptJson(null);
        break;
      }
    }
  });
  // ...existing code...

  // const onSubmit = handleSubmit(async () => {
  //   try {
  //     setShowOutline(true);
  //     const serverPermission = await checkIsServerBusy(); // Ensure checkIsServerBusy() is awaited
  //     // logger.log('status: ', serverPermission);
  //     if (serverPermission === false) {
  //       // Show popup if the server is busy
  //       setIsPopupVisible(true);
  //       return;
  //     }

  //     // Check if user has sufficient balance
  //     if (parseFloat(amount) < parseFloat(price)) {
  //       toast.error('You have insufficient balance to proceed');
  //       return;
  //     }

  //     const formData = new FormData();
  //     formData.append('user_text', content);
  //     formData.append('presentation_title', title);
  //     formData.append('number_of_slide', noOfSlides);
  //     formData.append('presenter_name', name);
  //     formData.append('template_choice', templateName);
  //     formData.append('insert_image', true);

  //     // Add country parameter if Indian models are selected
  //     if (useIndianModels) {
  //       formData.append('country', 'IN');
  //     }

  //     if (content === '' && file?.[0]) {
  //       formData.append('files', file[0]);
  //     }

  //     const res = await dispatch(postPPTDetails(formData, token));
  //     setIsOutlineGenerated(true);
  //     // logger.log('PPT Details Response:', res);

  //     if (res.status) {
  //       const imagePayload = { ppt_json: JSON.stringify(res.data.res), docs_id: res.data.docs_id };

  //       setPptJson(res.data.res);
  //       setDocsId(res.data.docs_id);
  //       setFinalPptJson(res.data.res);

  //       try {
  //         const imageRes = await dispatch(postPPTImageDetails(imagePayload, token));
  //         setPptJson(imageRes.data.res);
  //         setIsImageGenerated(true);
  //       } catch (error) {
  //         // logger.error('Error posting PPT image details:', error);
  //       }

  //       await Promise.all([
  //         dispatch(walletBalance(token)),
  //         dispatch(walletTransactionHistory(token)),
  //       ]);
  //     }

  //     // Fetch all paid tool files
  //     const response = await dispatch(
  //       getAllPaidToolFiles({ toolName: 'ppt_data', docs_id: res.data.save_id, token: token })
  //     );
  //     // logger.log('All Paid Tool Files Response:', response);

  //     if (response?.data?.data?.[0]) {
  //       setRes(true);
  //       setBlobUrl(response.data.data[0].res_blob_url);
  //       setPptUrl(response.data.data[0].download_blob_url);
  //       setDownloadBtnText('Download as PPT');
  //       setResponseReceived(true);
  //     } else {
  //       // toast.error('Failed to process the response data');
  //     }
  //   } catch (error) {
  //     // logger.error('Error during form submission:', error);
  //     toast.error('An error occurred while processing your request.');
  //   }
  // });

  // logger.log("totalWord:", totalWord)
  // ........................................get single ppt response...............................................
  // ........................................get single ppt response...............................................

  useEffect(() => {
    if (_id) {
      const fetchData = async () => {
        const response = await dispatch(
          getAllPaidToolFiles({ toolName: 'ppt_data', docs_id: _id, token: token })
        );
        // logger.log('pptresponse', response);
        setBlobUrl(response?.data?.data[0]?.res_blob_url);
        setPptUrl(response?.data.data[0]?.download_blob_url);
        setPdfUrl(response?.data.data[0]?.pdf_blob_url);
        setRes(true);
        setDownloadBtnText('Download as PPT');
        setDisable(true);
        setResponseReceived(true);
      };
      fetchData();
    }
  }, [_id]);

  // logger.log("blobUrl", blobUrl)

  // ............................................upload file...............................................
  // ............................................upload file & get url...................................
  const handleDrop = async (acceptedFiles) => {
    // Check if user is authenticated
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    const pages = totalpageNumber;
    const cost = pages * price;

    // Check if user has active subscription and reward balance is less than cost
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }

    // Check if there is any content already present
    if (content !== '') {
      toast.warning('Please remove the text first to upload any file');
      return;
    }

    // Define the maximum allowed file size in MB
    const MAX_SIZE_MB = 50; // 50 MB
    // Convert the size of the uploaded file to MB
    const fileSizeInMB = acceptedFiles[0].size / (1024 * 1024);

    // Check if the file size exceeds the maximum allowed size
    if (fileSizeInMB > MAX_SIZE_MB) {
      toast.warning(
        `The file size exceeds the maximum limit of ${MAX_SIZE_MB} MB. Please upload a smaller file.`
      );
      return;
    }
    // logger.log('acceptedFiles:', acceptedFiles);
    try {
      // If all checks pass, proceed with setting the selected file and updating state
      setSelectedFile(acceptedFiles[0]);
      setFile(acceptedFiles);
      setDisableText(true); // Disable text input as a file is being uploaded
      // Create a FormData object to prepare the file for upload
      const formData = new FormData();
      formData.append('files', acceptedFiles[0]);

      // Prepare payload for the upload request
      const payload = { formData: formData };

      // Make the request to upload the file and get a preview URL
      const uploadResponse = await dispatch(getUploadPreviewUrl(payload, token));
      setUploadedFile(uploadResponse);

      // If upload is successful, update state to reflect that a file is present
      setHasFile(true);
    } catch (err) {
      // Handle any errors that occur during the file upload process
      // logger.error('File upload failed:', err);
    }
  };

  const handleClick = async () => {
    window.open(pptUrl);
  };

  const formatTemplateName = (name) => {
    // Convert camelCase to separate words
    let formattedName = name.replace(/([a-z])([A-Z])/g, '$1 $2');

    // Replace underscores with spaces
    formattedName = formattedName.replace(/_/g, ' ');

    // Capitalize each word
    formattedName = formattedName
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');

    return formattedName;
  };

  const clearState = () => {
    setName('');
    setTitle('');
    setContent('');
    setNoOfSlides(0);
    setFile({});
    setPdfUrl('');
    // setText('');
    setResponseReceived(false);
    setHasFile(false);
    // setOutput('');
    setDisable(false);
    setTotalWord(0);
    setBlobUrl('');
    setPptUrl('');
    setShowCreditDialog(false);
    setShowInsufficientDialog(false);
    setIsSubscriptionModalOpen(false);
    setAuthModalVisible(false);
  };

  const handleFilterChange = (type) => {
    setFilter(type);
    setLoading(true); // Start loading when API call begins

    // logger.log('typess:', type);
    const pptPayload = {
      token: isAuth ? token.access : freeToken,
      key: 'ppt',
      tempType: type == 'all' ? '' : type,
    };

    dispatch(getAllTemp(pptPayload)).finally(() => setLoading(false)); // Stop loading when API call completes
  };

  const handleCreateNew = () => {
    clearState();
    navigate('/ai-tools/ppt-generator');
    // navigation.navigate('/ai-tools/ppt-generator');
  };

  // useEffect(() => {
  //   // Hide toolbar

  //   const boxDiv = document.querySelector('.layout__main.MuiBox-root.css-7d7xpv');
  //   if (boxDiv && showOutline == true) {
  //     boxDiv.style.background =
  //       'linear-gradient(354deg, rgba(242,251,255,1) 0%, rgba(222,245,255,1) 33%, rgba(222,245,255,1) 66%';
  //   }

  //   return () => {
  //     // Restore styles when leaving the page
  //     if (boxDiv) boxDiv.style.background = 'white';
  //   };
  // }, []);

  return (
    <DashboardContent>
      {!showOutline && (
        <ProductDetailsToolbar
          backLink={paths.dashboard.ai_tools.root}
          publish={publish}
          clearState={clearState}
          handleClick={handleClick}
          downloadBtnText={downloadBtnText}
          publishOptions={PRODUCT_PUBLISH_OPTIONS}
          draftLink={'/drafts/ppt-generator'}
          allFilesLink={'/all-files/ppt-generator'}
          handleCreateNew={handleCreateNew}
          responseReceived={responseReceived}
          setAuthModalVisible={setAuthModalVisible}
          heading="PPT Generator: Design Impressive PPTs Quickly!"
        />
      )}
      {/* AI Model Selector - Top Right */}
      <Box
        sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mb: 2, gap: 2 }}
      >
        <Typography variant="body2" sx={{ color: '#666', fontSize: '13px', fontWeight: '500' }}>
          Choose AI Models:
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#f8f9fa',
            borderRadius: '16px',
            padding: '4px',
            border: '1px solid #e1e5e9',
            width: 'fit-content',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          {/* Global Models Button */}
          <Tooltip
            title="Access international AI models for diverse perspectives and global content creation"
            arrow
            placement="bottom"
          >
            <Box
              onClick={() => handleModelToggle(false)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '10px',
                cursor: 'pointer',
                backgroundColor: !useIndianModels ? '#1976d2' : 'transparent',
                color: !useIndianModels ? '#fff' : '#666',
                transition: 'all 0.2s ease',
                fontWeight: !useIndianModels ? '600' : '500',
                fontSize: '13px',
                minWidth: '90px',
                height: '34px',
                justifyContent: 'center',
                '&:hover': {
                  backgroundColor: !useIndianModels ? '#1565c0' : 'rgba(25, 118, 210, 0.08)',
                  transform: 'scale(1.02)',
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'inherit', fontSize: 'inherit' }}>
                🌍 Global
              </Typography>
            </Box>
          </Tooltip>

          {/* Indian Models Button */}
          <Tooltip
            title="Use Indian AI models optimized for local context, languages, and cultural nuances"
            arrow
            placement="bottom"
          >
            <Box
              onClick={() => handleModelToggle(true)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '12px',
                cursor: 'pointer',
                backgroundColor: useIndianModels ? '#ff9800' : 'transparent',
                color: useIndianModels ? '#fff' : '#666',
                transition: 'all 0.2s ease',
                fontWeight: useIndianModels ? '600' : '500',
                fontSize: '13px',
                minWidth: '90px',
                height: '34px',
                justifyContent: 'center',
                '&:hover': {
                  backgroundColor: useIndianModels ? '#f57c00' : 'rgba(255, 152, 0, 0.08)',
                  transform: 'scale(1.02)',
                },
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 'inherit', fontSize: 'inherit' }}>
                🇮🇳 Indian
              </Typography>
            </Box>
          </Tooltip>
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: { xs: 'column-reverse', md: 'row' }, // Swap boxes in mobile view
        }}
      >
        <SideLabel price={price} unit="slide" />

        {!showOutline && (
          <Box flex={1} sx={{ flexBasis: '100%' }}>
            {pdfUrl ? (
              <Card sx={{ pt: 3, pb: 3, px: 3, overflow: 'hidden' }}>
                <PdfPreviewer pdfUrl={pdfUrl} />
              </Card>
            ) : (
              <Form methods={methods} onSubmit={validateWallet}>
                <Stack spacing={1} sx={{ p: isSmallScreen ? 0 : 1 }}>
                  {draftData?.length > 0 && (
                    <Typography
                      sx={{ color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1 }}
                    >
                      Note: You have {draftData.length} draft{draftData.length > 1 ? 's' : ''}{' '}
                      saved.
                      <Button
                        onClick={() => navigate('/drafts/ppt-generator')}
                        sx={{
                          textTransform: 'none', // Keeps text case as-is
                          color: 'secondary.main', // Custom color for the text button
                          fontSize: '0.875rem', // Adjust font size to match Typography
                          padding: 0, // Removes extra padding
                          minWidth: 'auto', // Keeps button compact
                        }}
                      >
                        Check them now!
                      </Button>
                    </Typography>
                  )}

                  <Card sx={{ pt: 3, pb: 3, px: 3 }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2">
                        Presentation Title: {title.split(' ').filter(Boolean).length}/15
                      </Typography>
                      <Field.Text
                        value={title}
                        onChange={(e) => {
                          const words = e.target.value.split(' ').filter(Boolean);

                          if (words.length <= 15) {
                            setTitle(e.target.value);
                          }
                        }}
                        name="presentation_title"
                        disabled={disable}
                        placeholder="Enter your presentation title"
                      />
                      <Typography
                        variant="caption"
                        color={
                          title.split(' ').filter(Boolean).length < 3 ||
                            title.split(' ').filter(Boolean).length > 15
                            ? 'error' // Red color when below minimum or above maximum
                            : 'textSecondary' // Default gray color
                        }
                      >
                        {title.split(' ').filter(Boolean).length < 3 &&
                          title.split(' ').filter(Boolean).length > 0
                          ? 'Minimum 3 words required'
                          : ''}
                      </Typography>

                      <Box
                        style={{
                          display: 'flex',
                          gap: '20px',
                          flexDirection: isSmallScreen ? 'column' : 'row', // Stack in two rows on mobile
                        }}
                      >
                        <Stack sx={{ width: isSmallScreen ? '100%' : '50%' }} spacing={1}>
                          <Typography variant="subtitle2">Presenter Name</Typography>
                          <Field.Text
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            name="niche_of_blog"
                            disabled={disable}
                            placeholder="Enter the presenter's name"
                          />
                        </Stack>

                        <Stack sx={{ width: isSmallScreen ? '100%' : '50%' }} spacing={1}>
                          <Typography variant="subtitle2">
                            Please enter a no. of slides between 10 to 21
                          </Typography>
                          <Field.Text
                            value={noOfSlides}
                            onChange={(e) => setNoOfSlides(e.target.value)}
                            name="niche_of_blog"
                            disabled={disable}
                            placeholder="Enter the number of slides"
                            type="number"
                            inputProps={{ min: 10, max: 21 }}
                          />
                          <Typography
                            variant="caption"
                            color={
                              noOfSlides !== '' && (parseInt(noOfSlides) < 10 || parseInt(noOfSlides) > 21)
                                ? 'error'
                                : 'textSecondary'
                            }
                          >
                            {noOfSlides !== '' && (parseInt(noOfSlides) < 10 || parseInt(noOfSlides) > 21)
                              ? 'Please enter a number between 10 and 21'
                              : 'Enter number of slides (10-21)'}
                          </Typography>
                        </Stack>
                      </Box>

                      <Stack
                        spacing={1.5}
                        sx={{
                          border: '2px dashed #69c7aa',
                          padding: '20px',
                          borderRadius: 1.5,
                          display: 'flex',
                          flexDirection: isSmallScreen ? 'column' : 'row',
                          gap: '20px',
                          margin: '12px 0',
                        }}
                      >
                        <Stack spacing={1} sx={{ width: isSmallScreen ? '100%' : '50%' }}>
                          <Typography variant="subtitle2">
                            Enter your Text/Prompt ({totalWord}/10000)
                          </Typography>
                          <Field.Text
                            multiline
                            rows={5.8}
                            value={content}
                            onChange={(e) => {
                              if (hasFile) {
                                toast.warning('Please remove the file first');
                              } else {
                                setContent(e.target.value);
                                setDisablefile(true);
                              }
                            }}
                            name="niche_of_blog"
                            placeholder="Type your prompt (e.g., 'I am a senior officer of Airtel Telecom and want to merge with Hotstar. Make a presentation on how Airtel benefits Hotstar.')"
                          />
                          <Typography
                            variant="caption"
                            color={
                              content.split(' ').filter(Boolean).length < 3
                                ? 'error' // Red color when below minimum or above maximum
                                : 'textSecondary' // Default gray color
                            }
                          >
                            {content.split(' ').filter(Boolean).length < 3 &&
                              content.split(' ').filter(Boolean).length > 0
                              ? 'Minimum 3 words required'
                              : ''}
                          </Typography>
                        </Stack>

                        <Divider
                          sx={{
                            my: 0,
                            typography: 'overline',
                            color: 'text.disabled',
                            '&::before, :after': { borderTopStyle: 'dashed' },
                          }}
                        >
                          OR
                        </Divider>

                        <Stack
                          spacing={1.5}
                          sx={{
                            height: '100%',
                            width: isSmallScreen ? '100%' : '50%',
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <Stack spacing={1} sx={{ width: '100%' }}>
                            <Typography variant="subtitle2">Upload your file here</Typography>
                            <Box
                              onClick={() => {
                                content === ''
                                  ? ''
                                  : toast.warning(
                                    'Please remove the text first to upload any file'
                                  );
                              }}
                            >
                              <Upload
                                disabled={content === '' ? false : true}
                                onDrop={handleDrop}
                                accept={{ 'application/pdf': ['.pdf'] }}
                                width={100}
                              />
                            </Box>
                            {selectedFile && (
                              <Box border="0.5px solid #ccc" borderRadius={1} margin="auto" mt={1}>
                                <Box
                                  sx={{
                                    py: 1,
                                    pr: 1,
                                    pl: 1.5,
                                    gap: 1.5,
                                    display: 'flex',
                                    borderRadius: 1,
                                    alignItems: 'center',
                                    border: (themes) =>
                                      `solid 1px ${themes.palette.grey['500Channel']}`,
                                  }}
                                >
                                  <FileThumbnail file={selectedFile.name} />
                                  <ListItemText
                                    primary={selectedFile.name.slice(0, 20)}
                                    secondary={`${(selectedFile.size / 1024).toFixed(2)} KB`}
                                    secondaryTypographyProps={{
                                      component: 'span',
                                      typography: 'caption',
                                    }}
                                  />

                                  {/* <IconButton
                                  onClick={() => {
                                    const blobUrl = uploadedFile?.data.res_blob_url; // Replace with the actual blob URL
                                    window.open(blobUrl, '_blank');
                                  }}
                                >
                                  <Iconify icon="solar:eye-bold" />
                                </IconButton> */}
                                  <IconButton
                                    onClick={() => {
                                      const blobUrl = uploadedFile?.data.res_blob_url;
                                      if (blobUrl) {
                                        localStorage.setItem('pdfLink', blobUrl);
                                        // Open the new URL in a new tab
                                        window.open('/pdf-previewer', '_blank');
                                      }
                                    }}
                                    target="_blank"
                                  >
                                    <Iconify icon="solar:eye-bold" />
                                  </IconButton>

                                  <IconButton
                                    onClick={(e) => {
                                      setHasFile(false);
                                      setSelectedFile(null);
                                      setFile(null);
                                    }}
                                  >
                                    <Iconify icon="mingcute:delete-fill" />
                                  </IconButton>
                                </Box>
                              </Box>
                            )}
                          </Stack>
                        </Stack>
                      </Stack>

                      <Typography variant="subtitle2">Templates</Typography>

                      <Box display="flex" gap={1} mb={2}>
                        {['all', 'dark', 'light'].map((type) => (
                          <LoadingButton
                            key={type}
                            variant={filter === type ? 'contained' : 'outlined'}
                            onClick={() => handleFilterChange(type)}
                            loading={loading && filter === type}
                          >
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                          </LoadingButton>
                        ))}
                      </Box>
                      <Box
                        display="grid"
                        gridTemplateColumns={
                          isSmallScreen
                            ? 'repeat(1, 1fr)'
                            : isMediumScreen
                              ? 'repeat(3, 1fr)'
                              : 'repeat(4, 1fr)'
                        }
                        gap={1.5}
                        padding="20px"
                        height="500px"
                        overflow="auto"
                      >
                        {pptTemp?.map(({ template_blob_url, template_name, _id }) => (
                          <Box
                            key={_id}
                            sx={{
                              width: '100%',
                              height: '120px',
                              position: 'relative',
                              cursor: 'pointer',
                              borderRadius: 3,
                              overflow: 'hidden',
                              transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                              border: selectedCardIndex === _id
                                ? '4px solid #69c7aa'
                                : '2px solid rgba(0,0,0,0.08)',
                              boxShadow: selectedCardIndex === _id
                                ? '0 12px 35px rgba(105, 199, 170, 0.4), 0 4px 15px rgba(105, 199, 170, 0.2)'
                                : '0 2px 12px rgba(0,0,0,0.08)',
                              transform: selectedCardIndex === _id ? 'scale(1.05) translateY(-4px)' : 'scale(1)',
                              backgroundColor: selectedCardIndex === _id
                                ? 'rgba(105, 199, 170, 0.08)'
                                : 'rgba(255,255,255,0.7)',
                              '&:hover': {
                                transform: selectedCardIndex === _id
                                  ? 'scale(1.05) translateY(-4px)'
                                  : 'scale(1.03) translateY(-2px)',
                                boxShadow: selectedCardIndex === _id
                                  ? '0 16px 40px rgba(105, 199, 170, 0.5), 0 6px 20px rgba(105, 199, 170, 0.3)'
                                  : '0 8px 25px rgba(0,0,0,0.15)',
                                border: selectedCardIndex === _id
                                  ? '4px solid #69c7aa'
                                  : '2px solid rgba(105, 199, 170, 0.3)',
                              },
                              '&:active': {
                                transform: 'scale(0.98)',
                                transition: 'all 0.1s ease',
                              }
                            }}
                            onClick={() => handleCardSelect(_id, template_name)}
                          >
                            {/* Selected Template Glow Effect */}
                            {selectedCardIndex === _id && (
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: -2,
                                  left: -2,
                                  right: -2,
                                  bottom: -2,
                                  background: 'linear-gradient(45deg, #69c7aa, #4db6ac, #26a69a)',
                                  borderRadius: 3,
                                  zIndex: -1,
                                  opacity: 0.3,
                                  animation: 'pulse 2s infinite',
                                }}
                              />
                            )}

                            <Image
                              title={formatTemplateName(template_name)}
                              src={template_blob_url}
                              sx={{
                                borderRadius: 1.5,
                                width: '100%',
                                height: '120px',
                                objectFit: 'cover',
                                filter: selectedCardIndex === _id
                                  ? 'brightness(1.1) contrast(1.05)'
                                  : 'brightness(1)',
                                transition: 'filter 0.3s ease',
                              }}
                            />

                            {/* Selection Indicator with Animation */}
                            {selectedCardIndex === _id && (
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  backgroundColor: '#69c7aa',
                                  borderRadius: '50%',
                                  width: 32,
                                  height: 32,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'white',
                                  boxShadow: '0 4px 15px rgba(105, 199, 170, 0.4)',
                                  transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                                  transform: 'scale(1)',
                                  opacity: 1,
                                }}
                              >
                                <Iconify icon="heroicons:check-20-solid" width={18} height={18} />
                              </Box>
                            )}

                            {/* Selected Badge */}
                            {selectedCardIndex === _id && (
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: -2,
                                  left: 8,
                                  backgroundColor: '#69c7aa',
                                  color: 'white',
                                  padding: '4px 12px',
                                  borderRadius: '0 0 12px 12px',
                                  fontSize: '11px',
                                  fontWeight: '700',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.5px',
                                  boxShadow: '0 2px 8px rgba(105, 199, 170, 0.3)',
                                  animation: 'slideDown 0.3s ease-out',
                                }}
                              >
                                Selected
                              </Box>
                            )}

                            {/* Template Name Overlay with Enhanced Styling */}
                            <Box
                              sx={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                background: selectedCardIndex === _id
                                  ? 'linear-gradient(transparent, rgba(105, 199, 170, 0.9))'
                                  : 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                                color: 'white',
                                padding: '12px 8px 8px 8px',
                                fontSize: selectedCardIndex === _id ? '13px' : '12px',
                                fontWeight: selectedCardIndex === _id ? '600' : '500',
                                textAlign: 'center',
                                opacity: selectedCardIndex === _id ? 1 : 0.9,
                                transition: 'all 0.3s ease',
                                textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                              }}
                            >
                              {formatTemplateName(template_name)}
                            </Box>

                            {/* Selection Ripple Effect */}
                            {selectedCardIndex === _id && (
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: '50%',
                                  left: '50%',
                                  width: '20px',
                                  height: '20px',
                                  borderRadius: '50%',
                                  backgroundColor: 'rgba(105, 199, 170, 0.3)',
                                  transform: 'translate(-50%, -50%)',
                                  animation: 'ripple 1.5s infinite',
                                  pointerEvents: 'none',
                                }}
                              />
                            )}
                          </Box>
                        ))}
                      </Box>

                      <Box width="100%" margin="auto" mt={3}>
                        <LoadingButton
                          type="submit"
                          variant="contained"
                          size="large"
                          loading={isSubmitting}
                          fullWidth
                          disabled={!isValid}
                        >
                          Generate PPT
                        </LoadingButton>
                      </Box>
                    </Stack>
                  </Card>
                </Stack>
              </Form>
            )}
          </Box>
        )}

        {showOutline && (
          <Box flex={1} sx={{ flexBasis: '100%', marginTop: '40px' }}>
            {!isOutlineGenerated && (
              <Typography
                variant="h6"
                sx={{
                  padding: '0px 8px 15px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                Generating Outline
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <ScaleLoader height={25} color={isDarkMode ? '#fff' : '#1e1e1e'} />
                </span>
              </Typography>
            )}
            {pptJson == null && showOutline ? (
              <>
                {[...Array(7)]?.map((_, index) => (
                  <>
                    <Skeleton
                      key={index}
                      sx={{
                        bgcolor: `hsl(0, 0%, ${95 - index * 2}%)`, // Gradient effect
                        marginBottom: '10px',
                        borderRadius: '7px',
                        animation: `fadeInOut 2s ease-in-out ${index * 0.2}s infinite`,
                      }}
                      variant="rectangular"
                      width="100%"
                      height="40px"
                    />
                    {/* <RingLoader
                  color="#42ccb4"
                  loading = {true}
                  size={60}
                  sx={{ position: 'relative', zIndex: '10', top: '50%', left: '50%' }}
                /> */}
                  </>
                ))}
              </>
            ) : (
              <Stack spacing={1.5} p={isSmallScreen ? 0 : 2}>
                <Typography variant="h6" sx={{ padding: '0px 8px', color: '#1e1e1e' }}>
                  Outline
                </Typography>
                <Box
                  flex={1}
                  sx={{
                    flexBasis: '50%',
                    overflow: 'auto',
                    // maxHeight: '75vh',
                    // border: '1px dashed #ccc',
                    padding: 1,
                    borderRadius: 1,
                  }}
                >
                  <Box style={{ padding: '10px 5px', width: '100%' }}>
                    {typeof pptJson === 'object' && topic_intro_slides(pptJson, setPptJson)}
                    {/* {topic_intro_slides(pptJson, setPptJson)} */}
                    {Array.isArray(pptJson?.section) &&
                      pptJson.section.length > 0 &&
                      typeof pptJson.section[0] === 'object' &&
                      pptJson.section[0]['Section_1'] !== '' &&
                      ContentSlide(pptJson, setPptJson)}
                    {/* {pptJson?.section[0]['Section_1'] !== '' && ContentSlide(pptJson, setPptJson)} */}
                    {Array.isArray(pptJson?.section) && pptJson.section.length > 0
                      ? pptJson.section.map((section, i) => {
                        if (!section || typeof section !== 'object') return null;
                        return (
                          <React.Fragment key={i}>
                            {section[`Section_${i + 1}`] !== '' &&
                              single_section_slides(pptJson?.all_content?.[i], i, setPptJson)}
                            {Array.isArray(section.subsection) &&
                              section.subsection.map((subsection, j) => {
                                const SlideComponent = slideFunctions[subsection?.slidsName];
                                if (!SlideComponent) return null;
                                return (
                                  <m.div
                                    key={`${i}-${j}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: j * 0.3, duration: 0.5 }}
                                    sx={{ height: '0px' }}
                                  >
                                    <SlideComponent
                                      finalPptJson={pptJson}
                                      setFinalPptJson={setPptJson}
                                      key={j}
                                      index={j}
                                      i={i}
                                      content={subsection}
                                    />
                                  </m.div>
                                );
                              })}
                          </React.Fragment>
                        );
                      })
                      : null}
                    {/* </Box> */}
                  </Box>
                </Box>
              </Stack>
            )}

            <Typography
              variant="h6"
              sx={{
                padding: '15px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: isDarkMode ? '#fff' : '#1e1e1e',
              }}
            >
              {isImageGenerated ? 'Images Generated' : 'Generating Images'}
              {!isImageGenerated && (
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <ScaleLoader height={25} color={isDarkMode ? '#fff' : '#1e1e1e'} />
                </span>
              )}
            </Typography>

            {pptJson && (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  size="medium"
                  disabled={!isImageGenerated}
                  sx={{ width: '300px', margin: 'auto' }}
                  onClick={handleGeneratePpt}
                >
                  Generate PPT
                </LoadingButton>
              </Box>
            )}
          </Box>
        )}
      </Box>
      {/* <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Confirmation"
        content={
          totalpageNumber * price <= amount
            ? `${price} credit per slide will be deducted. Please confirm to proceed.`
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
      /> */}
      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
      {/* Popup for server busy */}
      <Dialog
        open={isPopupVisible}
        onClose={() => setIsPopupVisible(false)}
        aria-labelledby="server-busy-dialog-title"
        aria-describedby="server-busy-dialog-description"
      >
        <DialogTitle id="server-busy-dialog-title">Server is Busy</DialogTitle>
        <DialogContent>
          <Typography id="server-busy-dialog-description">
            The server is currently handling multiple requests. What would you like to do?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsPopupVisible(false)} color="secondary">
            Cancel
          </Button>
          <Button onClick={() => saveAsDraft(file)} color="primary" variant="contained">
            Save as Draft
          </Button>
        </DialogActions>
      </Dialog>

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
      <CreditDeductionDialog
        open={showCreditDialog}
        onClose={() => setShowCreditDialog(false)}
        credits={totalpageNumber * price}
        wordCount={totalpageNumber}
        price={price}
        unitLabel="slide"
        description={`This presentation has ${noOfSlides} slides. Proceeding will deduct ${price * noOfSlides} credits (${price} credits/slide). Do you want to continue?`}
        onConfirm={() => {
          setShowCreditDialog(false);
          onSubmit();
        }}
      />
      <InsufficientCreditsDialog
        open={showInsufficientDialog}
        onClose={() => setShowInsufficientDialog(false)}
      />

      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />

      <style>
        {`
    @keyframes fadeInOut {
      0% { opacity: 0; transform: translateY(10px); }
      50% { opacity: 1; transform: translateY(0); }
      100% { opacity: 0; transform: translateY(-10px); }
    }

    @keyframes pulse {
      0% { transform: scale(1); opacity: 0.3; }
      50% { transform: scale(1.05); opacity: 0.1; }
      100% { transform: scale(1); opacity: 0.3; }
    }

    @keyframes slideDown {
      0% { transform: translateY(-100%); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes ripple {
      0% { 
        width: 20px; 
        height: 20px; 
        opacity: 0.8; 
        transform: translate(-50%, -50%) scale(0);
      }
      50% { 
        opacity: 0.4; 
        transform: translate(-50%, -50%) scale(1);
      }
      100% { 
        width: 60px; 
        height: 60px; 
        opacity: 0; 
        transform: translate(-50%, -50%) scale(2);
      }
    }
  `}
      </style>
    </DashboardContent>
  );
};
