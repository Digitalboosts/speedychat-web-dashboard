/* eslint-disable perfectionist/sort-imports */
import React, { useCallback, useEffect, useState } from 'react';

// third party libraries
import { useDispatch, useSelector } from 'react-redux';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { useNavigate, useParams } from 'react-router-dom';
pdfjsLib.GlobalWorkerOptions.workerSrc = '/node_modules/pdfjs-dist/build/pdf.worker.js';
import {
  Box,
  Tabs,
  Tab,
  Button,
  TextField,
  Typography,
  Menu,
  IconButton,
  ListItemText,
  CircularProgress,
  Modal,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  Tooltip,
  useTheme,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material';

// icon
import LanguageIcon from '@mui/icons-material/Language';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import CheckIcon from '@mui/icons-material/Check';

// internal imports
import { paths } from 'src/routes/paths';
import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify';
import { useBoolean } from 'src/hooks/use-boolean';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { toast } from 'src/components/snackbar';
import { DashboardContent } from 'src/layouts/dashboard';
import AuthModal from 'src/components/authModal/authModal';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { useFileSizeCheck } from 'src/hooks/useFileSizeCheck';
import SideLabel from 'src/components/sideLabel/sideLabel';
import { ProductDetailsToolbar } from '../product/product-details-toolbar';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import {
  getAllPaidToolFiles,
  getSummarizerPromptNames,
  uploadSummarizerFile,
  deletePaidToolFiles,
} from 'src/redux/aiToolsReducer/action';
import {
  getRemainingChatLimit,
  updateRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { logger } from 'src/utils/logger';

const tabItems = [
  { label: 'PDF, Image & More Files', icon: <DescriptionIcon /> },
  { label: 'Long Text', icon: <LanguageIcon /> },
];

export const UpdatedSummarizer = () => {
  const _id = useParams().id;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const newFolder = useBoolean();
  const confirm = useBoolean();
  const theme = useTheme();

  // state
  const [tab, setTab] = useState(0);
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [publish, setPublish] = useState('');
  const [content, setContent] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [allFiles, setAllFiles] = useState([]);
  const [hasFile, setHasFile] = useState(false);
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [totalpageNumber, setTotalPageNumber] = useState(0);
  const [summarizeType, setSummarizeType] = useState('Summary');
  const [customPrompt, setCustomPrompt] = useState('');
  const [showCustomPromptDialog, setShowCustomPromptDialog] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [showInsufficientDialog, setShowInsufficientDialog] = useState(false);
  const [showCreditDialog, setShowCreditDialog] = useState(false);
  const [useIndianModels, setUseIndianModels] = useState(false);
  const [deletingFileId, setDeletingFileId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [fileToDelete, setFileToDelete] = useState(null);

  // PDF Preview Modal States
  const [showPdfPreviewModal, setShowPdfPreviewModal] = useState(false);
  const [pdfPreviewData, setPdfPreviewData] = useState(null);
  const [selectedPageRange, setSelectedPageRange] = useState({ start: 1, end: 1 });
  const [pdfFirstPageCanvas, setPdfFirstPageCanvas] = useState(null);
  const [pdfLastPageCanvas, setPdfLastPageCanvas] = useState(null);
  const [pdfMiddlePageCanvas, setPdfMiddlePageCanvas] = useState(null);
  const [isLoadingPdfPreview, setIsLoadingPdfPreview] = useState(false);
  // const [previewMode, setPreviewMode] = useState('pages'); // 'pages' or 'thumbnails' - removed as we only have page range mode
  const [selectedPages, setSelectedPages] = useState(new Set());
  const [rangeInputMode, setRangeInputMode] = useState('simple'); // 'simple' or 'advanced'
  const [dynamicPagePreviews, setDynamicPagePreviews] = useState(new Map()); // Store dynamically loaded page canvases
  const [isLoadingSelectedPages, setIsLoadingSelectedPages] = useState(false);
  const [skippedPages, setSkippedPages] = useState(new Set()); // Store pages to skip within range
  const [skipPagesInputValue, setSkipPagesInputValue] = useState(''); // Track skip pages input field value
  const [isUserEditingSkipInput, setIsUserEditingSkipInput] = useState(false); // Flag to prevent auto-updates during user editing
  const [selectedPageInfo, setSelectedPageInfo] = useState(''); // Store selected page info for display
  const [selectedRanges, setSelectedRanges] = useState([]); // Store multiple selected ranges as chips

  // Function to calculate skipped pages based on current selection and update input field
  const updateSkipPagesInput = useCallback(() => {
    // Don't auto-update if user is currently editing the skip input
    if (isUserEditingSkipInput) {
      return;
    }

    if (!selectedPageRange.start || !selectedPageRange.end || selectedPages.size === 0) {
      setSkipPagesInputValue('');
      setSkippedPages(new Set());
      return;
    }

    const allPagesInRange = [];
    for (let i = selectedPageRange.start; i <= selectedPageRange.end; i++) {
      allPagesInRange.push(i);
    }

    const skippedPagesInRange = allPagesInRange.filter(page => !selectedPages.has(page));

    if (skippedPagesInRange.length > 0) {
      setSkipPagesInputValue(skippedPagesInRange.join(','));
      setSkippedPages(new Set(skippedPagesInRange));
    } else {
      setSkipPagesInputValue('');
      setSkippedPages(new Set());
    }
  }, [selectedPageRange.start, selectedPageRange.end, selectedPages, isUserEditingSkipInput]);  // Effect to update skip pages input when selected pages change
  useEffect(() => {
    updateSkipPagesInput();
  }, [updateSkipPagesInput]);

  const isMenuOpen = Boolean(anchorEl);
  logger.log('selectedFile', selectedFile);
  // Use Redux for summarizer prompt names
  const summarizeOptions = useSelector((store) => store.AiToolsReducer.summarizerPromptNames || []);
  const { allMessage, token, isAuth, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  console.log("activeSubscription", activeSubscription)
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
  const remainingChatLimit = useSelector((store) => store.AiChatReducer.remainingChatLimit);
  logger.log('reward_balance321', reward_balance);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Summarizer')
    .map((tool) => tool.price)[0];

  const acceptedFiles = {
    'image/*': ['.jpg', '.jpeg', '.png'],
    'application/pdf': ['.pdf'],
    // 'text/plain': ['.txt'],
  };

  // Helper function to validate file type beyond MIME type
  const validateFileType = (file) => {
    const fileName = file.name.toLowerCase();
    const fileExtension = fileName.substring(fileName.lastIndexOf('.'));

    // Check for PDF files
    if (file.type === 'application/pdf' || fileExtension === '.pdf') {
      return { isValid: true, type: 'pdf' };
    }

    // Check for image files
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    if (file.type.startsWith('image/') || imageExtensions.includes(fileExtension)) {
      return { isValid: true, type: 'image' };
    }

    // Check for text files
    if (file.type === 'text/plain' || fileExtension === '.txt') {
      return { isValid: true, type: 'text' };
    }

    return { isValid: false, type: 'unknown' };
  };

  // Helper function to check if file is actually corrupted by reading its header
  const validateFileStructure = async (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const arrayBuffer = e.target.result;
        const uint8Array = new Uint8Array(arrayBuffer, 0, Math.min(arrayBuffer.byteLength, 8));

        // Check PDF header (should start with %PDF)
        if (file.type === 'application/pdf') {
          const pdfHeader = String.fromCharCode.apply(null, uint8Array.slice(0, 4));
          resolve(pdfHeader === '%PDF');
          return;
        }

        // For other files, basic validation
        resolve(arrayBuffer.byteLength > 0);
      };
      reader.onerror = () => resolve(false);
      reader.readAsArrayBuffer(file.slice(0, 8)); // Read only first 8 bytes for header check
    });
  };

  // Function to load PDF pages for preview
  const loadPdfPagesForPreview = async (file, totalPages) => {
    setIsLoadingPdfPreview(true);
    try {
      const fileReader = new FileReader();
      const arrayBuffer = await new Promise((resolve, reject) => {
        fileReader.onload = (e) => resolve(e.target.result);
        fileReader.onerror = reject;
        fileReader.readAsArrayBuffer(file);
      });

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

      // Load first page
      const firstPage = await pdf.getPage(1);
      const firstViewport = firstPage.getViewport({ scale: 1.5 });
      const firstCanvas = document.createElement('canvas');
      const firstContext = firstCanvas.getContext('2d');
      firstCanvas.height = firstViewport.height;
      firstCanvas.width = firstViewport.width;

      await firstPage.render({
        canvasContext: firstContext,
        viewport: firstViewport,
      }).promise;

      // Load middle page (if more than 2 pages)
      let middleCanvas = null;
      if (totalPages > 2) {
        const middlePageNumber = Math.ceil(totalPages / 2);
        const middlePage = await pdf.getPage(middlePageNumber);
        const middleViewport = middlePage.getViewport({ scale: 1.5 });
        middleCanvas = document.createElement('canvas');
        const middleContext = middleCanvas.getContext('2d');
        middleCanvas.height = middleViewport.height;
        middleCanvas.width = middleViewport.width;

        await middlePage.render({
          canvasContext: middleContext,
          viewport: middleViewport,
        }).promise;
      }

      // Load last page (if different from first)
      let lastCanvas = null;
      if (totalPages > 1) {
        const lastPage = await pdf.getPage(totalPages);
        const lastViewport = lastPage.getViewport({ scale: 1.5 });
        lastCanvas = document.createElement('canvas');
        const lastContext = lastCanvas.getContext('2d');
        lastCanvas.height = lastViewport.height;
        lastCanvas.width = lastViewport.width;

        await lastPage.render({
          canvasContext: lastContext,
          viewport: lastViewport,
        }).promise;
      }

      setPdfFirstPageCanvas(firstCanvas);
      setPdfMiddlePageCanvas(middleCanvas);
      setPdfLastPageCanvas(lastCanvas);
      setPdfPreviewData({ file, totalPages });
      setSelectedPageRange({ start: 1, end: totalPages });
      setSelectedPages(new Set([...Array(totalPages)].map((_, i) => i + 1)));
      setShowPdfPreviewModal(true);
    } catch (error) {
      logger.error('Error loading PDF pages for preview:', error);
      toast.error('Failed to load PDF preview');
    } finally {
      setIsLoadingPdfPreview(false);
    }
  };

  // Function to load specific pages for preview based on selection
  const loadSelectedPagePreviews = async (pageNumbers) => {
    if (!pdfPreviewData || pageNumbers.length === 0) return;

    setIsLoadingSelectedPages(true);
    try {
      const fileReader = new FileReader();
      const arrayBuffer = await new Promise((resolve, reject) => {
        fileReader.onload = (e) => resolve(e.target.result);
        fileReader.onerror = reject;
        fileReader.readAsArrayBuffer(pdfPreviewData.file);
      });

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const newPreviews = new Map(dynamicPagePreviews);

      // Load only the first and last pages from selection for preview
      const sortedPages = [...pageNumbers].sort((a, b) => a - b);
      const pagesToLoad = sortedPages.length === 1
        ? [sortedPages[0]]
        : [sortedPages[0], sortedPages[sortedPages.length - 1]];

      for (const pageNumber of pagesToLoad) {
        if (!newPreviews.has(pageNumber)) {
          try {
            const page = await pdf.getPage(pageNumber);
            const viewport = page.getViewport({ scale: 1.5 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            await page.render({
              canvasContext: context,
              viewport: viewport,
            }).promise;

            newPreviews.set(pageNumber, canvas);
          } catch (error) {
            logger.error(`Error loading page ${pageNumber}:`, error);
          }
        }
      }

      setDynamicPagePreviews(newPreviews);
    } catch (error) {
      logger.error('Error loading selected page previews:', error);
      toast.error('Failed to load page previews');
    } finally {
      setIsLoadingSelectedPages(false);
    }
  };

  // Handle file drop for Upload
  const handleDrop = async (files) => {
    logger.log('selectedFile', files);

    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // Clear text input when file is uploaded (either file or text, not both)
    if (text.trim() !== '') {
      setText('');
      toast.info('Text cleared - using file input');
    }

    const file = files[0];

    if (!file) {
      toast.error('No file selected. Please try again.');
      return;
    }

    // Reset previous state
    setSelectedFile(null);
    setPdfFile(null);
    setHasFile(false);
    setTotalPageNumber(0);
    setSelectedPageInfo('');
    setSelectedPages(new Set());
    setSelectedPageRange({ start: 1, end: 1 });

    try {
      // First, validate file type
      const fileValidation = validateFileType(file);
      if (!fileValidation.isValid) {
        toast.error('Unsupported file type. Please upload a PDF, image (JPG, PNG), or text file.');
        return;
      }

      // Check file size
      const isValidSize = await useFileSizeCheck(file);
      if (!isValidSize) {
        return; // Error already shown by useFileSizeCheck
      }

      // Check basic file structure
      const isValidStructure = await validateFileStructure(file);
      if (!isValidStructure) {
        toast.error(
          'The selected file appears to be corrupted or empty. Please choose a different file.'
        );
        return;
      }

      // Handle PDF files with additional validation
      if (fileValidation.type === 'pdf') {
        const reader = new FileReader();
        reader.onload = async (e) => {
          const typedarray = new Uint8Array(e.target.result);

          try {
            // Attempt to load the PDF document with comprehensive error handling
            const loadingTask = pdfjsLib.getDocument({
              data: typedarray,
              verbosity: 0, // Reduce console noise
              standardFontDataUrl: '/node_modules/pdfjs-dist/standard_fonts/',
              cMapUrl: '/node_modules/pdfjs-dist/cmaps/',
              cMapPacked: true,
              stopAtErrors: false, // Continue loading even with minor errors
              maxImageSize: 1024 * 1024, // Limit image size to prevent memory issues
              disableFontFace: false,
              disableRange: false,
              disableStream: false,
              disableAutoFetch: false,
            });

            // Set a timeout for PDF loading to prevent hanging
            const timeoutPromise = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('PDF loading timeout')), 15000)
            );

            const pdf = await Promise.race([loadingTask.promise, timeoutPromise]);

            // Validate PDF properties
            if (!pdf || !pdf.numPages || pdf.numPages <= 0) {
              throw new Error('Invalid PDF: No readable pages found');
            }

            // Additional validation: try to access the first page
            try {
              const firstPage = await pdf.getPage(1);
              if (!firstPage) {
                throw new Error('Cannot access PDF pages');
              }

              // Try to get text content to ensure page is readable
              const textContent = await firstPage.getTextContent();
              logger.log('PDF validation successful, text content available:', !!textContent);
            } catch (pageError) {
              logger.warn('PDF page access warning:', pageError);
              // Don't fail here as some PDFs might not have text content but are still valid
            }

            // If we reach here, PDF is valid
            setPdfFile(file);
            setSelectedFile(file);
            setHasFile(true);
            setTotalPageNumber(pdf.numPages);

            toast.success(
              `PDF loaded successfully! ${pdf.numPages} page${pdf.numPages > 1 ? 's' : ''} detected.`
            );

            // Auto-open PDF preview modal if more than 1 page
            if (pdf.numPages > 1) {
              // Load PDF pages for preview and open modal automatically
              loadPdfPagesForPreview(file, pdf.numPages);
            }
          } catch (pdfError) {
            logger.error('PDF validation error:', pdfError);

            // Clear any set state
            setSelectedFile(null);
            setPdfFile(null);
            setHasFile(false);
            setTotalPageNumber(0);

            // Provide specific error messages based on error type
            let errorMessage = 'The PDF file appears to be corrupted or invalid.';

            if (pdfError.name === 'PasswordException') {
              errorMessage = 'This PDF is password-protected. Please upload an unlocked PDF file.';
            } else if (pdfError.name === 'InvalidPDFException') {
              errorMessage = 'The uploaded file is not a valid PDF format or is corrupted.';
            } else if (pdfError.name === 'MissingPDFException') {
              errorMessage = 'The PDF file appears to be empty or missing content.';
            } else if (pdfError.message.includes('timeout')) {
              errorMessage =
                'The PDF file is too large or complex to process. Please try a smaller file.';
            } else if (pdfError.message.includes('No readable pages')) {
              errorMessage = 'The PDF file contains no readable pages or is severely corrupted.';
            } else if (pdfError.message.includes('Cannot access PDF pages')) {
              errorMessage = 'Unable to read the PDF content. The file may be corrupted.';
            } else if (pdfError.message.includes('Invalid PDF structure')) {
              errorMessage = 'The PDF file has an invalid structure and cannot be processed.';
            }

            toast.error(errorMessage);
          }
        };

        reader.onerror = (error) => {
          logger.error('FileReader error:', error);
          toast.error(
            'Failed to read the PDF file. The file may be corrupted or in use by another application.'
          );
          setSelectedFile(null);
          setPdfFile(null);
          setHasFile(false);
          setTotalPageNumber(0);
        };

        reader.onabort = () => {
          logger.warn('PDF file reading was aborted');
          toast.warning('File reading was interrupted. Please try uploading again.');
          setSelectedFile(null);
          setPdfFile(null);
          setHasFile(false);
          setTotalPageNumber(0);
        };

        reader.readAsArrayBuffer(file);
      } else {
        // Handle non-PDF files (images, text files, etc.)
        setSelectedFile(file);
        setHasFile(true);
        toast.success(
          `${fileValidation.type.charAt(0).toUpperCase() + fileValidation.type.slice(1)} file uploaded successfully!`
        );
      }
    } catch (error) {
      logger.error('File handling error:', error);
      toast.error('An unexpected error occurred while processing the file. Please try again.');
      setSelectedFile(null);
      setPdfFile(null);
      setHasFile(false);
      setTotalPageNumber(0);
    }
  };

  const handleChange = (_, newValue) => {
    // Simplified tab switching without verbose warnings
    setTab(newValue);
  };

  // Handle text input change and clear file when text is entered
  const handleTextChange = (event) => {
    const newText = event.target.value;

    // Clear file when user starts typing (either file or text, not both)
    if (newText.trim() !== '' && selectedFile) {
      setSelectedFile(null);
      setPdfFile(null);
      setHasFile(false);
      setTotalPageNumber(0);
      setSelectedPageInfo('');
      setSelectedPages(new Set());
      setSelectedPageRange({ start: 1, end: 1 });
      toast.info('File cleared - using text input');
    }

    setText(newText);
  };

  // Clear all inputs and reset state
  const handleClearAll = () => {
    setText('');
    setSelectedFile(null);
    setPdfFile(null);
    setHasFile(false);
    setTotalPageNumber(0);
    setSelectedPageInfo('');
    setSelectedPages(new Set());
    setSelectedPageRange({ start: 1, end: 1 });
    setSelectedRanges([]); // Clear selected ranges chips
    toast.success('All inputs cleared');
  };

  // Menu handlers
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMenuSelect = (option) => {
    setSummarizeType(option.name);
    setAnchorEl(null);
    if (option.prompt_name === 'custom_prompt') {
      setShowCustomPromptDialog(true);
    }
  };

  const handleTopup = () => {
    newFolder.onTrue();
  };

  // Handle delete file
  const handleDeleteFile = async (fileId, fileName) => {
    setFileToDelete({ id: fileId, name: fileName });
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!fileToDelete) return;

    try {
      setDeletingFileId(fileToDelete.id);
      setDeleteDialogOpen(false);

      const payload = {
        tools_data_id: [fileToDelete.id],
        token,
        filetype: 'summarizer'
      };

      logger.log('Delete payload:', payload);
      const res = await dispatch(deletePaidToolFiles(payload));
      logger.log('Delete response:', res);

      if (res?.status <= 201) {
        toast.success(res.data?.msg || 'File deleted successfully');
        // Remove file from local state
        setAllFiles(prev => prev.filter(f => f._id !== fileToDelete.id));
      } else {
        toast.error('Failed to delete file. Please try again.');
      }
    } catch (error) {
      logger.error('Delete error:', error);
      toast.error('An error occurred while deleting the file.');
    } finally {
      setDeletingFileId(null);
      setFileToDelete(null);
    }
  };

  const cancelDelete = () => {
    setDeleteDialogOpen(false);
    setFileToDelete(null);
  };

  // 🔹 Wallet & Subscription Validation (works for both File + Text)
  const validateWalletAndSubscription = () => {
    // Step 1: Check authentication
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // Step 2: Calculate required credits and validate input
    let pages = 0;
    let words = 0;
    if (tab === 0 && selectedFile) {
      // File case
      pages = totalpageNumber;
    } else if (tab === 1 && text) {
      // Text case
      words = text
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length;
      if (words < 100) {
        toast.error('Please enter at least 100 words to proceed with summarization');
        return;
      }
      if (words > 2000) {
        toast.error('You have exceeded the word limit. Max word limit is 2000');
        return;
      }
      pages = Math.ceil(words / 200);
    } else {
      toast.error('Please upload a file or enter text to proceed');
      return;
    }

    const cost = pages * price;

    // Step 3: Check subscription and reward balance
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < cost) {
        setIsSubscriptionModalOpen(true);
        return;
      }
    }

    // Step 4: Has subscription - check if sufficient credits
    if (cost <= amount) {
      // Sufficient credits - show credit confirmation dialog
      setShowCreditDialog(true);
      return;
    }

    // Step 5: Has subscription but insufficient credits - show topup dialog
    setShowInsufficientDialog(true);
  };

  // Handle credit confirmation - proceed with summarization
  const handleCreditConfirmation = () => {
    // Close credit dialog and proceed with summarization
    setShowCreditDialog(false);
    handleSummarize();
  };

  // File Summarizer functionality
  const handleSummarize = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('filetype', 'summarizer');
      formData.append('language', JSON.stringify(['en']));
      const selectedOption = summarizeOptions.find((opt) => opt.name === summarizeType);
      formData.append('prompt_type', selectedOption ? selectedOption.prompt_name : 'summary');
      if (selectedOption?.prompt_name === 'custom_prompt') {
        formData.append('user_prompt', customPrompt);
      }
      // Add country parameter if Indian models are selected
      if (useIndianModels) {
        formData.append('country', true);
      }

      if (tab === 0) {
        if (!selectedFile) return;
        formData.append('files', selectedFile);

        // Handle PDF page selection logic
        if (selectedFile.type === 'application/pdf' && totalpageNumber > 0) {
          logger.log('📄 PDF Page Selection Debug Info:', {
            rangeInputMode,
            selectedPageRange,
            skippedPages: Array.from(skippedPages),
            selectedPages: Array.from(selectedPages),
            selectedRanges,
            totalpageNumber,
            pdfPreviewDataPages: pdfPreviewData?.totalPages
          });

          // ========== HIGHEST PRIORITY: Selected Ranges (Chips) ==========
          if (selectedRanges.length > 0) {
            logger.log('🎯 HIGHEST PRIORITY: Selected Ranges (Chips) detected, using multiple ranges logic');

            const pageLimit = '[' + selectedRanges.map(range => `(${range.start}, ${range.end})`).join(', ') + ']';
            formData.append('summarize_page_limit', pageLimit);
            // formData.append('summarizer_range', false); // Multiple ranges = custom mode

            logger.log('✅ CHIP RANGES MODE: Multiple Ranges Applied:', {
              pageLimit,
              // summarizer_range: false,
              selectedRanges,
              description: 'Multiple page ranges from chips'
            });
          }
          // ========== PRIORITY CHECK: Grid Selection First (selectedPages takes priority) ==========
          else if (selectedPages.size > 0) {
            logger.log('🎯 GRID SELECTION PRIORITY: selectedPages detected, using grid logic');
            logger.log('🎯 LOGIC 2/3: Grid Selection Mode Detected');

            const selectedPagesArray = Array.from(selectedPages).sort((a, b) => a - b);
            const totalPages = pdfPreviewData?.totalPages || totalpageNumber;

            logger.log('📊 Grid Selection Analysis:', {
              selectedPagesArray,
              totalPages,
              selectedCount: selectedPagesArray.length
            });

            // Check if this looks like a grid selection with skipped pages
            const firstPage = selectedPagesArray[0];
            const lastPage = selectedPagesArray[selectedPagesArray.length - 1];
            const expectedPagesInRange = lastPage - firstPage + 1;
            const actualSelectedPages = selectedPagesArray.length;
            const rangeThreshold = expectedPagesInRange * 0.7;

            logger.log('🔍 Range Detection Analysis:', {
              firstPage,
              lastPage,
              expectedPagesInRange,
              actualSelectedPages,
              rangeThreshold,
              startsFromBeginning: firstPage <= 2,
              hasMissingPages: (expectedPagesInRange - actualSelectedPages) > 0,
              meetsThreshold: actualSelectedPages > rangeThreshold
            });

            // Check if this is a range-like selection
            const isContinuousRange = expectedPagesInRange === actualSelectedPages;
            const isRangeWithSkips = firstPage <= 2 && (expectedPagesInRange - actualSelectedPages) > 0 && actualSelectedPages > rangeThreshold;
            const isRangeFromStart = firstPage <= 2 && actualSelectedPages >= 3; // At least 3 consecutive pages from start

            logger.log('🔍 Range Type Detection:', {
              isContinuousRange,
              isRangeWithSkips,
              isRangeFromStart,
              shouldTreatAsRange: isContinuousRange || isRangeWithSkips || isRangeFromStart
            });

            // If we have a range-like selection (continuous range, range with skips, or range from start)
            if (isContinuousRange || isRangeWithSkips || isRangeFromStart) {
              logger.log('🎯 LOGIC 2: Grid Selection Range Detected');

              // Calculate all pages in range and skipped pages
              const allPagesInRange = [];
              for (let i = firstPage; i <= lastPage; i++) {
                allPagesInRange.push(i);
              }

              const skippedPagesInRange = allPagesInRange.filter(page => !selectedPages.has(page));

              logger.log('📋 Range Pages Calculation:', {
                allPagesInRange,
                skippedPagesInRange,
                selectedPagesInRange: allPagesInRange.filter(page => selectedPages.has(page)),
                hasSkips: skippedPagesInRange.length > 0
              });

              if (skippedPagesInRange.length > 0) {
                // Range with skip pages: summarize_page_limit = [(1, 4)], list_of_skip_page_no = [3]
                const pageLimit = `[(${firstPage}, ${lastPage})]`;
                formData.append('summarize_page_limit', pageLimit);
                formData.append('list_of_skip_page_no', JSON.stringify(skippedPagesInRange));
                // formData.append('summarizer_range', true);

                logger.log('✅ LOGIC 2A: Grid Selection with Skip Pages Mode Applied:', {
                  pageLimit,
                  list_of_skip_page_no: skippedPagesInRange,
                  // summarizer_range: true,
                  skippedPages: skippedPagesInRange,
                  description: 'Grid selection treated as range with skipped pages'
                });
              } else {
                // Continuous range (like First Half 1-6)
                const pageLimit = `[(${firstPage}, ${lastPage})]`;
                formData.append('summarize_page_limit', pageLimit);
                // formData.append('summarizer_range', true);

                logger.log('✅ LOGIC 2B: Grid Selection Continuous Range Mode Applied:', {
                  pageLimit,
                  // summarizer_range: true,
                  description: 'Grid selection forms continuous range (e.g., First Half)'
                });
              }
            } else {
              logger.log('🎯 LOGIC 3: Custom Range Mode Detected');

              // ========== LOGIC 3: Custom Range Mode (summarizer_range = False) ==========
              // Non-range selection - use individual page ranges
              const ranges = [];
              let currentRange = [selectedPagesArray[0]];

              for (let i = 1; i < selectedPagesArray.length; i++) {
                if (selectedPagesArray[i] === selectedPagesArray[i - 1] + 1) {
                  // Consecutive page, continue current range
                  currentRange[1] = selectedPagesArray[i];
                } else {
                  // Non-consecutive, start new range
                  if (currentRange.length === 1) {
                    ranges.push([currentRange[0], currentRange[0]]);
                  } else {
                    ranges.push(currentRange);
                  }
                  currentRange = [selectedPagesArray[i]];
                }
              }

              // Add the last range
              if (currentRange.length === 1) {
                ranges.push([currentRange[0], currentRange[0]]);
              } else {
                ranges.push(currentRange);
              }

              logger.log('📊 Custom Ranges Calculation:', {
                ranges,
                rangesCount: ranges.length
              });

              // Multiple ranges or individual pages: summarize_page_limit = [(1, 1), (10, 10), (20, 20), (4, 4)]
              const pageLimit = '[' + ranges.map(range => `(${range[0]}, ${range[1]})`).join(', ') + ']';
              formData.append('summarize_page_limit', pageLimit);
              // formData.append('summarizer_range', false);

              logger.log('✅ LOGIC 3: Custom Range Mode Applied:', {
                pageLimit,
                // summarizer_range: false,
                ranges,
                description: 'Individual or multiple non-continuous ranges'
              });
            }
          }
          // ========== LOGIC 1: Simple Range Mode (summarizer_range = True) ==========
          else if (rangeInputMode === 'simple' && selectedPageRange.start && selectedPageRange.end) {
            logger.log('🎯 LOGIC 1: Simple Range Mode Detected (no grid selection)');

            // Check if there are skipped pages within the range
            if (skippedPages.size > 0) {
              // Range with skip pages: summarize_page_limit = [(1, 4)], list_of_skip_page_no = [3]
              const pageLimit = `[(${selectedPageRange.start}, ${selectedPageRange.end})]`;
              const skippedPagesArray = Array.from(skippedPages).sort((a, b) => a - b);

              formData.append('summarize_page_limit', pageLimit);
              formData.append('list_of_skip_page_no', JSON.stringify(skippedPagesArray));
              // formData.append('summarizer_range', true);

              logger.log('✅ LOGIC 1A: Range with Skip Pages Mode Applied:', {
                pageLimit,
                list_of_skip_page_no: skippedPagesArray,
                // summarizer_range: true,
                description: 'PDF range with specific pages skipped'
              });
            } else {
              // Simple range selection: summarize_page_limit = [(1, 4)]
              const pageLimit = `[(${selectedPageRange.start}, ${selectedPageRange.end})]`;
              formData.append('summarize_page_limit', pageLimit);
              // formData.append('summarizer_range', true);

              logger.log('✅ LOGIC 1B: Simple Range Mode Applied:', {
                pageLimit,
                // summarizer_range: true,
                description: 'Continuous page range without skips'
              });
            }
          } else {
            logger.log('⚠️ No valid page selection found - using default');
          }
        }
      } else if (tab === 1) {
        if (!text) return;
        formData.append('para', text);
      }

      // token from redux
      const result = await dispatch(uploadSummarizerFile({ formData }, token));
      logger.log('result', result);
      if (result && result.data) {
        const saveId = result.data.save_id;
        navigate(`/ai-tools/workspace/${saveId}`);
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
    } catch (error) {
      logger.error('Summarizer error:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleCloseModal = () => {
    setFile(null);
    setTotalPageNumber(0);
    setHasFile(false);
    setShowModal(false);
  };
  // Fetch summarizer options from Redux
  useEffect(() => {
    dispatch(getSummarizerPromptNames(token));
  }, [dispatch, token]);

  // Set default type to first option if available
  useEffect(() => {
    if (summarizeOptions && summarizeOptions.length > 0) {
      setSummarizeType(summarizeOptions[0].name);
    }
  }, [summarizeOptions]);

  // Fetch all paid tool files for summarizer
  useEffect(() => {
    const fetchAllFiles = async () => {
      try {
        const response = await dispatch(
          getAllPaidToolFiles({ toolName: 'summarizer', docs_id: '', token })
        );
        const files = Array.isArray(response?.data?.data) ? response.data.data : [];
        setAllFiles(files.slice(0, 9)); // Top 10 files
        logger.log('All summarizer files response:', files);
      } catch (error) {
        logger.error('Error fetching all summarizer files:', error);
      }
    };
    fetchAllFiles();
  }, [dispatch, token]);

  // Fetch user limit and initialize model preference
  useEffect(() => {
    const fetchUserLimit = async () => {
      if (isAuth && token) {
        try {
          const response = await dispatch(getRemainingChatLimit(token.access));
          const selectedModel = response?.data?.user_limit?.summarized_config?.model_name;
          // Set to Indian models if the selected model is 'indian', otherwise default to Global
          setUseIndianModels(selectedModel === 'indian');
          logger.log('Summarizer user limit response:', response);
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
          summarized_config: {
            model_name: useIndian ? 'indian' : 'global',
          },
        };
        await dispatch(updateRemainingChatLimit(payload, token.access));
        logger.log('Summarizer model preference updated:', useIndian ? 'Indian' : 'Global');
        toast.success(`Switched to ${useIndian ? 'Indian' : 'Global'} AI models`);
      } catch (error) {
        logger.error('Error updating model preference:', error);
        toast.error('Failed to update model preference');
        // Revert the state on error
        setUseIndianModels(!useIndian);
      }
    }
  };

  // Load selected page previews when selection changes
  useEffect(() => {
    if (selectedPages.size > 0 && pdfPreviewData) {
      const selectedArray = Array.from(selectedPages);
      loadSelectedPagePreviews(selectedArray);
    }
  }, [selectedPages, pdfPreviewData]);

  const clearState = useCallback(() => {
    // setTextRes('');
    setFile(null);
    setPdfUrl('');
    setText('');
    setResponseReceived(false);
    setHasFile(false);
    setOutput('');
    setDisable(false);
    setTotalWord(0);
    setDownloadBtnText('');
  }, []);
  // Modern Minimalist Loader Component
  const LoaderComponent = () => (
    <Box
      sx={(theme) => ({
        border: '2px dashed #69c7aa',
        borderRadius: 2,
        p: 4,
        textAlign: 'center',
        bgcolor: theme.palette.background.paper,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2.5,
        position: 'relative',
      })}
    >
      {/* Floating document icon with bounce */}
      <Box
        sx={{
          position: 'relative',
          animation: 'bounce 2s ease-in-out infinite',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-8px)' },
          },
        }}
      >
        <DescriptionIcon
          sx={{
            fontSize: 48,
            color: '#69c7aa',
            filter: 'drop-shadow(0 4px 8px rgba(105, 199, 170, 0.3))',
          }}
        />

        {/* Scanning line effect */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '2px',
            bgcolor: '#4ade80',
            borderRadius: 1,
            animation: 'scan 2s ease-in-out infinite',
            '@keyframes scan': {
              '0%': { transform: 'translateY(0) scaleX(0)', opacity: 0 },
              '20%': { transform: 'translateY(0) scaleX(1)', opacity: 1 },
              '80%': { transform: 'translateY(48px) scaleX(1)', opacity: 1 },
              '100%': { transform: 'translateY(48px) scaleX(0)', opacity: 0 },
            },
          }}
        />
      </Box>

      {/* Typing indicator dots */}
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          alignItems: 'center',
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: '#69c7aa',
              animation: `typing ${1.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
              '@keyframes typing': {
                '0%, 80%, 100%': {
                  transform: 'scale(0.8)',
                  opacity: 0.5,
                },
                '40%': {
                  transform: 'scale(1.2)',
                  opacity: 1,
                },
              },
            }}
          />
        ))}
      </Box>

      {/* Enhanced Status Section with Premium Design */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Main Status with Gradient Text */}
        <Typography
          variant="h6"
          sx={{
            background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 50%, #22c55e 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: 700,
            letterSpacing: '0.8px',
            textAlign: 'center',
            mb: 1,
            fontSize: { xs: '1.1rem', sm: '1.25rem' },
            animation: 'textShine 2.5s ease-in-out infinite',
            '@keyframes textShine': {
              '0%, 100%': { backgroundPosition: '0% 50%' },
              '50%': { backgroundPosition: '100% 50%' },
            },
          }}
        >
          🤖 Analyzing Document
        </Typography>

        {/* Subtitle with Enhanced Styling */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            textAlign: 'center',
            opacity: 0.9,
            fontSize: '0.875rem',
            mb: 2,
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              bottom: -8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 40,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #69c7aa, transparent)',
              borderRadius: 1,
              animation: 'underlineGlow 2s ease-in-out infinite',
              '@keyframes underlineGlow': {
                '0%, 100%': { opacity: 0.4, width: 20 },
                '50%': { opacity: 1, width: 60 },
              },
            },
          }}
        >
          Please wait while we process your content
        </Typography>

        {/* Progress Indicator with Steps */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1.5,
          }}
        >
          {['Reading', 'Processing', 'Analyzing'].map((step, index) => (
            <Box
              key={step}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #69c7aa, #4ade80)',
                  animation: `stepPulse 2.1s ease-in-out infinite`,
                  animationDelay: `${index * 0.7}s`,
                  boxShadow: '0 0 8px rgba(105, 199, 170, 0.6)',
                  '@keyframes stepPulse': {
                    '0%, 70%, 100%': {
                      transform: 'scale(1)',
                      opacity: 0.6,
                      boxShadow: '0 0 4px rgba(105, 199, 170, 0.3)',
                    },
                    '35%': {
                      transform: 'scale(1.4)',
                      opacity: 1,
                      boxShadow: '0 0 12px rgba(105, 199, 170, 0.8)',
                    },
                  },
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  fontSize: '0.7rem',
                  opacity: 0.8,
                }}
              >
                {step}
              </Typography>
              {index < 2 && (
                <Box
                  sx={{
                    width: 12,
                    height: 1,
                    bgcolor: 'divider',
                    mx: 0.5,
                    borderRadius: 0.5,
                  }}
                />
              )}
            </Box>
          ))}
        </Box>

        {/* Enhanced Progress Bar */}
        <Box
          sx={{
            width: '80%',
            height: 4,
            bgcolor: 'divider',
            borderRadius: 2,
            overflow: 'hidden',
            position: 'relative',
            mb: 2,
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: '100%',
              background: 'linear-gradient(90deg, #69c7aa, #4ade80, #22c55e, #69c7aa)',
              backgroundSize: '200% 100%',
              animation: 'progressFlow 2s linear infinite',
              borderRadius: 2,
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                animation: 'progressShine 1.5s ease-in-out infinite',
              },
              '@keyframes progressFlow': {
                '0%': { backgroundPosition: '200% 0%' },
                '100%': { backgroundPosition: '-200% 0%' },
              },
              '@keyframes progressShine': {
                '0%, 100%': { transform: 'translateX(-100%)' },
                '50%': { transform: 'translateX(100%)' },
              },
            }}
          />
        </Box>
      </Box>

      {/* Multiple Layered Border Effects */}
      {/* Outer animated border */}
      <Box
        sx={{
          position: 'absolute',
          top: -4,
          left: -4,
          right: -4,
          bottom: -4,
          borderRadius: 3,
          background: 'linear-gradient(45deg, #69c7aa, #4ade80, #22c55e, #69c7aa)',
          backgroundSize: '400% 400%',
          animation: 'borderRotate 4s ease-in-out infinite',
          zIndex: -2,
          opacity: 0.6,
          '@keyframes borderRotate': {
            '0%, 100%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
          },
        }}
      />

      {/* Inner pulse border */}
      <Box
        sx={{
          position: 'absolute',
          top: -2,
          left: -2,
          right: -2,
          bottom: -2,
          border: '2px solid transparent',
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(105, 199, 170, 0.4), rgba(74, 222, 128, 0.2), rgba(34, 197, 94, 0.4))',
          backgroundSize: '300% 300%',
          animation: 'innerPulse 3s ease-in-out infinite',
          zIndex: -1,
          '@keyframes innerPulse': {
            '0%, 100%': {
              backgroundPosition: '0% 50%',
              opacity: 0.7,
              transform: 'scale(1)',
            },
            '50%': {
              backgroundPosition: '100% 50%',
              opacity: 0.4,
              transform: 'scale(1.02)',
            },
          },
        }}
      />

      {/* Corner accent dots */}
      {[
        { top: 8, left: 8 },
        { top: 8, right: 8 },
        { bottom: 8, left: 8 },
        { bottom: 8, right: 8 },
      ].map((position, index) => (
        <Box
          key={index}
          sx={{
            position: 'absolute',
            ...position,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #69c7aa, #4ade80)',
            animation: `cornerDot 2.5s ease-in-out infinite`,
            animationDelay: `${index * 0.6}s`,
            boxShadow: '0 0 8px rgba(105, 199, 170, 0.6)',
            zIndex: 1,
            '@keyframes cornerDot': {
              '0%, 80%, 100%': {
                transform: 'scale(1)',
                opacity: 0.6,
              },
              '40%': {
                transform: 'scale(1.5)',
                opacity: 1,
              },
            },
          }}
        />
      ))}
    </Box>
  );
  return (
    <DashboardContent>
      {/* Main content */}
      <ProductDetailsToolbar
        backLink={file === null && text === '' ? paths.dashboard.ai_tools.root : null}
        publish={publish}
        clearState={handleClearAll}
        handleCreateNew={handleClearAll}
        setAuthModalVisible={setAuthModalVisible}
        _id={_id}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink="/all-files/summarizer"
        heading="Summarizer: Turn Long Paragraphs Into Quick Clarity."
      />

      <SideLabel price={price} unit="page or 200 words" />



      <Box
        sx={(theme) => ({
          width: '100%',
          bgcolor: theme.palette.background.default,
          // p: 2,
          borderRadius: 2,
          boxShadow: theme.palette.mode === 'dark' ? 2 : 0,
        })}
      >
        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={(theme) => ({
            border: 1,
            borderColor: 'divider',
            mb: 2,
            pr: 2,
            pl: 2,
            borderRadius: 2,
            backgroundColor:
              theme.palette.mode === 'dark'
                ? theme.palette.background.paper
                : theme.palette.grey[200],
            '& .MuiTabs-flexContainer': {
              justifyContent: 'center',
            },
          })}
        >
          {tabItems.map((item, index) => (
            <Tab
              key={index}
              icon={item.icon}
              iconPosition="start"
              label={item.label}
              sx={{
                textTransform: 'none',
                minHeight: 48,
                fontWeight: 500,
                mr: 3,
              }}
            />
          ))}
          <Button
            onClick={handleMenuOpen}
            sx={{
              ml: { xs: 0, sm: 1 },
              mt: { xs: 1, sm: 0 },
              textTransform: 'none',
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.5, sm: 0 },
              height: { xs: 32, sm: 35 },
              minWidth: { xs: 'auto', sm: 'auto' },
              background: 'linear-gradient(90deg, #3B82F6 0%, #8B5CF6 100%)',
              color: '#fff',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.5, sm: 1 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              '&:hover': {
                background: 'linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)',
              },
              alignSelf: 'center',
              // On mobile, show full width if needed
              width: { xs: 'auto', sm: 'auto' },
              flex: { xs: '0 1 auto', sm: 'none' },
            }}
            disabled={isAuth ? false : true}
          >
            <AutoAwesomeIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
            <Box
              component="span"
              sx={{
                display: { xs: 'none', sm: 'inline' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: { sm: '120px', md: 'none' },
              }}
            >
              {summarizeType}
            </Box>
            <Box
              component="span"
              sx={{
                display: { xs: 'inline', sm: 'none' },
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '80px',
              }}
            >
              {summarizeType.length > 8 ? `${summarizeType.substring(0, 8)}...` : summarizeType}
            </Box>
            <ArrowDropDownIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
          </Button>

          <Menu
            id="simple-menu"
            anchorEl={anchorEl}
            onClose={handleMenuClose}
            open={isMenuOpen}
            slotProps={{
              paper: {
                sx: {
                  minWidth: { xs: 180, sm: 200 },
                  maxWidth: { xs: 250, sm: 300 },
                  mt: 1,
                  borderRadius: 2,
                  boxShadow: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '0 8px 32px rgba(0,0,0,0.32)'
                      : '0 8px 32px rgba(0,0,0,0.12)',
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                },
              },
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
          >
            {summarizeOptions.map((option) => (
              <MenuItem
                key={option._id}
                selected={summarizeType === option.name}
                onClick={() => handleMenuSelect(option)}
              >
                {option.name}
              </MenuItem>
            ))}
          </Menu>
        </Tabs>

        {/* Control Bar - Shows when either file or text is present */}
        {(selectedFile || text.trim() !== '') && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
              gap: 2,
              flexWrap: 'wrap',
              '@media (max-width: 768px)': {
                flexDirection: 'column',
                gap: 1.5,
              }
            }}
          >
            {/* Clear All Button */}
            <Button
              variant="outlined"
              size="medium"
              onClick={handleClearAll}
              startIcon={<Iconify icon="solar:refresh-bold" />}
              sx={{
                borderColor: 'warning.main',
                color: 'warning.main',
                // height: '44px',
                px: 3,
                fontWeight: 600,
                '&:hover': {
                  borderColor: 'warning.dark',
                  bgcolor: 'warning.light',
                  color: 'warning.dark',
                },
                '@media (max-width: 768px)': {
                  width: '100%',
                }
              }}
            >
              Clear All & Start Over
            </Button>

            {/* AI Model Selector */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '13px',
                  fontWeight: 500,
                  display: { xs: 'none', sm: 'block' }
                }}
              >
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
          </Box>
        )}

        {tab === 0 && (
          <Box>
            {loading ? (
              <LoaderComponent />
            ) : (
              <Box
                sx={(theme) => ({
                  border: text.trim() !== '' ? '2px dashed #d0d0d0' : '2px dashed #69c7aa',
                  borderRadius: 2,
                  p: 4,
                  textAlign: 'center',
                  bgcolor: theme.palette.background.paper,
                  opacity: text.trim() !== '' ? 0.5 : 1,
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  filter: text.trim() !== '' ? 'grayscale(0.5)' : 'none',
                })}
              >
                <Upload
                  disabled={text.trim() !== ''}
                  onDrop={handleDrop}
                  accept={acceptedFiles}
                  width={100}
                />
                {text.trim() !== '' && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 2,
                      fontStyle: 'italic',
                      fontSize: '0.875rem',
                    }}
                  >
                    File upload is disabled while text input is active
                  </Typography>
                )}
                {/* Show selected file details */}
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
                        border: (themes) => `solid 1px ${themes.palette.grey['500Channel']}`,
                      }}
                    >
                      <FileThumbnail file={selectedFile.name} />
                      <ListItemText
                        primary={selectedFile.name.slice(0, 20)}
                        secondary={
                          <Box component="span">
                            <Typography component="span" variant="caption" display="block">
                              {`${(selectedFile.size / 1024).toFixed(2)} KB`}
                            </Typography>
                            {selectedPageInfo && (
                              <Typography
                                component="span"
                                variant="caption"
                                display="block"
                                sx={{
                                  color: 'primary.main',
                                  fontWeight: 600,
                                  mt: 0.25
                                }}
                              >
                                ✓ {selectedPageInfo}
                              </Typography>
                            )}
                          </Box>
                        }
                        secondaryTypographyProps={{
                          component: 'span',
                          typography: 'caption',
                        }}
                      />
                      <IconButton
                        onClick={() => {
                          if (selectedFile) {
                            // Check if it's a PDF file
                            if (
                              selectedFile.type === 'application/pdf' ||
                              selectedFile.name.toLowerCase().endsWith('.pdf')
                            ) {
                              // Use new PDF preview modal if more than one page
                              if (totalpageNumber > 1) {
                                loadPdfPagesForPreview(selectedFile, totalpageNumber);
                              } else {
                                // For single page PDFs, use existing preview
                                const blobUrl = URL.createObjectURL(selectedFile);
                                localStorage.setItem('pdfLink', blobUrl);
                                window.open('/pdf-previewer', '_blank');
                              }
                            } else if (selectedFile.type.startsWith('image/')) {
                              // For image files, create a blob URL and open directly
                              const blobUrl = URL.createObjectURL(selectedFile);
                              window.open(blobUrl, '_blank');
                            } else if (selectedFile.type === 'text/plain') {
                              // For text files, read and display content
                              const reader = new FileReader();
                              reader.onload = (e) => {
                                const textContent = e.target.result;
                                const dataUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(textContent)}`;
                                window.open(dataUrl, '_blank');
                              };
                              reader.readAsText(selectedFile);
                            } else {
                              toast.warning(
                                'Preview not available for this file type. Only PDF, image, and text files can be previewed.'
                              );
                            }
                          } else {
                            toast.error('No file selected for preview.');
                          }
                        }}
                        title="Preview file"
                        disabled={isLoadingPdfPreview}
                      >
                        {isLoadingPdfPreview ? (
                          <CircularProgress size={20} />
                        ) : (
                          <Iconify icon="solar:eye-bold" />
                        )}
                      </IconButton>
                      <IconButton
                        onClick={(e) => {
                          setHasFile(false);
                          setSelectedFile(null);
                          setFile(null);
                          setPdfFile(null);
                          setTotalPageNumber(0);
                          setSelectedPageInfo('');
                          setSelectedPages(new Set());
                          setSelectedPageRange({ start: 1, end: 1 });
                        }}
                      >
                        <Iconify icon="mingcute:delete-fill" />
                      </IconButton>
                    </Box>
                    {/* Summarize button */}
                  </Box>
                )}
              </Box>
            )}
            {selectedFile && !loading && (
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 4 }}
                onClick={validateWalletAndSubscription}
                disabled={(!selectedFile || loading) && selectedRanges.length === 0}
              >
                {loading ? 'Summarizing...' : `Summarize (${summarizeType})`}
              </Button>
            )}
          </Box>
        )}

        {tab === 1 && (
          <Box>
            {loading ? (
              <LoaderComponent />
            ) : (
              <Box
                sx={{
                  position: 'relative',
                }}
              >
                <TextField
                  fullWidth
                  multiline
                  minRows={6}
                  maxRows={10}
                  placeholder={
                    selectedFile
                      ? 'Text input is disabled while a file is uploaded'
                      : 'Type or paste the text you want to summarize...'
                  }
                  variant="outlined"
                  sx={{
                    mb: 1,
                    opacity: selectedFile ? 0.5 : 1,
                    transition: 'all 0.3s ease',
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: selectedFile ? '#d0d0d0' : undefined,
                        borderStyle: selectedFile ? 'dashed' : 'solid',
                      },
                    },
                    '& .MuiInputBase-input.Mui-disabled': {
                      WebkitTextFillColor: 'rgba(0, 0, 0, 0.4)',
                      cursor: 'not-allowed',
                    },
                  }}
                  value={text}
                  onChange={handleTextChange}
                  disabled={selectedFile !== null}
                />
                {selectedFile && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 1,
                      fontStyle: 'italic',
                      fontSize: '0.875rem',
                      textAlign: 'center',
                    }}
                  >
                    Text input is disabled while a file is uploaded
                  </Typography>
                )}

                {/* Word Count UI */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                    px: 1,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color:
                        text
                          .trim()
                          .split(/\s+/)
                          .filter((word) => word.length > 0).length < 100
                          ? 'error.main'
                          : text
                            .trim()
                            .split(/\s+/)
                            .filter((word) => word.length > 0).length > 2000
                            ? 'warning.main'
                            : 'text.secondary',
                      fontWeight: 500,
                    }}
                  >
                    {
                      text
                        .trim()
                        .split(/\s+/)
                        .filter((word) => word.length > 0).length
                    }{' '}
                    words
                    {text
                      .trim()
                      .split(/\s+/)
                      .filter((word) => word.length > 0).length < 100 && (
                        <span> (Minimum 100 words required)</span>
                      )}
                    {text
                      .trim()
                      .split(/\s+/)
                      .filter((word) => word.length > 0).length > 2000 && (
                        <span> (Maximum 2000 words allowed)</span>
                      )}
                  </Typography>

                  <Box
                    sx={{
                      width: 60,
                      height: 4,
                      bgcolor: 'divider',
                      borderRadius: 2,
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <Box
                      sx={{
                        width: `${Math.min(
                          (text
                            .trim()
                            .split(/\s+/)
                            .filter((word) => word.length > 0).length /
                            2000) *
                          100,
                          100
                        )}%`,
                        height: '100%',
                        bgcolor:
                          text
                            .trim()
                            .split(/\s+/)
                            .filter((word) => word.length > 0).length < 100
                            ? 'error.main'
                            : text
                              .trim()
                              .split(/\s+/)
                              .filter((word) => word.length > 0).length > 2000
                              ? 'warning.main'
                              : 'success.main',
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                      }}
                    />
                  </Box>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={validateWalletAndSubscription}
                  disabled={
                    !text ||
                    loading ||
                    text
                      .trim()
                      .split(/\s+/)
                      .filter((word) => word.length > 0).length < 100
                  }
                >
                  {loading ? 'Summarizing...' : `Summarize (${summarizeType})`}
                </Button>
              </Box>
            )}
          </Box>
        )}
        {/* Enhanced Recent Summarized Documents - Premium Card UI */}
        {allFiles.length > 0 && (
          <Box sx={{ my: 4 }}>
            {/* Enhanced Header with Icon and Gradient */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: 3,
                position: 'relative',
              }}
            >
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 100%)',
                  mr: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(105, 199, 170, 0.3)',
                }}
              >
                <DescriptionIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: 'primary.main',
                    background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Recent Summarized Documents
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                  {allFiles.length} document{allFiles.length !== 1 ? 's' : ''} prepared for you
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
                gap: 3,
              }}
            >
              {[...allFiles].reverse().map((file, idx) => (
                <Box
                  key={file._id || idx}
                  sx={(theme) => ({
                    p: 3,
                    borderRadius: 4,
                    position: 'relative',
                    overflow: 'hidden',
                    background:
                      theme.palette.mode === 'dark'
                        ? `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[900]} 100%)`
                        : `linear-gradient(145deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[50]} 100%)`,
                    border: `1px solid ${theme.palette.divider}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: 'translateY(0)',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      background: 'linear-gradient(90deg, #69c7aa 0%, #4ade80 50%, #22c55e 100%)',
                      transform: 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform 0.3s ease',
                    },
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow:
                        theme.palette.mode === 'dark'
                          ? '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(105, 199, 170, 0.1)'
                          : '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 30px rgba(105, 199, 170, 0.15)',
                      '&::before': {
                        transform: 'scaleX(1)',
                      },
                    },
                    '&:hover .file-thumbnail': {
                      transform: 'scale(1.1) rotate(5deg)',
                    },
                    '&:hover .view-button': {
                      background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 100%)',
                      color: 'white',
                      transform: 'translateX(4px)',
                    },
                  })}
                  onClick={() => {
                    if (file?._id) {
                      navigate(`/ai-tools/workspace/${file._id}`);
                    }
                  }}
                >
                  {/* Subtle animated background pattern */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: 80,
                      height: 80,
                      background:
                        'linear-gradient(135deg, rgba(105, 199, 170, 0.05) 0%, rgba(74, 222, 128, 0.05) 100%)',
                      borderRadius: '50%',
                      transform: 'translate(30px, -30px)',
                    }}
                  />

                  {/* Enhanced Header with Animation */}
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, width: '100%' }}>
                    <Box
                      className="file-thumbnail"
                      sx={{
                        position: 'relative',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        transformOrigin: 'center',
                      }}
                    >
                      <FileThumbnail file={file?.file_name || 'File'} />
                      {/* Eye icon overlay */}
                    </Box>
                    <Box sx={{ ml: 1.5, flex: 1, overflow: 'hidden' }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 600,
                          mb: 0.5,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {file?.file_name?.slice(0, 20) || 'Untitled'}
                        {file?.file_name?.length > 20 && '...'}
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: '#4ade80',
                            animation: 'pulse 2s ease-in-out infinite',
                            '@keyframes pulse': {
                              '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                              '50%': { opacity: 0.5, transform: 'scale(1.2)' },
                            },
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            color: 'text.secondary',
                            fontWeight: 500,
                          }}
                        >
                          Processed
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Enhanced Date with Icon */}
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Iconify
                      icon="solar:calendar-bold-duotone"
                      sx={{
                        width: 16,
                        height: 16,
                        color: 'text.secondary',
                        mr: 0.5,
                      }}
                    />
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {file?.created_at
                        ? new Date(file.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                        : 'No date'}
                    </Typography>
                  </Box>

                  {/* Enhanced Buttons with Animation */}
                  <Box sx={{ display: 'flex', gap: 1, mt: 'auto', width: '100%' }}>
                    <Button
                      className="view-button"
                      variant="outlined"
                      size="small"
                      startIcon={<Iconify icon="solar:eye-bold" />}
                      sx={{
                        flex: 1,
                        borderRadius: 3,
                        fontWeight: 600,
                        px: 2,
                        py: 1,
                        border: '2px solid',
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        position: 'relative',
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: -100,
                          width: '100%',
                          height: '100%',
                          background:
                            'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                          transition: 'left 0.5s',
                        },
                        '&:hover::before': {
                          left: 100,
                        },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (file?._id) {
                          navigate(`/ai-tools/workspace/${file._id}`);
                        }
                      }}
                    >
                      View
                    </Button>

                    <IconButton
                      size="small"
                      disabled={deletingFileId === file._id}
                      sx={{
                        borderRadius: 2,
                        border: '2px solid',
                        borderColor: 'error.main',
                        color: 'error.main',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                          color: 'white',
                          transform: 'scale(1.05)',
                          borderColor: 'transparent',
                        },
                        '&:disabled': {
                          opacity: 0.5,
                          cursor: 'not-allowed',
                        },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteFile(file._id, file?.file_name || 'this file');
                      }}
                    >
                      {deletingFileId === file._id ? (
                        <CircularProgress size={20} color="error" />
                      ) : (
                        <Iconify icon="solar:trash-bin-trash-bold" width={20} />
                      )}
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible}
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

      {/* Credit confirmation modal */}

      {/* Modular Credit Deduction and Insufficient Credits Dialogs */}
      {(() => {
        let dialogCredits = 0;
        let dialogWordCount = 0;
        let dialogUnitLabel = '';
        let description = '';
        if (tab === 0 && selectedFile) {
          // PDF file
          if (selectedFile.type === 'application/pdf' || selectedFile.name?.toLowerCase().endsWith('.pdf')) {
            // Calculate actual pages based on selected ranges or total pages
            let actualPageCount = totalpageNumber;
            if (selectedRanges.length > 0) {
              // Calculate total pages from selected ranges
              actualPageCount = selectedRanges.reduce((total, range) => {
                return total + (range.end - range.start + 1);
              }, 0);
            } else if (selectedPageRange.start && selectedPageRange.end) {
              // Calculate pages from current range selection
              actualPageCount = selectedPageRange.end - selectedPageRange.start + 1;
              // Subtract skipped pages if any
              if (skippedPages.size > 0) {
                actualPageCount -= skippedPages.size;
              }
            }

            dialogCredits = actualPageCount * price;
            dialogWordCount = actualPageCount;
            dialogUnitLabel = 'page (file)';

            // Create appropriate description based on selection type
            if (selectedRanges.length > 0) {
              const rangeDescriptions = selectedRanges.map(range =>
                range.start === range.end ? `page ${range.start}` : `pages ${range.start}-${range.end}`
              ).join(', ');
              description = `Selected ranges: ${rangeDescriptions} (${actualPageCount} total ${actualPageCount > 1 ? "pages" : "page"}). This will deduct ${actualPageCount * price} credits (${price} credits per page). Do you want to proceed?`;
            } else {
              description = `This PDF has ${totalpageNumber} ${totalpageNumber > 1 ? "pages" : "page"}. Processing ${actualPageCount} ${actualPageCount > 1 ? "pages" : "page"} will deduct ${actualPageCount * price} credits (${price} credits per page). Do you want to proceed?`;
            }
          } else if (selectedFile.type && selectedFile.type.startsWith('image/')) {
            // Image file
            dialogCredits = price;
            dialogWordCount = 1;
            dialogUnitLabel = 'image';
            description = `This image upload will deduct ${price} credit${price > 1 ? 's' : ''} (${price} credit per image). Do you want to proceed?`;
          } else {
            // Other file types (fallback)
            dialogCredits = price;
            dialogWordCount = 1;
            dialogUnitLabel = 'file';
            description = `Uploading this file will deduct ${price} credit${price > 1 ? 's' : ''}. Do you want to proceed?`;
          }
        } else if (tab === 1 && text) {
          const words = text.trim().split(/\s+/).filter((word) => word.length > 0).length;
          dialogCredits = Math.ceil(words / 200) * price;
          dialogWordCount = words;
          dialogUnitLabel = '200 words (text)';
          description = `This text has ${dialogWordCount} words. Uploading will deduct ${Math.ceil(dialogWordCount / 200) * price} credits (${price} credits per 200 words). Do you want to proceed?`;
        }
        return (
          <>
            <CreditDeductionDialog
              open={showCreditDialog}
              onClose={() => setShowCreditDialog(false)}
              credits={dialogCredits}
              description={description}
              price={price}
              unitLabel={dialogUnitLabel}
              onConfirm={handleCreditConfirmation}
            />
            <InsufficientCreditsDialog
              open={showInsufficientDialog}
              onClose={() => setShowInsufficientDialog(false)}
            />
          </>
        );
      })()}
      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={cancelDelete}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          },
        }}
      >
        <DialogTitle
          sx={{
            pb: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: 'white',
            }}
          >
            <Iconify icon="solar:trash-bin-trash-bold" width={24} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Delete File
            </Typography>
            <Typography variant="caption" color="text.secondary">
              This action cannot be undone
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ pt: 2 }}>
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: 'error.lighter',
              border: '1px solid',
              borderColor: 'error.light',
              mb: 2,
            }}
          >
            <Typography variant="body2" color="error.dark">
              Are you sure you want to delete this file?
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <FileThumbnail file={fileToDelete?.name || 'File'} />
            <Box sx={{ flex: 1, overflow: 'hidden' }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {fileToDelete?.name || 'Unknown file'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Summarizer document
              </Typography>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button
            onClick={cancelDelete}
            variant="outlined"
            color="inherit"
            sx={{
              borderRadius: 2,
              px: 3,
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmDelete}
            variant="contained"
            color="error"
            sx={{
              borderRadius: 2,
              px: 3,
              fontWeight: 600,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              },
            }}
          >
            Delete File
          </Button>
        </DialogActions>
      </Dialog>

      {/* Enhanced PDF Preview Modal with Advanced Page Selection */}
      <Dialog
        open={showPdfPreviewModal}
        onClose={() => {
          setShowPdfPreviewModal(false);
          setPdfPreviewData(null);
          setPdfFirstPageCanvas(null);
          setPdfMiddlePageCanvas(null);
          setPdfLastPageCanvas(null);
          setDynamicPagePreviews(new Map());
          setSelectedPages(new Set());
          setRangeInputMode('simple');
        }}
        maxWidth={false}
        fullScreen={theme.breakpoints.down('sm')}
        PaperProps={{
          sx: {
            borderRadius: { xs: 0, sm: 2 },
            boxShadow: theme.shadows[24],
            bgcolor: 'background.paper',
            maxHeight: { xs: '100vh', sm: '95vh' },
            minHeight: { xs: '100vh', sm: '85vh' },
            width: { xs: '100vw', sm: '90vw', md: '80vw', lg: '70vw', xl: '60vw' },
            maxWidth: { xs: '100vw', sm: '90vw', md: '80vw', lg: '70vw', xl: '60vw' },
            m: { xs: 0, sm: 2 },
            overflow: 'hidden',
            background: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50],
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <DialogTitle
          sx={{
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: 'primary.contrastText',
            position: 'relative',
            overflow: 'hidden',
            p: { xs: 1.5, sm: 2 },
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="5" cy="5" r="1"/%3E%3Ccircle cx="15" cy="5" r="1"/%3E%3Ccircle cx="25" cy="5" r="1"/%3E%3Ccircle cx="35" cy="5" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1, flexWrap: { xs: 'wrap', md: 'nowrap' }, gap: { xs: 2, md: 0 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 }, flex: 1, minWidth: 0 }}>
              <Box
                sx={{
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <DescriptionIcon sx={{ fontSize: { xs: 20, sm: 24 }, color: 'white' }} />
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant={theme.breakpoints.down('sm') ? 'subtitle1' : 'h6'} sx={{ fontWeight: 700, mb: 0.25, letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  PDF Preview & Selection
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {pdfPreviewData?.file?.name} • {pdfPreviewData?.totalPages} pages
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 }, width: { xs: '100%', md: 'auto' }, justifyContent: { xs: 'space-between', md: 'flex-end' } }}>
              {/* Page Range Selection Title */}
              {/* <Typography
                variant="h6"
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                }}
              >
                Select Page Range
              </Typography> */}

              <IconButton
                size="small"
                onClick={() => {
                  setShowPdfPreviewModal(false);
                  setPdfPreviewData(null);
                  setPdfFirstPageCanvas(null);
                  setPdfMiddlePageCanvas(null);
                  setPdfLastPageCanvas(null);
                  setDynamicPagePreviews(new Map());
                  setSelectedPages(new Set());
                  setRangeInputMode('simple');
                }}
                sx={{
                  color: 'white',
                  bgcolor: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.25)',
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <Iconify icon="solar:close-circle-bold" width={24} />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: { xs: 1, sm: 2, md: 3 }, bgcolor: theme.palette.mode === 'dark' ? theme.palette.grey[900] : theme.palette.grey[50], flex: 1, overflow: 'auto' }}>
          {isLoadingPdfPreview ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 300,
                gap: 2,
                p: 3,
              }}
            >
              {/* Enhanced Loading Animation */}
              <Box sx={{ position: 'relative' }}>
                <CircularProgress
                  size={60}
                  thickness={3}
                  sx={{
                    color: theme.palette.primary.main,
                    '& .MuiCircularProgress-circle': {
                      strokeLinecap: 'round',
                      strokeDasharray: '60px, 150px',
                      strokeDashoffset: '0px',
                      animation: 'circularRotate 2s linear infinite',
                    },
                    '@keyframes circularRotate': {
                      '0%': {
                        strokeDasharray: '1px, 150px',
                        strokeDashoffset: '0px',
                      },
                      '50%': {
                        strokeDasharray: '75px, 150px',
                        strokeDashoffset: '-12px',
                      },
                      '100%': {
                        strokeDasharray: '75px, 150px',
                        strokeDashoffset: '-100px',
                      },
                    },
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)' },
                      '50%': { transform: 'translate(-50%, -50%) scale(1.1)' },
                    },
                  }}
                >
                  <DescriptionIcon sx={{ fontSize: 24, color: theme.palette.primary.main }} />
                </Box>
              </Box>

              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 700, mb: 0.5 }}>
                  Loading PDF Preview...
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                  Rendering pages for selection
                </Typography>

                {/* Progress Steps */}
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
                  {['Reading PDF', 'Rendering Pages', 'Preparing Interface'].map((step, index) => (
                    <Box key={step} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: theme.palette.primary.main,
                          animation: 'loadingDot 1.5s ease-in-out infinite',
                          animationDelay: `${index * 0.5}s`,
                          '@keyframes loadingDot': {
                            '0%, 80%, 100%': { transform: 'scale(0.8)', opacity: 0.6 },
                            '40%': { transform: 'scale(1.2)', opacity: 1 },
                          },
                        }}
                      />
                      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                        {step}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          ) : (
            pdfPreviewData && (
              <Box sx={{ p: 2 }}>
                {/* Enhanced Page Preview Section - Shows Selected Pages Only */}
                <Box sx={{ mb: 3 }}>
                  {selectedPages.size === 0 ? (
                    // No pages selected state
                    <Box
                      sx={{
                        borderRadius: 2,
                        bgcolor: theme.palette.grey[100],
                        border: `2px dashed ${theme.palette.grey[300]}`,
                        p: 3,
                        textAlign: 'center',
                      }}
                    >
                      <Iconify icon="solar:document-add-bold" width={32} color={theme.palette.grey[400]} sx={{ mb: 1 }} />
                      <Typography variant="subtitle1" sx={{ color: theme.palette.grey[600], fontWeight: 600, mb: 0.5 }}>
                        No Pages Selected for Preview
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Select pages below to see their previews here
                      </Typography>
                    </Box>
                  ) : (
                    // Show selected pages preview
                    <>
                      {/* <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              bgcolor: theme.palette.primary.main,
                              color: 'white',
                            }}
                          >
                            <Iconify icon="solar:eye-bold" width={16} />
                          </Box>
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                              Selected Pages Preview
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Showing {selectedPages.size === 1 ? 'selected page' : `first and last of ${selectedPages.size} selected pages`}
                            </Typography>
                          </Box>
                        </Box> */}

                      {isLoadingSelectedPages ? (
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: 300,
                            gap: 3,
                            bgcolor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
                            borderRadius: 3,
                            border: 2,
                            borderStyle: 'dashed',
                            borderColor: theme.palette.primary.light,
                          }}
                        >
                          <Box
                            sx={{
                              width: 80,
                              height: 80,
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: -4,
                                left: -4,
                                right: -4,
                                bottom: -4,
                                background: `conic-gradient(${theme.palette.primary.main}, transparent, ${theme.palette.primary.main})`,
                                borderRadius: '50%',
                                animation: 'spin 2s linear infinite',
                                '@keyframes spin': {
                                  '0%': { transform: 'rotate(0deg)' },
                                  '100%': { transform: 'rotate(360deg)' },
                                },
                              },
                              '&::after': {
                                content: '""',
                                position: 'absolute',
                                top: -2,
                                left: -2,
                                right: -2,
                                bottom: -2,
                                bgcolor: 'background.paper',
                                borderRadius: '50%',
                                zIndex: -1,
                              },
                            }}
                          >
                            <Iconify icon="solar:document-text-bold" width={32} color="white" />
                          </Box>
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                              Generating Previews
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Loading selected page previews...
                            </Typography>
                          </Box>
                        </Box>
                      ) : (
                        <Box
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: selectedPages.size === 1 ? '1fr' : { xs: '1fr', sm: '1fr', md: '1fr 1fr' },
                            gap: { xs: 1.5, sm: 2 },
                            width: { xs: '95%', sm: '90%', md: '60%' },
                            maxWidth: '100%',
                            justifyContent: 'center',
                            margin: '0 auto',
                          }}
                        >
                          {(() => {
                            const sortedSelectedPages = Array.from(selectedPages).sort((a, b) => a - b);
                            const pagesToShow = sortedSelectedPages.length === 1
                              ? [sortedSelectedPages[0]]
                              : [sortedSelectedPages[0], sortedSelectedPages[sortedSelectedPages.length - 1]];

                            return pagesToShow.map((pageNumber, index) => {
                              const canvas = dynamicPagePreviews.get(pageNumber);
                              const isFirstPage = index === 0;
                              const isLastPage = index === 1;

                              return (
                                <Box
                                  key={pageNumber}
                                  sx={{
                                    position: 'relative',
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    bgcolor: 'background.paper',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                                    border: `2px solid ${theme.palette.primary.main}20`,
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    '&:hover': {
                                      transform: 'translateY(-4px)',
                                      boxShadow: '0 12px 48px rgba(0,0,0,0.12)',
                                      borderColor: theme.palette.primary.main,
                                    },
                                  }}
                                  onClick={() => {
                                    const newSelected = new Set(selectedPages);
                                    newSelected.delete(pageNumber);
                                    setSelectedPages(newSelected);
                                  }}
                                >
                                  <Box
                                    sx={{
                                      position: 'absolute',
                                      top: 0,
                                      left: 0,
                                      right: 0,
                                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                                      color: 'primary.contrastText',
                                      px: 2,
                                      py: 1.5,
                                      zIndex: 2,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                    }}
                                  >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                      <Box
                                        sx={{
                                          width: 20,
                                          height: 20,
                                          borderRadius: '50%',
                                          bgcolor: 'rgba(255,255,255,0.3)',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                        }}
                                      >
                                        <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.65rem' }}>
                                          {pageNumber}
                                        </Typography>
                                      </Box>
                                      <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                                        {sortedSelectedPages.length === 1 ? 'Selected Page' : isFirstPage ? 'First Selected' : 'Last Selected'}
                                      </Typography>
                                    </Box>
                                    <Box
                                      sx={{
                                        width: 16,
                                        height: 16,
                                        borderRadius: '50%',
                                        bgcolor: 'rgba(255,255,255,0.3)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      <Iconify icon="solar:check-circle-bold" width={14} color="white" />
                                    </Box>
                                  </Box>
                                  {canvas ? (
                                    <Box
                                      sx={{
                                        pt: 3,
                                        // height: 450,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'flex-start',
                                        bgcolor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
                                        position: 'relative',
                                      }}
                                    >
                                      <Box
                                        component="img"
                                        src={canvas.toDataURL()}
                                        alt={`Page ${pageNumber}`}
                                        sx={{
                                          width: '100%',
                                          maxWidth: '100%',
                                          height: 'auto',
                                          maxHeight: '100%',
                                          objectFit: 'contain',
                                          bgcolor: 'white',
                                          boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
                                          transition: 'all 0.3s ease',
                                          '&:hover': {
                                            transform: 'scale(1.02)',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                                          },
                                        }}
                                      />
                                    </Box>
                                  ) : (
                                    <Box
                                      sx={{
                                        pt: 3,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        bgcolor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
                                        // height: 300,
                                        gap: 1.5,
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          width: 50,
                                          height: 50,
                                          borderRadius: '50%',
                                          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          position: 'relative',
                                          '&::before': {
                                            content: '""',
                                            position: 'absolute',
                                            top: -2,
                                            left: -2,
                                            right: -2,
                                            bottom: -2,
                                            background: `conic-gradient(${theme.palette.primary.main}, transparent, ${theme.palette.primary.main})`,
                                            borderRadius: '50%',
                                            animation: 'spin 1.5s linear infinite',
                                          },
                                          '&::after': {
                                            content: '""',
                                            position: 'absolute',
                                            top: -1,
                                            left: -1,
                                            right: -1,
                                            bottom: -1,
                                            bgcolor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : theme.palette.grey[50],
                                            borderRadius: '50%',
                                            zIndex: -1,
                                          },
                                        }}
                                      >
                                        <Iconify icon="solar:document-text-bold" width={20} color="white" />
                                      </Box>
                                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                                        Loading page {pageNumber}...
                                      </Typography>
                                    </Box>
                                  )}

                                  {/* Remove button */}
                                  <Box
                                    sx={{
                                      position: 'absolute',
                                      top: 12,
                                      right: 12,
                                      width: 36,
                                      height: 36,
                                      borderRadius: '50%',
                                      background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      cursor: 'pointer',
                                      zIndex: 3,
                                      boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                                      border: `2px solid ${theme.palette.background.paper}`,
                                      '&:hover': {
                                        transform: 'scale(1.15)',
                                        boxShadow: '0 6px 24px rgba(0,0,0,0.3)',
                                        background: `linear-gradient(135deg, ${theme.palette.error.dark} 0%, ${theme.palette.error.main} 100%)`,
                                      },
                                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const newSelected = new Set(selectedPages);
                                      newSelected.delete(pageNumber);
                                      setSelectedPages(newSelected);
                                    }}
                                  >
                                    <Iconify icon="solar:trash-bin-minimalistic-bold" width={18} color="white" />
                                  </Box>
                                </Box>
                              );
                            });
                          })()}
                        </Box>
                      )}
                    </>
                  )}
                </Box>

                {/* Enhanced Page Range Selection */}
                <Box
                  sx={{
                    bgcolor: 'background.paper',
                    borderRadius: 3,
                    p: { xs: 2, sm: 2.5, md: 3 },
                    boxShadow: theme.palette.mode === 'dark' ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.08)',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', mb: 2, flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 1.5, sm: 0 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
                      <Box
                        sx={{
                          width: { xs: 32, sm: 36 },
                          height: { xs: 32, sm: 36 },
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                          color: 'white',
                        }}
                      >
                        <Iconify icon="solar:settings-bold-duotone" width={{ xs: 16, sm: 20 }} />
                      </Box>
                      <Box>
                        <Typography variant={{ xs: 'body1', sm: 'subtitle1' }} sx={{ fontWeight: 600, color: 'text.primary' }}>
                          Advanced Page Selection
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                          Choose pages using range input or individual selection
                        </Typography>
                      </Box>
                    </Box>

                  </Box>

                  {/* Simple Range Input */}
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    {/* Start Page */}
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{ mb: 1, fontWeight: 500, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        <Iconify icon="solar:play-bold" width={14} color={theme.palette.primary.main} />
                        Start Page
                      </Typography>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel id="start-page-label">Select Start Page</InputLabel>
                        <Select
                          labelId="start-page-label"
                          value={selectedPageRange.start || ''}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value) {
                              setSelectedPageRange(prev => ({
                                ...prev,
                                start: value,
                                end: Math.max(value, prev.end || value)
                              }));
                              // Update selected pages for visual feedback
                              const newSelected = new Set();
                              for (let i = value; i <= (selectedPageRange.end || value); i++) {
                                newSelected.add(i);
                              }
                              setSelectedPages(newSelected);
                            }
                          }}
                          label="Select Start Page"
                          sx={{
                            borderRadius: 2,
                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
                          }}
                        >
                          {Array.from({ length: pdfPreviewData?.totalPages || 0 }, (_, i) => i + 1).map((page) => (
                            <MenuItem key={page} value={page}>
                              Page {page}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>

                    {/* End Page */}
                    <Box>
                      <Typography
                        variant="body2"
                        sx={{ mb: 1, fontWeight: 500, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        <Iconify icon="solar:stop-bold" width={14} color={theme.palette.primary.main} />
                        End Page
                      </Typography>
                      <FormControl fullWidth variant="outlined">
                        <InputLabel id="end-page-label">Select End Page</InputLabel>
                        <Select
                          labelId="end-page-label"
                          value={selectedPageRange.end || ''}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value) {
                              setSelectedPageRange(prev => ({
                                ...prev,
                                end: value
                              }));
                              // Update selected pages for visual feedback
                              const newSelected = new Set();
                              for (let i = (selectedPageRange.start || 1); i <= value; i++) {
                                newSelected.add(i);
                              }
                              setSelectedPages(newSelected);
                            }
                          }}
                          label="Select End Page"
                          sx={{
                            borderRadius: 2,
                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
                          }}
                        >
                          {Array.from({ length: pdfPreviewData?.totalPages || 0 }, (_, i) => i + 1)
                            .filter(page => page >= (selectedPageRange.start || 1))
                            .map((page) => (
                              <MenuItem key={page} value={page}>
                                Page {page}
                              </MenuItem>
                            ))}
                        </Select>
                      </FormControl>
                    </Box>

                    {/* Add Range Button */}
                    <Box sx={{ display: 'flex', alignItems: 'end' }}>
                      <Button
                        variant="contained"
                        onClick={() => {
                          if (selectedPageRange.start && selectedPageRange.end) {
                            const newRange = {
                              id: Date.now(),
                              start: selectedPageRange.start,
                              end: selectedPageRange.end,
                              label: selectedPageRange.start === selectedPageRange.end
                                ? `Page ${selectedPageRange.start}`
                                : `Pages ${selectedPageRange.start}-${selectedPageRange.end}`
                            };
                            setSelectedRanges(prev => [...prev, newRange]);
                            // Reset current selection
                            setSelectedPageRange({ start: 1, end: 1 });
                            setSelectedPages(new Set());
                          }
                        }}
                        disabled={!selectedPageRange.start || !selectedPageRange.end}
                        startIcon={<Iconify icon="solar:add-circle-bold" />}
                        sx={{
                          borderRadius: 2,
                          textTransform: 'none',
                          height: '56px',
                          fontWeight: 600,
                          background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 100%)',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #5bb89c 0%, #3cc472 100%)',
                          },
                          '&:disabled': {
                            background: theme.palette.action.disabledBackground,
                            color: theme.palette.action.disabled,
                          }
                        }}
                      >
                        Add Range
                      </Button>
                    </Box>

                    {/* Skip Pages - Only show when no multiple ranges are selected */}
                    {selectedRanges.length <= 1 && (
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{ mb: 1, fontWeight: 500, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          <Iconify icon="solar:close-circle-bold" width={14} color={theme.palette.primary.main} />
                          Skip Pages
                        </Typography>
                        <TextField
                          type="text"
                          value={skipPagesInputValue}
                          placeholder="e.g., 3,5,7"
                          onFocus={() => setIsUserEditingSkipInput(true)}
                          onBlur={() => setIsUserEditingSkipInput(false)}
                          onChange={(e) => {
                            setSkipPagesInputValue(e.target.value); // Update input field immediately

                            const input = e.target.value.trim();
                            if (!input) {
                              setSkippedPages(new Set());
                              // Add back all pages in range to selected pages
                              if (selectedPageRange.start && selectedPageRange.end) {
                                const newSelected = new Set();
                                for (let i = selectedPageRange.start; i <= selectedPageRange.end; i++) {
                                  newSelected.add(i);
                                }
                                setSelectedPages(newSelected);
                              }
                              return;
                            }

                            try {
                              const skipPages = input.split(',')
                                .map(page => parseInt(page.trim()))
                                .filter(page => !isNaN(page) && page >= 1 && page <= pdfPreviewData.totalPages);

                              const newSkipped = new Set(skipPages);
                              setSkippedPages(newSkipped);

                              // Update visual feedback by removing skipped pages from selected pages
                              if (selectedPageRange.start && selectedPageRange.end) {
                                const newSelected = new Set();
                                for (let i = selectedPageRange.start; i <= selectedPageRange.end; i++) {
                                  if (!newSkipped.has(i)) {
                                    newSelected.add(i);
                                  }
                                }
                                setSelectedPages(newSelected);
                              }
                            } catch (error) {
                              // Handle parsing errors silently
                            }
                          }}
                          fullWidth
                          variant="outlined"
                          helperText="Enter page numbers to skip, separated by commas (e.g., 3,5,7)"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '&:hover fieldset': { borderColor: theme.palette.primary.main },
                              '&.Mui-focused fieldset': { borderColor: theme.palette.primary.main },
                            },
                          }}
                        />
                      </Box>
                    )}
                  </Box>

                  {/* Selected Ranges Display */}
                  {selectedRanges.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography
                        variant="body2"
                        sx={{ mb: 1.5, fontWeight: 500, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        <Iconify icon="solar:bookmark-square-bold" width={14} color={theme.palette.primary.main} />
                        Selected Page Ranges ({selectedRanges.length})
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                        {selectedRanges.map((range) => (
                          <Chip
                            key={range.id}
                            label={range.label}
                            onDelete={() => {
                              setSelectedRanges(prev => prev.filter(r => r.id !== range.id));
                            }}
                            deleteIcon={<Iconify icon="solar:close-circle-bold" width={16} />}
                            variant="filled"
                            sx={{
                              background: 'linear-gradient(135deg, #69c7aa 0%, #4ade80 100%)',
                              color: 'white',
                              fontWeight: 500,
                              '& .MuiChip-deleteIcon': {
                                color: 'rgba(255, 255, 255, 0.8)',
                                '&:hover': {
                                  color: 'white',
                                }
                              },
                              '&:hover': {
                                background: 'linear-gradient(135deg, #5bb89c 0%, #3cc472 100%)',
                              }
                            }}
                          />
                        ))}
                        {selectedRanges.length > 0 && (
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={() => setSelectedRanges([])}
                            startIcon={<Iconify icon="solar:trash-bin-minimalistic-bold" width={14} />}
                            sx={{
                              borderRadius: 2,
                              textTransform: 'none',
                              borderColor: theme.palette.error.main,
                              color: theme.palette.error.main,
                              '&:hover': {
                                borderColor: theme.palette.error.dark,
                                backgroundColor: theme.palette.error.main + '10',
                              }
                            }}
                          >
                            Clear All
                          </Button>
                        )}
                      </Box>
                    </Box>
                  )}

                  {/* Enhanced Quick Select Buttons */}
                  {/* <Box sx={{ mb: 2 }}>
                    <Typography
                      variant="body2"
                      sx={{ mb: 1.5, fontWeight: 500, color: 'text.primary', display: 'flex', alignItems: 'center', gap: 1 }}
                    >
                      <Iconify icon="solar:magic-stick-3-bold" width={14} color={theme.palette.primary.main} />
                      Smart Quick Select
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                      {[
                        {
                          label: 'All Pages',
                          icon: 'solar:document-text-bold',
                          action: () => {
                            setSelectedPageRange({ start: 1, end: pdfPreviewData.totalPages });
                            const newSelected = new Set();
                            for (let i = 1; i <= pdfPreviewData.totalPages; i++) {
                              newSelected.add(i);
                            }
                            setSelectedPages(newSelected);
                          },
                          active: selectedPages.size === pdfPreviewData.totalPages,
                          color: theme.palette.primary.main
                        },
                        {
                          label: 'First Page',
                          icon: 'solar:arrow-left-bold',
                          action: () => {
                            setSelectedPageRange({ start: 1, end: 1 });
                            setSelectedPages(new Set([1]));
                          },
                          active: selectedPages.size === 1 && selectedPages.has(1),
                          color: theme.palette.success.main
                        },
                        ...(pdfPreviewData.totalPages > 1 ? [{
                          label: 'Last Page',
                          icon: 'solar:arrow-right-bold',
                          action: () => {
                            setSelectedPageRange({ start: pdfPreviewData.totalPages, end: pdfPreviewData.totalPages });
                            setSelectedPages(new Set([pdfPreviewData.totalPages]));
                          },
                          active: selectedPages.size === 1 && selectedPages.has(pdfPreviewData.totalPages),
                          color: theme.palette.error.main
                        }] : []),
                        ...(pdfPreviewData.totalPages > 2 ? [{
                          label: 'First Half',
                          icon: 'solar:pie-chart-bold',
                          action: () => {
                            const halfPoint = Math.ceil(pdfPreviewData.totalPages / 2);
                            setSelectedPageRange({ start: 1, end: halfPoint });
                            const newSelected = new Set();
                            for (let i = 1; i <= halfPoint; i++) {
                              newSelected.add(i);
                            }
                            setSelectedPages(newSelected);
                          },
                          active: (() => {
                            const halfPoint = Math.ceil(pdfPreviewData.totalPages / 2);
                            if (selectedPages.size !== halfPoint) return false;
                            for (let i = 1; i <= halfPoint; i++) {
                              if (!selectedPages.has(i)) return false;
                            }
                            return true;
                          })(),
                          color: theme.palette.warning.main
                        }] : []),
                        // ...(pdfPreviewData.totalPages > 4 ? [{
                        //   label: 'Every 2nd',
                        //   icon: 'solar:skip-next-bold',
                        //   action: () => {
                        //     const newSelected = new Set();
                        //     for (let i = 1; i <= pdfPreviewData.totalPages; i += 2) {
                        //       newSelected.add(i);
                        //     }
                        //     setSelectedPages(newSelected);
                        //     const sortedPages = Array.from(newSelected).sort((a, b) => a - b);
                        //     setSelectedPageRange({
                        //       start: sortedPages[0],
                        //       end: sortedPages[sortedPages.length - 1]
                        //     });
                        //   },
                        //   active: (() => {
                        //     const expectedPages = Math.ceil(pdfPreviewData.totalPages / 2);
                        //     if (selectedPages.size !== expectedPages) return false;
                        //     for (let i = 1; i <= pdfPreviewData.totalPages; i += 2) {
                        //       if (!selectedPages.has(i)) return false;
                        //     }
                        //     return true;
                        //   })(),
                        //   color: theme.palette.secondary.main
                        // }] : []),
                        {
                          label: 'Clear All',
                          icon: 'solar:trash-bin-minimalistic-bold',
                          action: () => {
                            setSelectedPages(new Set());
                            setSelectedPageRange({ start: 1, end: 1 });
                          },
                          active: selectedPages.size === 0,
                          color: theme.palette.text.secondary
                        }
                      ].map((option, index) => (
                        <Button
                          key={index}
                          size="small"
                          variant={option.active ? 'contained' : 'outlined'}
                          onClick={option.action}
                          startIcon={<Iconify icon={option.icon} width={14} />}
                          sx={{
                            borderRadius: 2,
                            px: 1.5,
                            py: 0.5,
                            fontWeight: 500,
                            fontSize: '0.75rem',
                            textTransform: 'none',
                            ...(option.active ? {
                              bgcolor: option.color,
                              color: 'white',
                              boxShadow: `0 2px 8px ${option.color}40`,
                              '&:hover': {
                                bgcolor: option.color,
                                transform: 'translateY(-1px)',
                              },
                            } : {
                              borderColor: option.color,
                              color: option.color,
                              '&:hover': {
                                borderColor: option.color,
                                bgcolor: `${option.color}10`,
                              },
                            }),
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {option.label}
                        </Button>
                      ))}
                    </Box>
                  </Box> */}


                </Box>
              </Box>
            )
          )}
        </DialogContent>

        <Box
          sx={{
            p: { xs: 1.5, sm: 2 },
            bgcolor: 'background.paper',
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: { xs: 1, sm: 2 },
            flexShrink: 0,
            mt: 'auto',
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 }, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
            {/* Reset Button */}
            <Button
              onClick={() => {
                setSelectedPages(new Set([...Array(pdfPreviewData.totalPages)].map((_, i) => i + 1)));
                setSelectedPageRange({ start: 1, end: pdfPreviewData.totalPages });
                toast.info('Reset to all pages selected');
              }}
              variant="text"
              size="small"
              startIcon={<Iconify icon="solar:restart-bold" width={16} />}
              sx={{
                borderRadius: 2,
                px: { xs: 1.5, sm: 2 },
                py: 0.75,
                fontWeight: 500,
                fontSize: { xs: '0.75rem', sm: '0.8rem' },
                color: theme.palette.primary.main,
                '&:hover': {
                  bgcolor: theme.palette.primary.main + '10',
                },
              }}
            >
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Reset All</Box>
              <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>Reset</Box>
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 }, flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'flex-end' } }}>
            {/* Selected Count Badge */}
            <Box
              sx={{
                px: { xs: 1.5, sm: 2 },
                py: 0.75,
                borderRadius: 2,
                bgcolor: selectedPages.size > 0 ? theme.palette.primary.main + '10' : theme.palette.grey[100],
                border: '1px solid',
                borderColor: selectedPages.size > 0 ? theme.palette.primary.main + '30' : theme.palette.grey[300],
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                order: { xs: 3, sm: 1 },
                width: { xs: '100%', sm: 'auto' },
                justifyContent: { xs: 'center', sm: 'flex-start' },
              }}
            >
              <Iconify
                icon={selectedPages.size > 0 ? "solar:document-add-bold" : "solar:document-bold"}
                width={14}
                color={selectedPages.size > 0 ? theme.palette.primary.main : theme.palette.text.disabled}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  color: selectedPages.size > 0 ? theme.palette.primary.main : theme.palette.text.disabled,
                  fontSize: { xs: '0.7rem', sm: '0.75rem' }
                }}
              >
                {selectedPages.size} / {pdfPreviewData?.totalPages} pages selected
              </Typography>
            </Box>

            {/* Cancel Button */}
            <Button
              onClick={() => {
                setShowPdfPreviewModal(false);
                setPdfPreviewData(null);
                setPdfFirstPageCanvas(null);
                setPdfMiddlePageCanvas(null);
                setPdfLastPageCanvas(null);
                setDynamicPagePreviews(new Map());
                // Note: Don't reset selectedPages and selectedPageInfo to preserve user's selection
              }}
              variant="outlined"
              size="medium"
              sx={{
                borderRadius: 2,
                px: { xs: 2, sm: 3 },
                py: 0.75,
                fontWeight: 500,
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                borderColor: theme.palette.grey[300],
                color: theme.palette.text.secondary,
                order: { xs: 1, sm: 2 },
                flex: { xs: 1, sm: 'none' },
                '&:hover': {
                  borderColor: theme.palette.grey[400],
                  bgcolor: theme.palette.grey[50],
                },
              }}
            >
              Cancel
            </Button>

            {/* Confirm Button */}
            <Button
              onClick={() => {
                if (selectedPages.size === 0 && selectedRanges.length === 0) {
                  toast.error('Please select at least one page or add a range to proceed');
                  return;
                }

                // Handle ranges (chips) selection
                if (selectedRanges.length > 0) {
                  // Calculate total pages from ranges
                  const totalPagesFromRanges = selectedRanges.reduce((total, range) => {
                    return total + (range.end - range.start + 1);
                  }, 0);

                  setTotalPageNumber(totalPagesFromRanges);

                  // Set selected page info for ranges
                  const rangeDescriptions = selectedRanges.map(range =>
                    range.start === range.end ? `page ${range.start}` : `pages ${range.start}-${range.end}`
                  ).join(', ');
                  setSelectedPageInfo(`Selected ranges: ${rangeDescriptions} (${totalPagesFromRanges} total pages)`);

                  toast.success(`✅ Selected ${selectedRanges.length} range${selectedRanges.length > 1 ? 's' : ''} (${totalPagesFromRanges} total pages) for summary`);
                } else {
                  // Handle individual page selection
                  const pageArray = Array.from(selectedPages).sort((a, b) => a - b);
                  const pageCount = selectedPages.size;

                  // Update the page range and close modal
                  setTotalPageNumber(pageCount);
                  setSelectedPageRange({
                    start: pageArray[0],
                    end: pageArray[pageArray.length - 1]
                  });

                  // Set selected page info for display
                  let selectedInfo = '';
                  if (pageCount === 1) {
                    selectedInfo = `Page ${pageArray[0]}`;
                    toast.success(`✅ Selected page ${pageArray[0]} for summary`);
                  } else if (pageArray.length === pageArray[pageArray.length - 1] - pageArray[0] + 1) {
                    // Continuous range
                    selectedInfo = `Pages ${pageArray[0]}-${pageArray[pageArray.length - 1]} (${pageCount} pages)`;
                    toast.success(`✅ Selected pages ${pageArray[0]}-${pageArray[pageArray.length - 1]} (${pageCount} pages) for summary`);
                  } else {
                    // Non-continuous selection
                    if (pageCount <= 5) {
                      selectedInfo = `Pages ${pageArray.join(', ')} (${pageCount} pages)`;
                    } else {
                      selectedInfo = `${pageCount} custom pages selected`;
                    }
                    toast.success(`✅ Selected ${pageCount} pages for summary`);
                  }
                  setSelectedPageInfo(selectedInfo);
                }

                setShowPdfPreviewModal(false);
                setPdfPreviewData(null);
                setPdfFirstPageCanvas(null);
                setPdfMiddlePageCanvas(null);
                setPdfLastPageCanvas(null);
                setDynamicPagePreviews(new Map());
              }}
              variant="contained"
              size="medium"
              disabled={isLoadingPdfPreview || (selectedPages.size === 0 && selectedRanges.length === 0)}
              startIcon={<Iconify icon="solar:check-circle-bold" width={{ xs: 16, sm: 18 }} />}
              sx={{
                borderRadius: 2,
                px: { xs: 3, sm: 4 },
                py: 0.75,
                fontWeight: 600,
                fontSize: { xs: '0.8rem', sm: '0.875rem' },
                background: (selectedPages.size > 0 || selectedRanges.length > 0)
                  ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`
                  : theme.palette.grey[300],
                color: 'white',
                boxShadow: (selectedPages.size > 0 || selectedRanges.length > 0)
                  ? `0 4px 16px ${theme.palette.primary.main}40`
                  : 'none',
                order: { xs: 2, sm: 3 },
                flex: { xs: 1, sm: 'none' },
                '&:hover': {
                  background: (selectedPages.size > 0 || selectedRanges.length > 0)
                    ? `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`
                    : theme.palette.grey[300],
                  transform: (selectedPages.size > 0 || selectedRanges.length > 0) ? 'translateY(-1px)' : 'none',
                  boxShadow: (selectedPages.size > 0 || selectedRanges.length > 0)
                    ? `0 6px 20px ${theme.palette.primary.main}50`
                    : 'none',
                },
                '&:disabled': {
                  background: theme.palette.grey[300],
                  color: theme.palette.text.disabled,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                Confirm ({selectedRanges.length > 0 ? `${selectedRanges.length} range${selectedRanges.length > 1 ? 's' : ''}` : `${selectedPages.size} page${selectedPages.size > 1 ? 's' : ''}`})
              </Box>
              <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>Confirm</Box>
            </Button>
          </Box>
        </Box>
      </Dialog>
    </DashboardContent>
  );
};
