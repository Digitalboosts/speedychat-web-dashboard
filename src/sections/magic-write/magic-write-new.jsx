import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { useRouter } from 'src/routes/hooks';
import { useBoolean } from 'src/hooks/use-boolean';
import { PostDetailsPreview } from '../blog/post-details-preview';
import { useMemo, useEffect, useCallback, useState } from 'react';
import { Form, Field } from 'src/components/hook-form';
import ScoreIcon from '@mui/icons-material/Score';
import SpeedIcon from '@mui/icons-material/Speed';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import SpellcheckIcon from '@mui/icons-material/Spellcheck';
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import {
  ExpandMore,
  ExpandLess,
  Error,
  Warning,
  CheckCircle,
  Refresh,
  NoteAdd,
  Save,
  Assistant,
  ArrowBack,
  ViewList,
} from '@mui/icons-material';
import {
  Box,
  Stack,
  Typography,
  Divider,
  Button,
  Collapse,
  IconButton,
  Card,
  CircularProgress,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  useTheme,
  useMediaQuery,
  Fab,
  Drawer,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  editMagicWriteDoc,
  getMagicWriteLimit,
  getSingleMagicWriteDoc,
  postDifficultyText,
  postGradingText,
  postGrammarText,
  postRewritingText,
  resetMagicWriteEditor,
  saveMagicWriteDoc,
} from 'src/redux/aiToolsReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useLocation, useNavigate, useParams } from 'react-router';
import { set } from 'nprogress';

import { INFO_CONTENT } from 'src/assets/data';

import { Document, Packer, Paragraph, TextRun } from 'docx';
import { saveAs } from 'file-saver';
import { Download } from '@mui/icons-material';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { logger } from 'src/utils/logger';

// Gradient colors for each section
const GRADIENTS = {
  readability: 'linear-gradient(90deg, hsla(312, 66%, 76%, 1) 0%, hsla(234, 93%, 67%, 1) 100%)',
  stats: 'linear-gradient(90deg, hsla(200, 80%, 70%, 1) 0%, hsla(260, 80%, 70%, 1) 100%)',
  difficulty: 'linear-gradient(90deg, hsla(42, 93%, 57%, 1) 0%, hsla(358, 78%, 62%, 1) 100%)',
  grammar: 'linear-gradient(90deg, hsla(280, 84%, 41%, 1) 0%, hsla(218, 97%, 56%, 1) 100%)',
  rewrite: 'linear-gradient(90deg, hsla(136, 82%, 72%, 1) 0%, hsla(205, 84%, 36%, 1) 100%)',

  // Disabled versions (40% opacity)
  readabilityDisabled:
    'linear-gradient(90deg, hsla(312, 66%, 76%, 0.4) 0%, hsla(234, 93%, 67%, 0.4) 100%)',
  statsDisabled:
    'linear-gradient(90deg, hsla(200, 80%, 70%, 0.4) 0%, hsla(260, 80%, 70%, 0.4) 100%)',
  difficultyDisabled:
    'linear-gradient(90deg, hsla(42, 93%, 57%, 0.4) 0%, hsla(358, 78%, 62%, 0.4) 100%)',
  grammarDisabled:
    'linear-gradient(90deg, hsla(280, 84%, 41%, 0.4) 0%, hsla(218, 97%, 56%, 0.4) 100%)',
  rewriteDisabled:
    'linear-gradient(90deg, hsla(136, 82%, 72%, 0.4) 0%, hsla(205, 84%, 36%, 0.4) 100%)',
};

export function MagicWriteNew() {
  const [resetEditor, setResetEditor] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { token, allMessage, account, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  const { magicWriteDocument, magicWriteLimit } = useSelector((store) => store.AiToolsReducer);
  const { id, file_uploaded } = useParams();
  const location = useLocation();
  const preview = useBoolean();
  const navigate = useNavigate();
  const newFolder = useBoolean();
  const handleTopup = () => {
    newFolder.onTrue();
  };
  const [folderName, setFolderName] = useState('');
  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  // Add new state to track original content
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [isContentReWritten, setIsContentReWritten] = useState(false);
  const [originalContent, setOriginalContent] = useState('');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [showDifficulty, setShowDifficulty] = useState(false);
  const [showReadability, setShowReadability] = useState(false);
  const [showGrammar, setShowGrammar] = useState(false);
  const [showRewrite, setShowRewrite] = useState(false);
  const [difficultyText, setDifficultyText] = useState(null);
  const [grade, setGrade] = useState(null);
  const [fixedGrammar, setFixedGrammar] = useState(null);
  const [isCheckingScore, setIsCheckingScore] = useState(false);
  const [isCheckingDifficulty, setIsCheckingDifficulty] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);
  const [isFixingGrammar, setIsFixingGrammar] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [freeLimitUse, setFreeLimitUse] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isReload, setIsReload] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(0);
  const [processButton, setProcessButton] = useState(null);
  const [showRewriteOptionsDialog, setShowRewriteOptionsDialog] = useState(false);
  const [selectedTone, setSelectedTone] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [magicWritePrice, setMagicWritePrice] = useState(0);
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState('');
  const noDifficultOrVeryDifficult =
    difficultyText &&
    !difficultyText.categorize_dict?.some(
      (cat) =>
        cat.difficulty_level === 'Difficult to Read' ||
        cat.difficulty_level === 'Very Difficult to Read'
    );

  const [singleContent, setSingleContent] = useState({});

  logger.log('MagicWritePrice:', magicWritePrice);

  useEffect(() => {
    const magicWritePricing = allMessage
      .filter((tool) => tool.tool_name === 'Magic Write paid 100 credits')
      .map((tool) => tool.price)[0];
    setMagicWritePrice(magicWritePricing);
  }, []);
  logger.log('freeLimitUsed:', freeLimitUse);
  const [reWrittenContent, setReWrittenContent] = useState('');
  const [stats, setStats] = useState({
    letters: 0,
    characters: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: '0h 0m 0s',
  });
  // Add this state near your other state declarations
  const [difficultyFixModal, setDifficultyFixModal] = useState({
    open: false,
    sentence: '',
    categoryIndex: null,
    sentenceIndex: null,
  });
  const [fixAllModal, setFixAllModal] = useState({ open: false, sentenceCount: 0, sentences: [] });

  const url = useLocation();
  const params = new URLSearchParams(url.search);
  const fileUploaded = params.get('file_uploaded');

  logger.log('fileUpload:', fileUploaded);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md')); // md = 900px
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  const toneOptions = [
    'Formal',
    'Informal',
    'Professional',
    'Friendly',
    'Persuasive',
    'Confident',
    'Neutral',
    'Apologetic',
    'Excited',
  ];
  const styleOptions = [
    'Concise & clear (short sentences)',
    'Detailed & descriptive (longer sentences)',
    'Conversational (like talking)',
    'Academic (with advanced vocabulary)',
    'Storytelling (flowing like a story)',
    'SEO-friendly (with keywords)',
  ];
  const purposeOptions = [
    'Improve grammar & clarity',
    'Paraphrase to avoid plagiarism',
    'Simplify for easy reading',
    'Make it more engaging',
    'Change sentence structure completely',
    'Summarize to shorter text',
  ];

  // Styles
  const styles = {
    rewriteOptionDialog: {
      '& .MuiDialog-paper': {
        backgroundColor: '#fff',
        borderRadius: '16px',
        padding: '24px',
        width: '90%',
        maxWidth: '400px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      },
    },
    rewriteOptionDialogTitle: {
      fontSize: '1.375rem', // Approx 22px
      fontWeight: 600,
      color: '#111827',
      padding: 0,
    },
    rewriteOptionDialogSubtext: {
      fontSize: '1rem', // Approx 16px
      color: '#6b7280',
      marginBottom: '24px',
    },
    label: {
      fontSize: '1rem', // Approx 18px
      fontWeight: 500,
      color: '#111827',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    dropdownSelector: {
      marginBottom: '12px',
      '& .MuiOutlinedInput-root': {
        borderRadius: '8px',
        backgroundColor: '#f9fafb',
        '& fieldset': { borderColor: '#e5e7eb' },
        '&:hover fieldset': { borderColor: '#d1d5db' },
      },
      '& .MuiSelect-select': { padding: '12px 16px', color: '#374151' },
    },
    actions: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: 0,
      marginTop: '16px',
    },
    cancelButton: {
      backgroundColor: '#f3f4f6',
      color: '#374151',
      textTransform: 'none',
      padding: '8px 16px',
      borderRadius: '8px',
      '&:hover': { backgroundColor: '#e5e7eb' },
    },
    confirmButton: {
      backgroundColor: '#1e1e1e',
      color: '#fff',
      textTransform: 'none',
      padding: '8px 16px',
      borderRadius: '8px',
      '&:hover': { backgroundColor: '#059669' },
    },
    confirmButtonDisabled: {
      backgroundColor: '#6ee7b7',
      opacity: 0.7,
      color: '#fff',
      textTransform: 'none',
      padding: '8px 16px',
      borderRadius: '8px',
    },
  };

  const handleToggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const [autoRemovedSuggestions, setAutoRemovedSuggestions] = useState(new Set());

  const [expandedSuggestions, setExpandedSuggestions] = useState({});
  const [appliedCorrections, setAppliedCorrections] = useState({});
  const [expandedDifficultySuggestions, setExpandedDifficultySuggestions] = useState({});
  const [appliedDifficultyFixes, setAppliedDifficultyFixes] = useState({});
  const [infoDialog, setInfoDialog] = useState({ open: false, section: null });
  const [dismissDialog, setDismissDialog] = useState({ open: false, index: null });
  const [dismissedSuggestions, setDismissedSuggestions] = useState(new Set());
  const [dismissedDifficultySuggestions, setDismissedDifficultySuggestions] = useState(new Set());
  const [dismissDifficultyDialog, setDismissDifficultyDialog] = useState({
    open: false,
    categoryIndex: null,
    sentenceIndex: null,
  });
  const [finalSentence, setFinalSentence] = useState('');
  const [finalSentenceArray, setFinalSentenceArray] = useState([]);
  const Magic_write_free_limit = allMessage
    .filter((tool) => tool.tool_name === 'Magic_write_free_limit')
    .map((tool) => tool.price)[0];

  const handleFreeLimitUse = () => {
    setProcessButton(null);
    setFreeLimitUse(false);
  };

  logger.log('allMessage,:', allMessage);

  // Add this function after your other handlers
  const handleShowDifficultyFixModal = (sentence, categoryIndex, sentenceIndex) => {
    setDifficultyFixModal({ open: true, sentence, categoryIndex, sentenceIndex });
  };

  const handleCloseDifficultyFixModal = () => {
    setProcessButton(null);
    setDifficultyFixModal({ open: false, sentence: '', categoryIndex: null, sentenceIndex: null });
  };

  const handleConfirmDifficultyFix = () => {
    const { sentence, categoryIndex, sentenceIndex } = difficultyFixModal;
    logger.log('Fixing difficulty for:', sentence, categoryIndex, sentenceIndex);
    handleCloseDifficultyFixModal();
    handleFixDifficulty(sentence, categoryIndex, sentenceIndex);
  };
  logger.log('setDifficultyText:', difficultyText);
  logger.log('appliedDifficultyFixes:', appliedDifficultyFixes);
  const defaultValues = useMemo(() => ({ content: '' }), []);

  const methods = useForm({ mode: 'all', defaultValues });

  const {
    reset,
    watch,
    setValue,
    getValues,
    handleSubmit,
    formState: { isSubmitting, isValid },
  } = methods;

  const values = watch();
  // logger.log('value:', values);
  useEffect(() => {
    // Only set empty content if there's no uploaded PDF content
    if (!id && !magicWriteDocument?.res) {
      setValue('content', '', { shouldValidate: true, shouldDirty: true });
    }
  }, [id, setValue, magicWriteDocument?.res]);

  useEffect(() => {
    if (isContentReWritten && values.content) {
      setIsContentReWritten(false);
    }
  }, [values.content]);

  const stripHtml = useCallback((html) => {
    return html
      .replace(/<[^>]+>/g, ' ') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace non-breaking spaces with regular space
      .replace(/\s+/g, ' ') // Replace multiple spaces with a single space
      .replace(/\s+([,.!?;:])/g, '$1') // Remove space before punctuation
      .trim(); // Remove leading/trailing spaces
  }, []);

  // Function to convert HTML content to plain text and preserve formatting
  const stripHtmlAndPreserveFormatting = (html) => {
    const div = document.createElement('div');
    div.innerHTML = html;

    // Replace <br> and <p> tags with line breaks
    div.innerHTML = div.innerHTML.replace(/<br\s*\/?>/gi, '\n');
    div.innerHTML = div.innerHTML.replace(/<\/p>/gi, '\n');
    div.innerHTML = div.innerHTML.replace(/<p[^>]*>/gi, '');

    return div.textContent || div.innerText || '';
  };

  // Function to handle DOCX download
  // Enhanced download function with better formatting
  const handleDownloadDocx = async () => {
    if (!values.content || values.content.trim().length === 0) {
      toast.error('No content to download');
      return;
    }

    setDownloadLoading(true);

    try {
      // Convert HTML content to structured data
      const div = document.createElement('div');
      div.innerHTML = values.content;

      // Extract paragraphs and preserve some formatting
      const elements = div.querySelectorAll('p, h1, h2, h3, h4, h5, h6, div');
      const docElements = [];

      if (elements.length === 0) {
        // Fallback: split by line breaks
        const plainText = div.textContent || div.innerText || '';
        const paragraphs = plainText.split('\n').filter((p) => p.trim().length > 0);

        docElements.push(
          ...paragraphs.map(
            (text) =>
              new Paragraph({
                children: [new TextRun({ text: text.trim(), size: 24, font: 'Arial' })],
                spacing: { after: 200 },
              })
          )
        );
      } else {
        // Process HTML elements
        elements.forEach((element) => {
          const text = element.textContent?.trim();
          if (text && text.length > 0) {
            const tagName = element.tagName.toLowerCase();
            let fontSize = 24; // Default 12pt
            let isBold = false;

            // Adjust formatting based on element type
            switch (tagName) {
              case 'h1':
                fontSize = 32; // 16pt
                isBold = true;
                break;
              case 'h2':
                fontSize = 28; // 14pt
                isBold = true;
                break;
              case 'h3':
                fontSize = 26; // 13pt
                isBold = true;
                break;
              default:
                fontSize = 24; // 12pt
                break;
            }

            docElements.push(
              new Paragraph({
                children: [
                  new TextRun({ text: text, size: fontSize, font: 'Arial', bold: isBold }),
                ],
                spacing: { after: tagName.startsWith('h') ? 300 : 200 },
              })
            );
          }
        });
      }

      // Create document
      const doc = new Document({
        sections: [
          {
            properties: {
              page: {
                margin: {
                  top: 1440, // 1 inch
                  right: 1440, // 1 inch
                  bottom: 1440, // 1 inch
                  left: 1440, // 1 inch
                },
              },
            },
            children: docElements,
          },
        ],
      });

      // Generate and download
      const blob = await Packer.toBlob(doc);

      // Create meaningful filename
      const firstParagraph = docElements[0]?.children?.[0]?.text || 'Document';
      const cleanTitle = firstParagraph
        .substring(0, 30)
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .trim();
      const filename = `${cleanTitle || 'Magic_Write_Document'}_${new Date().toISOString().slice(0, 10)}.docx`;

      saveAs(blob, filename);
      toast.success('Document downloaded successfully!');
    } catch (error) {
      logger.error('Error generating DOCX:', error);
      toast.error('Failed to download document');
    } finally {
      setDownloadLoading(false);
    }
  };

  logger.log('grade:', grade);
  const calculateStats = useCallback(
    (input) => {
      const plainText = stripHtml(input);
      const characters = plainText.length;
      const letters = (plainText.match(/[a-zA-Z]/g) || []).length;
      const words = (plainText.match(/\b\w+\b/g) || []).length;

      // Extract sentences and store them in an array
      let sentenceMatches = plainText.match(/[^.!?]+[.!?]+/g);
      let sentenceArray;
      let sentences;
      if (sentenceMatches && sentenceMatches.length > 0) {
        sentenceArray = sentenceMatches.map((s) => s.trim());
        sentences = sentenceArray.length;
      } else {
        // Fallback: treat the whole text as one sentence if not empty
        sentenceArray = plainText.trim() ? [plainText.trim()] : [];
        sentences = sentenceArray.length;
      }

      const paragraphCountFromTags = (input.match(/<p\b[^>]*>(.*?)<\/p>/g) || []).length;
      const paragraphCountFromLines = plainText
        .split(/\n{2,}/)
        .filter((p) => p.trim().length > 0).length;
      const paragraphs = Math.max(paragraphCountFromTags, paragraphCountFromLines, 1);

      const wordsPerMinute = 250;
      const totalReadingTimeSeconds = Math.ceil((words / wordsPerMinute) * 60);
      const hours = Math.floor(totalReadingTimeSeconds / 3600);
      const minutes = Math.floor((totalReadingTimeSeconds % 3600) / 60);
      const seconds = totalReadingTimeSeconds % 60;

      setFinalSentence(sentences);
      setFinalSentenceArray(sentenceArray);

      return {
        letters,
        characters,
        words,
        sentences,
        paragraphs,
        readingTime: `${hours}h ${minutes}m ${seconds}s`,
      };
    },
    [stripHtml]
  );

  // Function to handle back navigation
  const handleGoBack = () => {
    router.back(); // This goes to the previous route in browser history
  };

  // Content change handler without auto-removal of grammar suggestions
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'content') {
        const content = value.content || '';
        setStats(calculateStats(content));

        // No auto-removal of grammar suggestions; user must fix manually

        // Check if content has changed from original
        const text = stripHtml(content);
        const hasChanged = content !== originalContent && text.length >= 10;
        setHasUnsavedChanges(hasChanged);

        logger.log('Content changed:', hasChanged);
        logger.log('Original length:', originalContent.length);
        logger.log('Current length:', content.length);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, calculateStats]);

  useEffect(() => {
    logger.log('Free limit use:', freeLimitUse);
    if (processButton === 'grammar') {
      setFreeLimitUse(true);
    } else if (processButton === 'rewrite') {
      setShowRewriteOptionsDialog(true);
    } else {
      setFreeLimitUse(false);
    }
  }, [processButton]);

  useEffect(() => {
    dispatch(resetMagicWriteEditor());
  }, [id]);

  useEffect(() => {
    if (magicWriteDocument?.res) {
      const content = magicWriteDocument.res;
      logger.log('Setting content from uploaded document:', content);

      // Add a small delay to ensure the reset effect has completed
      setTimeout(() => {
        // Use setValue with validation flags
        setValue('content', content, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });

        // For uploaded documents, this is the original content
        setOriginalContent(content);
        setHasUnsavedChanges(false);

        // Update stats
        setStats(calculateStats(content));

        // Force form validation after a short delay
        setTimeout(() => {
          methods.trigger('content');
        }, 100);
      }, 200); // Small delay to avoid conflict with reset
    }
  }, [magicWriteDocument, setValue, calculateStats, methods]);

  useEffect(() => {
    dispatch(getMagicWriteLimit(token.access));
    if (id) {
      dispatch(getSingleMagicWriteDoc({ docs_id: id }, token))
        .then((res) => {
          if (res?.data) {
            setSingleContent(res?.data?.data[0]);
            const content = res?.data?.data[0].pdf_blob_url;
            logger.log('Setting content from existing document:', content);

            // Use setValue with validation flags
            setValue('content', content, {
              shouldValidate: true,
              shouldDirty: true,
              shouldTouch: true,
            });

            // Store the original content for comparison
            setOriginalContent(content);
            setHasUnsavedChanges(false); // Reset changes flag

            // Update stats
            setStats(calculateStats(content));

            // Force form validation
            setTimeout(() => {
              methods.trigger('content');
            }, 100);
          } else {
            toast.error('Failed to load document content.');
          }
        })
        .catch((error) => {
          toast.error('Error fetching document content.');
        });
    } else {
      // For new documents, reset original content
      setOriginalContent('');
      setHasUnsavedChanges(false);
    }
  }, [id, setValue, calculateStats, methods, dispatch, token]);

  useEffect(() => {
    logger.log('Form values changed:', values);
    logger.log('Form isValid:', isValid);
    logger.log('Content length:', values.content?.length || 0);
  }, [values, isValid]);

  // Save Editor Content In Case user leaves the page
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      // Only show warning if there are unsaved changes
      if (hasUnsavedChanges) {
        event.preventDefault();
        setIsReload(true);
        setConfirmOpen(true);
      }
    };

    const handlePopState = (event) => {
      // Only show dialog if there are unsaved changes
      if (hasUnsavedChanges) {
        event.preventDefault();
        setPendingNavigation(-1); // -1 means going back
        setConfirmOpen(true);
        // Prevent the navigation
        window.history.pushState(null, null, window.location.pathname);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    // Only push state if there are unsaved changes
    if (hasUnsavedChanges) {
      window.history.pushState(null, null, window.location.pathname);
    }

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [hasUnsavedChanges]);

  useEffect(() => {
    // Only reset if navigating to new document AND there's no uploaded PDF content
    if (!id && !magicWriteDocument?.res) {
      // Reset form
      reset({ content: '' });
      setResetEditor(true);
      setTimeout(() => setResetEditor(false), 100);

      // Reset original content and changes flag
      setOriginalContent('');
      setHasUnsavedChanges(false);

      // Reset all analysis states
      setStats({
        letters: 0,
        characters: 0,
        words: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: '0h 0m 0s',
      });
      setFixedGrammar(null);
      setDifficultyText(null);
      setGrade(null);
      setReWrittenContent('');
      setFinalSentence('');
      setFinalSentenceArray([]);

      // Reset UI states
      setAutoRemovedSuggestions(new Set());
      setExpandedSuggestions({});
      setAppliedCorrections({});
      setExpandedDifficultySuggestions({});
      setAppliedDifficultyFixes({});
      setDismissedSuggestions(new Set());
      setDismissedDifficultySuggestions(new Set());

      // Reset dialog states
      setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null });
      setDifficultyFixModal({
        open: false,
        sentence: '',
        categoryIndex: null,
        sentenceIndex: null,
      });
      setFixAllModal({ open: false, sentenceCount: 0, sentences: [] });

      // Reset section visibility states
      setShowDetails(true);
      setShowDifficulty(false);
      setShowReadability(false);
      setShowGrammar(false);
      setShowRewrite(false);
      setActiveTab(0);

      // Reset loading states
      setIsCheckingScore(false);
      setIsCheckingDifficulty(false);
      setIsRewriting(false);
      setIsFixingGrammar(false);
      setFreeLimitUse(false);
      setProcessButton(null);

      // Reset dialog states
      setConfirmOpen(false);
      setIsReload(false);
      setPendingNavigation(0);
      setInfoDialog({ open: false, section: null });
      setDismissDialog({ open: false, index: null });

      logger.log('All states reset for new Magic Write document');
    }
  }, [location.pathname, id, reset, magicWriteDocument?.res]); // Add magicWriteDocument?.res to dependencies

  const handleConfirm = () => {
    if (id) {
      const valuesToSave = stripHtml(values.content);
      dispatch(editMagicWriteDoc({ response: valuesToSave, docs_id: id }, token))
        .then(() => {
          // Update original content after successful save
          setOriginalContent(values.content);
          setHasUnsavedChanges(false);

          router.push('/ai-tools/magic-write');
        })
        .catch((error) => {
          toast.error('Error saving document');
        });
    } else {
      dispatch(
        saveMagicWriteDoc(
          { text: values.content, isFileText: fileUploaded !== null ? true : false },
          token
        )
      )
        .then(() => {
          // Update original content after successful save
          setOriginalContent(values.content);
          setHasUnsavedChanges(false);

          router.push('/ai-tools/magic-write');
        })
        .catch((error) => {
          toast.error('Error saving document');
        });
    }

    setConfirmOpen(false);
    setPendingNavigation(null);
    setIsReload(false);
  };

  const handleCancel = () => {
    setProcessButton(null);
    setConfirmOpen(false);
    setPendingNavigation(null);
    setIsReload(false);
    window.history.pushState(null, null, window.location.pathname); // Prevent unwanted back navigation
  };

  const handleCheckDifficulty = useCallback(() => {
    const text = stripHtml(values.content);
    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }
    if (text.length < 10) {
      toast.error('Please enter at least 10 characters to check difficulty.');
      return;
    }
    setIsCheckingDifficulty(true);
    const payload = { text };
    dispatch(postDifficultyText(payload, token))
      .then((res) => {
        toast.success('Difficulty processed successfully!');
        setDifficultyText(res.data);
        setShowDifficulty(true);
        setActiveTab(1);
        const initialExpanded = {};
        let firstSet = false;
        res.data?.categorize_dict?.forEach((category, categoryIndex) => {
          category.sentences.forEach((_, sentenceIndex) => {
            const key = `${categoryIndex}-${sentenceIndex}`;
            initialExpanded[key] =
              !firstSet &&
              (category.difficulty_level === 'Difficult to Read' ||
                category.difficulty_level === 'Very Difficult to Read');
            if (initialExpanded[key]) firstSet = true;
          });
        });
        setExpandedDifficultySuggestions(initialExpanded);
        setDismissedDifficultySuggestions(new Set()); // Reset dismissed difficulty suggestions
      })
      .catch((error) => {
        toast.error(`Failed to process difficulty: ${error.message}`);
      })
      .finally(() => {
        setIsCheckingDifficulty(false);
      });
  }, [dispatch, token, values.content, stripHtml]);

  const handleCheckScore = useCallback(() => {
    const text = stripHtml(values.content);
    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }
    if (text.length < 10) {
      toast.error('Please enter at least 10 characters to check score.');
      return;
    }
    setIsCheckingScore(true);
    const payload = { text };
    dispatch(postGradingText(payload, token))
      .then((res) => {
        setGrade(res.data?.data || 0);
        logger.log('Grade:', res?.data?.data);
        setShowReadability(true);
        toast.success('Score processed successfully!');
      })
      .catch((error) => {
        toast.error(`Failed to grade text: ${error.message}`);
      })
      .finally(() => {
        setIsCheckingScore(false);
      });
  }, [dispatch, token, values.content, stripHtml]);

  // Reset auto-removed suggestions when grammar is re-checked
  const handleFixGrammar = useCallback(() => {
    const calculatedPrice =
      Magic_write_free_limit -
      magicWriteLimit?.daily_free_count +
      magicWriteLimit?.grammar_rewrite_paid_credits;

    // Clean the content and update the editor before grammar check
    const text = stripHtml(values.content);
    setValue('content', text, { shouldValidate: true, shouldDirty: true });

    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }
    if (!text || text.trim().length < 10) {
      toast.error('Please enter at least 10 characters to fix grammar.');
      return;
    }

    if (calculatedPrice < stats.sentences && account < magicWritePrice) {
      setShowInsufficientModal(true);
      setFreeLimitUse(false);
      // Optionally, you can trigger top-up modal here:
      // handleTopup();
      return;
    }
    if (calculatedPrice < stats.sentences && account < magicWritePrice) {
      setIsSubscriptionModalOpen(true);
      return;
    }
    setIsFixingGrammar(true);
    logger.log('Fixing grammar for text:', singleContent);
    const payload = {
      text,
      isFileText: id ? singleContent.view_flag : fileUploaded !== null ? true : false,
    };
    setFreeLimitUse(false);
    dispatch(postGrammarText(payload, token))
      .then((res) => {
        if (res?.data) {
          dispatch(getMagicWriteLimit(token.access));
          setFreeLimitUse(false);
          setFixedGrammar(res.data?.grammar_spelling_error);
          setShowGrammar(true);
          setActiveTab(2);
          const initialExpanded = {};
          res.data?.grammar_spelling_error.forEach((_, index) => {
            initialExpanded[index] = index === 0;
          });
          setExpandedSuggestions(initialExpanded);
          setAppliedCorrections({});
          setDismissedSuggestions(new Set());
          setAutoRemovedSuggestions(new Set()); // Reset auto-removed suggestions
        } else {
          toast.info('No grammar corrections needed.');
        }
      })
      .catch((error) => {
        toast.error(`Failed to fix grammar: ${error.message}`);
      })
      .finally(() => {
        setIsFixingGrammar(false);
      });
  }, [dispatch, token, values.content, stripHtml]);

  const handleApplyCorrection = useCallback(
    (index, correctedSentence) => {
      const currentContent = getValues('content');
      const grammarEntry = fixedGrammar[index];
      const updatedContent = currentContent.replace(grammarEntry.original, correctedSentence);
      setValue('content', updatedContent, { shouldValidate: true, shouldDirty: true });
      setStats(calculateStats(updatedContent));
      setAppliedCorrections((prev) => ({ ...prev, [index]: true }));
      toast.success('Correction applied successfully!');
    },
    [fixedGrammar, getValues, setValue, calculateStats]
  );

  const handleOpenDismissDialog = useCallback((index) => {
    setDismissDialog({ open: true, index });
  }, []);

  const handleCloseDismissDialog = useCallback(() => {
    setProcessButton(null);
    setDismissDialog({ open: false, index: null });
  }, []);

  const handleConfirmDismiss = useCallback(() => {
    const { index } = dismissDialog;
    setDismissedSuggestions((prev) => new Set(prev).add(index));
    setAppliedCorrections((prev) => ({ ...prev, [index]: false }));
    toast.info('Correction dismissed.');
    handleCloseDismissDialog();
  }, [dismissDialog]);

  const handleToggleExpand = useCallback((index) => {
    setExpandedSuggestions((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  const handleToggleDifficultyExpand = useCallback((key) => {
    setExpandedDifficultySuggestions((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  // Replace a sentence in the editor with rewrittenText
  function replaceSentenceInEditor(originalSentence, rewrittenText) {
    const currentContent = getValues('content');
    logger.log('currentContent:', currentContent);
    logger.log('originalSentence:', originalSentence);
    logger.log('rewrittenText:', rewrittenText);

    // Strip HTML from current content to get plain text
    const plainCurrentContent = stripHtml(currentContent);
    logger.log('plainCurrentContent:', plainCurrentContent);

    // Check if the original sentence exists in plain text
    if (plainCurrentContent.includes(originalSentence)) {
      // Create a more sophisticated replacement that preserves HTML structure
      // We'll replace the text while maintaining the HTML tags
      let updatedContent = currentContent;

      // Find the position of the sentence in plain text
      const plainTextIndex = plainCurrentContent.indexOf(originalSentence);
      if (plainTextIndex !== -1) {
        // Convert the plain text position to HTML position by counting characters
        let htmlIndex = 0;
        let plainIndex = 0;
        let insideTag = false;

        // Walk through HTML content to find the corresponding position
        while (plainIndex < plainTextIndex && htmlIndex < currentContent.length) {
          const char = currentContent[htmlIndex];
          if (char === '<') {
            insideTag = true;
          } else if (char === '>') {
            insideTag = false;
          } else if (!insideTag) {
            plainIndex++;
          }
          htmlIndex++;
        }

        // Now find the end position
        let endHtmlIndex = htmlIndex;
        let remainingLength = originalSentence.length;

        while (remainingLength > 0 && endHtmlIndex < currentContent.length) {
          const char = currentContent[endHtmlIndex];
          if (char === '<') {
            insideTag = true;
          } else if (char === '>') {
            insideTag = false;
          } else if (!insideTag) {
            remainingLength--;
          }
          endHtmlIndex++;
        }

        // Replace the content preserving HTML structure around it
        const beforeSentence = currentContent.substring(0, htmlIndex);
        const afterSentence = currentContent.substring(endHtmlIndex);
        updatedContent = beforeSentence + rewrittenText + afterSentence;
      }

      setValue('content', updatedContent, { shouldValidate: true, shouldDirty: true });
      setStats(calculateStats(updatedContent));
      logger.log('Replacement successful!');
    } else {
      logger.warn('Original sentence not found in content for replacement');
      toast.warning('Could not find the original sentence to replace.');
    }
  }

  const handleFixDifficulty = useCallback(
    (sentence, categoryIndex, sentenceIndex) => {
      const calculatedPrice =
        Magic_write_free_limit -
        magicWriteLimit?.daily_free_count +
        magicWriteLimit?.grammar_rewrite_paid_credits;
      if (!token) {
        toast.error('Authentication token is missing.');
        return;
      }
      if (!sentence || sentence.trim().length < 10) {
        toast.error('Sentence too short to rewrite.');
        return;
      }

      if (calculatedPrice < 1 && account < magicWritePrice) {
        setShowInsufficientModal(true);
        setFreeLimitUse(false);

        // Optionally, you can trigger top-up modal here:
        // handleTopup();
        return;
      }
      if (calculatedPrice < 1 && account < magicWritePrice) {
        setIsSubscriptionModalOpen(true);
        return;
      }

      setIsRewriting(true);
      toast.info('Rewriting sentence...');
      const payload = { sentence: [sentence] };
      dispatch(postRewritingText(payload, token))
        .then((res) => {
          dispatch(getMagicWriteLimit(token.access));
          logger.log('res:', res);
          const rewrittenText = res?.data?.rewrites[0]?.rewritten;
          logger.log('Rewritten Text:', rewrittenText);
          logger.log('sentence:', sentence);
          if (rewrittenText && rewrittenText !== sentence) {
            replaceSentenceInEditor(sentence, rewrittenText);
            const currentContent = getValues('content');
            const updatedContent = currentContent.replace(sentence, rewrittenText);
            logger.log('valueCheck:', values.content);
            setValue('content', updatedContent, { shouldValidate: true, shouldDirty: true });
            setStats(calculateStats(updatedContent));
            setAppliedDifficultyFixes((prev) => ({
              ...prev,
              [`${categoryIndex}-${sentenceIndex}`]: true,
            }));
            // setDifficultyText((prev) => {
            //   const updated = { ...prev };
            //   logger.log('categoryIndex:', categoryIndex);
            //   logger.log('sentenceIndex:', sentenceIndex);
            //   // Copy nested levels to preserve immutability
            //   updated.categorize_dict = [...updated.categorize_dict];
            //   updated.categorize_dict[categoryIndex] = {
            //     ...updated.categorize_dict[categoryIndex],
            //     sentences: [...updated.categorize_dict[categoryIndex].sentences],
            //   };
            //   updated.categorize_dict[categoryIndex].sentences[sentenceIndex] = rewrittenText;

            //   logger.log('updated:', updated);
            //   return updated;
            // });

            // setDifficultyText((prev) => {
            //   const updated = { ...prev };
            //   logger.log('categoryIndex:', categoryIndex);
            //   logger.log('sentenceIndex:', sentenceIndex);

            //   // Copy nested levels to preserve immutability
            //   updated.categorize_dict = [...updated.categorize_dict];
            //   updated.categorize_dict[categoryIndex] = {
            //     ...updated.categorize_dict[categoryIndex],
            //     sentences: [...updated.categorize_dict[categoryIndex].sentences],
            //   };

            //   // Replace the sentence with rewritten text
            //   updated.categorize_dict[categoryIndex].sentences[sentenceIndex] = rewrittenText;

            //   // Move the rewritten sentence to "Easy to Read" category
            //   const easyCategory = updated.categorize_dict.find(cat => cat.difficulty_level === 'Easy to Read');
            //   if (easyCategory) {
            //     // Add to easy category
            //     easyCategory.sentences = [...easyCategory.sentences, rewrittenText];

            //     // Remove from current category
            //     updated.categorize_dict[categoryIndex].sentences = updated.categorize_dict[categoryIndex].sentences.filter((_, idx) => idx !== sentenceIndex);
            //   } else {
            //     // Create Easy to Read category if it doesn't exist
            //     updated.categorize_dict.push({
            //       difficulty_level: 'Easy to Read',
            //       sentences: [rewrittenText]
            //     });

            //     // Remove from current category
            //     updated.categorize_dict[categoryIndex].sentences = updated.categorize_dict[categoryIndex].sentences.filter((_, idx) => idx !== sentenceIndex);
            //   }

            //   logger.log('updated:', updated);
            //   return updated;
            // });
            // Automatically dismiss the suggestion since it's been fixed
            setDismissedDifficultySuggestions((prev) =>
              new Set(prev).add(`${categoryIndex}-${sentenceIndex}`)
            );

            toast.success('Sentence rewritten successfully!');
          } else {
            toast.error('No changes made by the rewrite service.');
          }
        })
        .catch((error) => {
          toast.error(`Failed to rewrite sentence: ${error.message}`);
        })
        .finally(() => {
          setIsRewriting(false);
        });
    },
    [dispatch, token, getValues, setValue, calculateStats]
  );

  const handleFixAllDifficulties = useCallback(() => {
    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }

    // Get all difficult sentences that haven't been dismissed
    const difficultSentencesData =
      difficultyText?.categorize_dict
        ?.map((category, categoryIndex) => ({
          category,
          categoryIndex,
          sentences: category.sentences
            .map((sentence, sentenceIndex) => ({ sentence, sentenceIndex, categoryIndex }))
            .filter(
              ({ sentenceIndex }) =>
                !dismissedDifficultySuggestions.has(`${categoryIndex}-${sentenceIndex}`)
            ),
        }))
        .filter(
          ({ category }) =>
            category.difficulty_level === 'Difficult to Read' ||
            category.difficulty_level === 'Very Difficult to Read'
        )
        .flatMap(({ sentences }) => sentences) || [];

    const totalDifficultSentences = difficultSentencesData.length;

    if (totalDifficultSentences === 0) {
      toast.info('No difficult sentences to fix.');
      return;
    }

    // Show the limit deduction modal first
    setFixAllModal({
      open: true,
      sentenceCount: totalDifficultSentences,
      sentences: difficultSentencesData,
    });
  }, [difficultyText, dismissedDifficultySuggestions, token]);

  // Add these handlers after your other modal handlers
  const handleShowFixAllModal = () => {
    handleFixAllDifficulties();
  };

  const handleCloseFixAllModal = () => {
    setFixAllModal({ open: false, sentenceCount: 0, sentences: [] });
  };

  const handleConfirmFixAll = async () => {
    const availableFree = Math.max(0, Magic_write_free_limit - magicWriteLimit?.daily_free_count);
    const availablePaid = magicWriteLimit?.grammar_rewrite_paid_credits || 0;
    const totalAvailable = availableFree + availablePaid;
    const { sentences, sentenceCount } = fixAllModal;
    handleCloseFixAllModal();

    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }

    if (sentenceCount > totalAvailable) {
      setShowInsufficientModal(true);
      setFreeLimitUse(false);
      return;
    }

    setIsRewriting(true);
    let currentContent = getValues('content');
    let successCount = 0;
    let failureCount = 0;
    const processedSentences = new Set(); // Track which sentences were successfully processed

    try {
      // Process each sentence individually
      for (const { sentence, categoryIndex, sentenceIndex } of sentences) {
        if (sentence.trim().length < 10) {
          failureCount++;
          continue;
        }

        try {
          const payload = { sentence: [sentence] };
          const res = await dispatch(postRewritingText(payload, token));
          const rewrittenText = res?.data?.rewrites[0]?.rewritten;

          setAppliedDifficultyFixes({}); // Reset applied fixes state

          if (rewrittenText && rewrittenText !== sentence) {
            // Replace in content
            currentContent = currentContent.replace(sentence, rewrittenText);
            successCount++;

            // Track this sentence as processed
            processedSentences.add(`${categoryIndex}-${sentenceIndex}`);

            // Mark as applied
            setAppliedDifficultyFixes((prev) => ({
              ...prev,
              [`${categoryIndex}-${sentenceIndex}`]: true,
            }));
          } else {
            failureCount++;
          }
        } catch (error) {
          logger.error(`Failed to rewrite sentence: ${sentence}`, error);
          failureCount++;
        }
      }

      // Update content and stats
      setValue('content', currentContent, { shouldValidate: true, shouldDirty: true });
      setStats(calculateStats(currentContent));

      // Remove all successfully processed sentences from difficultyText
      setDifficultyText((prev) => {
        if (!prev || !prev.categorize_dict) return prev;

        const updated = { ...prev };
        updated.categorize_dict = [...updated.categorize_dict];

        // Process each category
        updated.categorize_dict = updated.categorize_dict.map((category, categoryIndex) => {
          const updatedCategory = { ...category, sentences: [...category.sentences] };

          // Remove sentences that were successfully processed (in reverse order to maintain indices)
          const sentencesToRemove = [];
          category.sentences.forEach((_, sentenceIndex) => {
            if (processedSentences.has(`${categoryIndex}-${sentenceIndex}`)) {
              sentencesToRemove.push(sentenceIndex);
            }
          });

          // Remove sentences in reverse order
          sentencesToRemove.reverse().forEach((index) => {
            updatedCategory.sentences.splice(index, 1);
          });

          return updatedCategory;
        });

        // Remove empty categories
        updated.categorize_dict = updated.categorize_dict.filter(
          (category) => category.sentences.length > 0
        );

        return updated;
      });

      // Update limits
      dispatch(getMagicWriteLimit(token.access));

      // Show success message
      if (successCount > 0) {
        toast.success(`${successCount} difficult sentences rewritten successfully!`);
      }
      if (failureCount > 0) {
        toast.warning(
          `${failureCount} sentences could not be rewritten because there were no changes in the rewritten response.`
        );
      }
    } catch (error) {
      toast.error(`Failed to rewrite sentences: ${error.message}`);
    } finally {
      setIsRewriting(false);
    }
  };

  const handleFixAllGrammar = () => {
    if (!fixedGrammar || !fixedGrammar.length) return;
    const updatedGrammar = fixedGrammar.map((item) => ({ ...item, original: item.corrected }));
    let updatedContent = stripHtml(getValues('content'));

    fixedGrammar.forEach((item, idx) => {
      updatedContent = updatedContent.replace(item.original, item.corrected);
    });

  setValue('content', updatedContent, { shouldValidate: true, shouldDirty: true });
  setStats(calculateStats(updatedContent));
  setFixedGrammar(null);
  setDismissedSuggestions(new Set());
  setAutoRemovedSuggestions(new Set());
  setIsFixingGrammar(false);
  setProcessButton(null);
  toast.success('All grammar corrections applied!');
  };

  const handleRewrite = useCallback(() => {
    const calculatedPrice =
      Magic_write_free_limit -
      magicWriteLimit?.daily_free_count +
      magicWriteLimit?.grammar_rewrite_paid_credits;
    setProcessButton(null);
    logger.log('hello');
    const sentence = stripHtml(values.content);
    if (!token) {
      toast.error('Authentication token is missing.');
      return;
    }
    if (!sentence || sentence.trim().length < 10) {
      toast.error('Please enter at least 10 characters to rewrite.');
      return;
    }
    if (calculatedPrice < stats.sentences && account < magicWritePrice) {
      setShowInsufficientModal(true);
      setFreeLimitUse(false);

      // Optionally, you can trigger top-up modal here:
      // handleTopup();
      return;
    }
    if (calculatedPrice < stats.sentences && account < magicWritePrice) {
      setIsSubscriptionModalOpen(true);
      return;
    }
    setIsRewriting(true);

    const payload = {
      sentence: finalSentenceArray,
      tone: selectedTone,
      writing_style: selectedStyle,
      purpose: selectedPurpose,
    };

    setFreeLimitUse(false);
    dispatch(postRewritingText(payload, token))
      .then((res) => {
        setIsContentReWritten(true);
        dispatch(getMagicWriteLimit(token.access));
        // Combine all rewritten texts into a paragraph
        const rewrittenText = res?.data?.rewrites?.map((item) => item.rewritten).join(' ');

        setReWrittenContent(rewrittenText);
        setValue('content', rewrittenText, { shouldValidate: true, shouldDirty: true });
        // Reset difficulty analysis and grammar suggestions since content has changed
        setDifficultyText(null);
        setFixedGrammar(null);
        setGrade(null);

        // Reset all related states
        setExpandedSuggestions({});
        setAppliedCorrections({});
        setDismissedSuggestions(new Set());
        setAutoRemovedSuggestions(new Set());
        setExpandedDifficultySuggestions({});
        setAppliedDifficultyFixes({});
        setDismissedDifficultySuggestions(new Set());

        // Reset UI states
        setShowDifficulty(false);
        setShowGrammar(false);
        setShowReadability(false);
        setActiveTab(0); // Go back to "All" tab

        // Update stats with new content
        setStats(calculateStats(rewrittenText));

        toast.success('Content rewritten successfully! You can now re-analyze the new content.');
      })
      .catch((error) => {
        toast.error(`Failed to rewrite content: ${error.message}`);
      })
      .finally(() => {
        setIsRewriting(false);
      });
  }, [dispatch, token, values.content, getValues, reset, stripHtml]);

  const handleEditAndSave = () => {
    // Only save if there are changes
    if (!hasUnsavedChanges) {
      toast.info('No changes to save.');
      return;
    }

    setSaveLoading(true);

    if (id) {
      const valuesToSave = stripHtml(values.content);
      dispatch(editMagicWriteDoc({ response: valuesToSave, docs_id: id }, token))
        .then(() => {
          toast.success('Document updated successfully!');
          // Update original content after successful save
          setOriginalContent(values.content);
          setHasUnsavedChanges(false);
          setSaveLoading(false);
          router.push('/ai-tools/magic-write');
        })
        .catch((error) => {
          toast.error('Error updating document');
          setSaveLoading(false);
        });
    } else {
      dispatch(
        saveMagicWriteDoc(
          { text: values.content, isFileText: fileUploaded !== null ? true : false },
          token
        )
      )
        .then(() => {
          toast.success('Document saved successfully!');
          // Update original content after successful save
          setOriginalContent(values.content);
          setHasUnsavedChanges(false);
          setSaveLoading(false);
          router.push('/ai-tools/magic-write');
        })
        .catch((error) => {
          toast.error('Error saving document');
          setSaveLoading(false);
        });
    }
  };

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'content') {
        const content = value.content || '';
        setStats(calculateStats(content));
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, calculateStats]);

  const onSubmit = handleSubmit(async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      preview.onFalse();
      toast.success('Create success!');
      router.push('/dashboard/post');
    } catch (error) {
      toast.error(`Error submitting post: ${error.message}`);
    }
  });

  const handleNewDocument = () => {
    // If there are unsaved changes, prompt the user
    if (hasUnsavedChanges) {
      setConfirmOpen(true);
      setPendingNavigation(1); // 1 means navigating to new document
      return;
    }

    // Navigate to new document route first (this will trigger the useEffect above)
    navigate('/ai-tools/magic-write/new');

    // Then perform immediate resets
    reset({ content: '' });
    setResetEditor(true);
    setTimeout(() => setResetEditor(false), 100);

    // Reset original content and changes flag
    setOriginalContent('');
    setHasUnsavedChanges(false);

    // Reset all other states (same as in useEffect)
    setStats({
      letters: 0,
      characters: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      readingTime: '0h 0m 0s',
    });
    setFixedGrammar(null);
    setDifficultyText(null);
    setGrade(null);
    setReWrittenContent('');
    setFinalSentence('');
    setFinalSentenceArray([]);
    setAutoRemovedSuggestions(new Set());
    setExpandedSuggestions({});
    setAppliedCorrections({});
    setExpandedDifficultySuggestions({});
    setAppliedDifficultyFixes({});
    setDismissedSuggestions(new Set());
    setDismissedDifficultySuggestions(new Set());
    setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null });
    setShowDetails(true);
    setShowDifficulty(false);
    setShowReadability(false);
    setShowGrammar(false);
    setShowRewrite(false);
    setActiveTab(0);
  };

  const handleAll = () => {
    if (hasUnsavedChanges) {
      setConfirmOpen(true);
      setPendingNavigation(1); // 1 means navigating to new document
      return;
    }

    router.push('/ai-tools/magic-write');
  };

  const easyCount =
    difficultyText?.categorize_dict
      ?.find((item) => item.difficulty_level === 'Easy to Read')
      ?.sentences?.filter(
        (_, sentenceIndex) => !dismissedDifficultySuggestions.has(`0-${sentenceIndex}`)
      )?.length || 0;
  const difficultCount =
    difficultyText?.categorize_dict
      ?.find((item) => item.difficulty_level === 'Difficult to Read')
      ?.sentences?.filter(
        (_, sentenceIndex) => !dismissedDifficultySuggestions.has(`1-${sentenceIndex}`)
      )?.length || 0;
  const veryDifficultCount =
    difficultyText?.categorize_dict
      ?.find((item) => item.difficulty_level === 'Very Difficult to Read')
      ?.sentences?.filter(
        (_, sentenceIndex) => !dismissedDifficultySuggestions.has(`2-${sentenceIndex}`)
      )?.length || 0;
  const totalSentences = easyCount + difficultCount + veryDifficultCount;

  const highlightError = (sentence, error) => {
    const { misspelled_word, misspelled_word_position } = error;
    const before = sentence.slice(0, misspelled_word_position);
    const after = sentence.slice(misspelled_word_position + misspelled_word.length);
    return (
      <>
        {before}
        <span style={{ backgroundColor: '#FFCDD2', color: '#D32F2F', fontWeight: 600 }}>
          {misspelled_word}
        </span>
        {after}
      </>
    );
  };

  // Add this function after your highlightError or utility functions
  const underlineGrammarErrors = (sentence, errors) => {
    if (!errors || errors.length === 0) return sentence;

    // Sort errors by position to avoid overlap
    const sortedErrors = [...errors].sort(
      (a, b) => a.misspelled_word_position - b.misspelled_word_position
    );

    let lastIndex = 0;
    const fragments = [];

    sortedErrors.forEach((error, idx) => {
      const { misspelled_word, misspelled_word_position, suggested_correction } = error;

      // Add text before the error
      if (misspelled_word_position > lastIndex) {
        fragments.push(sentence.slice(lastIndex, misspelled_word_position));
      }

      if (misspelled_word && misspelled_word.trim() !== '') {
        // Case 1: Regular spelling/grammar error (word exists)
        fragments.push(
          <span
            key={idx}
            style={{
              textDecoration: 'underline red',
              textUnderlineOffset: '3px',
              cursor: 'pointer',
            }}
            title={`Suggestion: ${suggested_correction}`}
          >
            {sentence.substr(misspelled_word_position, misspelled_word.length)}
          </span>
        );
        lastIndex = misspelled_word_position + misspelled_word.length;
      } else {
        // Case 2: Missing word error (misspelled_word is empty)
        // Find the next word after the missing position to highlight
        const remainingText = sentence.slice(misspelled_word_position);
        const nextWordMatch = remainingText.match(/^\s*(\S+)/);

        if (nextWordMatch) {
          const leadingSpaces = remainingText.match(/^\s*/)[0];
          const nextWord = nextWordMatch[1];
          const totalLength = leadingSpaces.length + nextWord.length;

          // Add the spaces before the word
          if (leadingSpaces) {
            fragments.push(leadingSpaces);
          }

          // Highlight the next word to indicate missing word before it
          fragments.push(
            <span
              key={idx}
              style={{
                textDecoration: 'underline orange',
                textUnderlineOffset: '3px',
                cursor: 'pointer',
                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                padding: '1px 2px',
                borderRadius: '2px',
              }}
              title={`Missing word before "${nextWord}": ${suggested_correction}`}
            >
              {nextWord}
            </span>
          );

          lastIndex = misspelled_word_position + totalLength;
        } else {
          // If no next word found, just mark the position
          fragments.push(
            <span
              key={idx}
              style={{
                display: 'inline-block',
                width: '2px',
                height: '1em',
                backgroundColor: 'orange',
                cursor: 'pointer',
                marginLeft: '1px',
                marginRight: '1px',
              }}
              title={`Missing word: ${suggested_correction}`}
            />
          );
          lastIndex = misspelled_word_position;
        }
      }
    });

    // Add any remaining text
    if (lastIndex < sentence.length) {
      fragments.push(sentence.slice(lastIndex));
    }

    return <>{fragments}</>;
  };

  const handleOpenInfoDialog = (section) => {
    setInfoDialog({ open: true, section });
  };

  const handleCloseInfoDialog = () => {
    setInfoDialog({ open: false, section: null });
  };

  const text = stripHtml(values.content);

  const isContentReady = values.content && text.length >= 10;
  logger.log('value:', values.content);

  // Update the Save Document button rendering function
  const renderSaveButton = () => (
    <Button
      variant="outlined"
      size="small"
      onClick={handleEditAndSave}
      startIcon={saveLoading ? <CircularProgress size={18} color="inherit" /> : <Save />}
      disabled={!isContentReady || saveLoading}
      sx={{
        color: hasUnsavedChanges ? 'warning.main' : 'text.secondary',
        borderColor: hasUnsavedChanges ? 'warning.main' : 'divider',
        textTransform: 'none',
        '&:hover': {
          bgcolor: hasUnsavedChanges
            ? 'warning.light'
            : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
        },
        '&:disabled': {
          color: 'text.disabled',
          borderColor: 'divider',
          backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.200',
        },
      }}
    >
      {id ? 'Update Changes' : 'Save Changes'}
    </Button>
  );

  // Add the Download button rendering function
  const renderDownloadButton = () => (
    <Button
      variant="outlined"
      size="small"
      onClick={handleDownloadDocx}
      startIcon={downloadLoading ? <CircularProgress size={18} color="inherit" /> : <Download />}
      disabled={!isContentReady || downloadLoading}
      sx={{
        color: 'primary.main',
        borderColor: 'primary.main',
        textTransform: 'none',
        '&:hover': { bgcolor: 'primary.light', color: 'white' },
        '&:disabled': {
          color: 'text.disabled',
          borderColor: 'divider',
          backgroundColor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.200',
        },
      }}
    >
      {downloadLoading ? 'Downloading...' : 'Download'}
    </Button>
  );

  const renderConfirmDialog = () => (
    <ConfirmDialog
      open={confirmOpen && hasUnsavedChanges}
      onClose={handleCancel}
      title="Unsaved Changes"
      content={
        id
          ? 'You have unsaved changes to update. Do you want to update before leaving?'
          : 'You have unsaved changes. Do you want to save before leaving?'
      }
      action={
        <Button variant="contained" color="primary" onClick={handleConfirm}>
          {id ? 'Update & Leave' : 'Save & Leave'}
        </Button>
      }
    />
  );

  const renderInfoDialog = (
    <Dialog
      open={infoDialog.open}
      onClose={handleCloseInfoDialog}
      maxWidth="sm"
      fullWidth
      aria-labelledby="info-dialog-title"
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
          boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease-in-out',
          transform: infoDialog.open ? 'scale(1)' : 'scale(0.95)',
        },
      }}
    >
      <DialogTitle
        id="info-dialog-title"
        sx={{
          bgcolor: 'transparent',
          background: GRADIENTS[infoDialog.section] || GRADIENTS.stats,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoIcon fontSize="medium" />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {INFO_CONTENT[infoDialog.section]?.title}
          </Typography>
        </Box>
        <IconButton
          onClick={handleCloseInfoDialog}
          sx={{ color: 'white' }}
          aria-label="Close dialog"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary', lineHeight: 1.6 }}>
          {INFO_CONTENT[infoDialog.section]?.description}
        </Typography>
        <Box component="ul" sx={{ pl: 2, mb: 0 }}>
          {INFO_CONTENT[infoDialog.section]?.items.map((item, index) => (
            <Typography
              key={index}
              component="li"
              variant="body2"
              sx={{
                mb: 1,
                color: 'text.primary',
                lineHeight: 1.5,
                position: 'relative',
                pl: 2,
                '&::before': {
                  content: '"•"',
                  position: 'absolute',
                  left: 0,
                  color: 'primary.main',
                },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );

  const renderDismissDialog = (
    <Dialog
      open={dismissDialog.open}
      onClose={handleCloseDismissDialog}
      maxWidth="xs"
      fullWidth
      aria-labelledby="dismiss-dialog-title"
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
          boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease-in-out',
        },
      }}
    >
      <DialogTitle
        id="dismiss-dialog-title"
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Confirm Dismiss
        </Typography>
        <IconButton
          onClick={handleCloseDismissDialog}
          sx={{ color: 'text.secondary' }}
          aria-label="Close dialog"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
          Are you sure you want to dismiss this grammar suggestion? It will no longer appear in the
          suggestions list.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2, justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          size="small"
          onClick={handleCloseDismissDialog}
          sx={{
            textTransform: 'none',
            color: 'text.secondary',
            borderColor: 'divider',
            '&:hover': {
              bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
            },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          size="small"
          onClick={handleConfirmDismiss}
          sx={{
            bgcolor: 'error.main',
            color: 'white',
            textTransform: 'none',
            '&:hover': { bgcolor: 'error.dark' },
          }}
        >
          Dismiss
        </Button>
      </DialogActions>
    </Dialog>
  );

  const renderDismissDifficultyDialog = (
    <Dialog
      open={dismissDifficultyDialog.open}
      onClose={() =>
        setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null })
      }
      maxWidth="xs"
      fullWidth
      aria-labelledby="dismiss-difficulty-dialog-title"
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
          boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease-in-out',
        },
      }}
    >
      <DialogTitle
        id="dismiss-difficulty-dialog-title"
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Confirm Dismiss
        </Typography>
        <IconButton
          onClick={() =>
            setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null })
          }
          sx={{ color: 'text.secondary' }}
          aria-label="Close dialog"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
          Are you sure you want to dismiss this difficulty suggestion? It will no longer appear in
          the suggestions list or the mapped area.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2, justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          size="small"
          onClick={() => {
            setProcessButton(null);
            setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null });
          }}
          sx={{
            textTransform: 'none',
            color: 'text.secondary',
            borderColor: 'divider',
            '&:hover': {
              bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
            },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          size="small"
          onClick={() => {
            const { categoryIndex, sentenceIndex } = dismissDifficultyDialog;
            setDismissedDifficultySuggestions((prev) =>
              new Set(prev).add(`${categoryIndex}-${sentenceIndex}`)
            );
            setAppliedDifficultyFixes((prev) => ({
              ...prev,
              [`${categoryIndex}-${sentenceIndex}`]: false,
            }));
            toast.info('Difficulty suggestion dismissed.');
            setDismissDifficultyDialog({ open: false, categoryIndex: null, sentenceIndex: null });
          }}
          sx={{
            bgcolor: 'error.main',
            color: 'white',
            textTransform: 'none',
            '&:hover': { bgcolor: 'error.dark' },
          }}
        >
          Dismiss
        </Button>
      </DialogActions>
    </Dialog>
  );

  const renderDetails = (
    <Card>
      <Stack spacing={2} sx={{ p: 2 }}>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          gap={2}
          flexWrap="wrap"
        >
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            gap={2}
            flexWrap="wrap"
          >
            <IconButton
              onClick={handleGoBack}
              sx={{ color: 'text.primary', '&:hover': { backgroundColor: 'action.hover' } }}
            >
              <ArrowBack />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Magic Write
            </Typography>
          </Box>
          {/* <Box display="flex" alignItems="center" flexWrap="wrap" gap={2}>
          
          </Box> */}

          <Box display="flex" alignItems="center" flexWrap="wrap" gap={2}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                  Daily free limit
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: false ? '#f87171' : '#42ccb4', fontWeight: 600 }}
                >
                  {`${Magic_write_free_limit - magicWriteLimit?.daily_free_count} / ${Magic_write_free_limit}`}
                </Typography>
              </Box>
              <Box
                sx={{ height: 5, backgroundColor: '#2d2d2d', borderRadius: 4, overflow: 'hidden' }}
              >
                <Box
                  sx={{
                    width: `${(Magic_write_free_limit - magicWriteLimit?.daily_free_count / Magic_write_free_limit) * 100}%`,
                    backgroundColor: false ? '#f87171' : '#42ccb4',
                    height: '100%',
                    transition: 'width 0.3s ease-in-out',
                  }}
                />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                  Paid limit
                </Typography>
                <Typography variant="body2" sx={{ color: '#f87171', fontWeight: 600 }}>
                  {magicWriteLimit?.grammar_rewrite_paid_credits}
                </Typography>
              </Box>
            </Box>
            <Button
              startIcon={<ViewList />}
              variant="contained"
              color="secondary"
              size="small"
              onClick={handleAll}
            >
              All
            </Button>
            <Button
              startIcon={<NoteAdd />}
              variant="contained"
              color="primary"
              size="small"
              onClick={handleNewDocument}
            >
              New
            </Button>
            {/* Save Document button */}
            {hasUnsavedChanges && renderSaveButton()}

            {/* Download DOCX button - NEW */}
            {renderDownloadButton()}
          </Box>
        </Box>
        <Field.Editor
          name="content"
          resetValue={resetEditor}
          difficultyData={
            difficultyText?.categorize_dict
              ?.map((category, categoryIndex) => ({
                ...category,
                sentences: category.sentences
                  .map((sentence, sentenceIndex) => ({ sentence, sentenceIndex }))
                  .filter(
                    ({ sentenceIndex }) =>
                      !dismissedDifficultySuggestions.has(`${categoryIndex}-${sentenceIndex}`)
                  )
                  .map(({ sentence }) => sentence),
              }))
              .filter((category) => category.sentences.length > 0) || []
          }
          grammarData={fixedGrammar}
          activeTab={activeTab}
          sx={{ height: 'calc(100vh - 210px)' }}
        />
      </Stack>
    </Card>
  );

  const renderReadability = (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          Readability
        </Typography>
        <Box>
          <Tooltip title="Learn more about Readability">
            <IconButton
              size="small"
              onClick={() => handleOpenInfoDialog('readability')}
              aria-label="Readability information"
              sx={{ color: 'text.secondary' }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <IconButton
            onClick={() => setShowReadability(!showReadability)}
            sx={{ color: 'text.primary' }}
          >
            {showReadability ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
      </Stack>
      <Collapse in={showReadability}>
        <Stack spacing={1}>
          {grade === null ? (
            <Button
              variant="contained"
              size="medium"
              onClick={handleCheckScore}
              disabled={isCheckingScore || !isContentReady}
              startIcon={
                isCheckingScore ? <CircularProgress size={20} color="inherit" /> : <ScoreIcon />
              }
              sx={{
                background: GRADIENTS.readability,
                color: 'white',
                fontWeight: 500,
                borderRadius: 1,
                py: 1,
                textTransform: 'none',
                '&:disabled': { background: GRADIENTS.readabilityDisabled, color: 'white' },
              }}
            >
              Check Score
            </Button>
          ) : (
            <Stack spacing={2}>
              {/* Main Grade Info with Color-coded Background */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: (() => {
                    const gradeLevel = grade?.grade_score?.grade_level || 0;
                    if (gradeLevel <= 8) return 'success.main'; // Green for easy (Primary/Middle School)
                    if (gradeLevel <= 12) return 'warning.main'; // Yellow for medium (High School)
                    return 'error.main'; // Red for difficult (College+)
                  })(),
                  background: (() => {
                    const gradeLevel = grade?.grade_score?.grade_level || 0;
                    if (gradeLevel <= 8) return 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)'; // Light green
                    if (gradeLevel <= 12)
                      return 'linear-gradient(135deg, #fffbf0 0%, #ffecb3 100%)'; // Light yellow
                    return 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)'; // Light red
                  })(),
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    color: (() => {
                      const gradeLevel = grade?.grade_score?.grade_level || 0;
                      if (gradeLevel <= 8) return 'success.dark'; // Dark green
                      if (gradeLevel <= 12) return 'warning.dark'; // Dark yellow/orange
                      return 'error.dark'; // Dark red
                    })(),
                  }}
                >
                  Grade Level: {grade?.grade_score?.grade_level}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    mb: 1,
                    color: (() => {
                      const gradeLevel = grade?.grade_score?.grade_level || 0;
                      if (gradeLevel <= 8) return 'success.dark';
                      if (gradeLevel <= 12) return 'warning.dark';
                      return 'error.dark';
                    })(),
                    fontWeight: 500,
                  }}
                >
                  <strong>Readability:</strong> {grade?.grade_score?.readability}
                </Typography>

                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  <strong>Sentiment:</strong> {grade?.sentiment}
                </Typography>

                {/* Grade Level Description with appropriate color */}
                {INFO_CONTENT.readability.gradeInfo &&
                  INFO_CONTENT.readability.gradeInfo[grade?.grade_score?.readability] && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontStyle: 'italic',
                        mt: 1,
                        p: 1,
                        borderRadius: 1,
                        bgcolor: (() => {
                          const gradeLevel = grade?.grade_score?.grade_level || 0;
                          if (gradeLevel <= 8) return 'success.lighter';
                          if (gradeLevel <= 12) return 'warning.lighter';
                          return 'error.lighter';
                        })(),
                        color: (() => {
                          const gradeLevel = grade?.grade_score?.grade_level || 0;
                          if (gradeLevel <= 8) return 'success.dark';
                          if (gradeLevel <= 12) return 'warning.dark';
                          return 'error.dark';
                        })(),
                      }}
                    >
                      💡 {INFO_CONTENT.readability.gradeInfo[grade?.grade_score?.readability]}
                    </Typography>
                  )}

                {/* Visual Grade Level Indicator */}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
                    Difficulty Level:
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {/* Grade Level Bar */}
                    <Box
                      sx={{
                        width: 150,
                        height: 8,
                        borderRadius: 4,
                        background:
                          'linear-gradient(90deg, #4caf50 0%, #4caf50 40%, #ff9800 40%, #ff9800 70%, #f44336 70%, #f44336 100%)',
                        position: 'relative',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -2,
                          left: `${Math.min((grade?.grade_score?.grade_level || 0) * 5, 95)}%`,
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: (() => {
                            const gradeLevel = grade?.grade_score?.grade_level || 0;
                            if (gradeLevel <= 8) return 'success.main';
                            if (gradeLevel <= 12) return 'warning.main';
                            return 'error.main';
                          })(),
                          border: '2px solid white',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                        }}
                      />
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: (() => {
                          const gradeLevel = grade?.grade_score?.grade_level || 0;
                          if (gradeLevel <= 8) return 'success.main';
                          if (gradeLevel <= 12) return 'warning.main';
                          return 'error.main';
                        })(),
                      }}
                    >
                      {(() => {
                        const gradeLevel = grade?.grade_score?.grade_level || 0;
                        if (gradeLevel <= 8) return 'Easy';
                        if (gradeLevel <= 12) return 'Medium';
                        return 'Difficult';
                      })()}
                    </Typography>
                  </Box>

                  {/* Grade Range Labels */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, px: 0.5 }}>
                    <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 500 }}>
                      Easy (1-8)
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'warning.main', fontWeight: 500 }}>
                      Medium (9-12)
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 500 }}>
                      Hard (13+)
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Tips Section with appropriate color */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: (() => {
                    const gradeLevel = grade?.grade_score?.grade_level || 0;
                    if (gradeLevel <= 8) return 'success.light';
                    if (gradeLevel <= 12) return 'warning.light';
                    return 'error.light';
                  })(),
                  bgcolor: (() => {
                    const gradeLevel = grade?.grade_score?.grade_level || 0;
                    if (gradeLevel <= 8) return 'success.lighter';
                    if (gradeLevel <= 12) return 'warning.lighter';
                    return 'error.lighter';
                  })(),
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    color: (() => {
                      const gradeLevel = grade?.grade_score?.grade_level || 0;
                      if (gradeLevel <= 8) return 'success.dark';
                      if (gradeLevel <= 12) return 'warning.dark';
                      return 'error.dark';
                    })(),
                  }}
                >
                  💡{' '}
                  {(() => {
                    const gradeLevel = grade?.grade_score?.grade_level || 0;
                    if (gradeLevel <= 8) return 'Great! Your content is easy to read:';
                    if (gradeLevel <= 12) return 'Good! Your content has moderate difficulty:';
                    return 'Consider simplifying - your content is challenging:';
                  })()}
                </Typography>

                {INFO_CONTENT.readability.tips &&
                  INFO_CONTENT.readability.tips.map((tip, index) => (
                    <Typography
                      key={index}
                      variant="body2"
                      sx={{
                        color: (() => {
                          const gradeLevel = grade?.grade_score?.grade_level || 0;
                          if (gradeLevel <= 8) return 'success.dark';
                          if (gradeLevel <= 12) return 'warning.dark';
                          return 'error.dark';
                        })(),
                        mb: 0.5,
                        fontSize: '0.875rem',
                        '&:before': { content: '"• "', fontWeight: 'bold' },
                      }}
                    >
                      {tip}
                    </Typography>
                  ))}
              </Box>

              {/* Refresh Button */}
              <Button
                variant="outlined"
                size="small"
                onClick={handleCheckScore}
                disabled={isCheckingScore || !isContentReady}
                startIcon={
                  isCheckingScore ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <Refresh fontSize="small" />
                  )
                }
                sx={{
                  color: 'primary.main',
                  borderColor: 'primary.main',
                  textTransform: 'none',
                  fontWeight: 500,
                  '&:hover': { bgcolor: 'primary.lighter', borderColor: 'primary.dark' },
                  '&:disabled': { color: 'text.disabled', borderColor: 'divider' },
                }}
              >
                {isCheckingScore ? 'Refreshing...' : 'Refresh Score'}
              </Button>
            </Stack>
          )}
        </Stack>
      </Collapse>
    </Stack>
  );

  const renderDetailedStats = (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          Detailed Stats
        </Typography>
        <Box>
          <Tooltip title="Learn more about Detailed Stats">
            <IconButton
              size="small"
              onClick={() => handleOpenInfoDialog('stats')}
              aria-label="Detailed Stats information"
              sx={{ color: 'text.secondary' }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <IconButton onClick={() => setShowDetails(!showDetails)} sx={{ color: 'text.primary' }}>
            {showDetails ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
      </Stack>
      <Collapse in={showDetails}>
        <Stack spacing={0.2}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Letters:</strong> {stats.letters}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Characters:</strong> {stats.characters}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Words:</strong> {stats.words}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Sentences:</strong> {stats.sentences}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Paragraphs:</strong> {stats.paragraphs}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <strong>Reading Time:</strong> {stats.readingTime}
          </Typography>
        </Stack>
      </Collapse>
    </Stack>
  );

  const renderDifficultyAnalysis = (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          Difficulty Analysis
        </Typography>
        <Box>
          <Tooltip title="Learn more about Difficulty Analysis">
            <IconButton
              size="small"
              onClick={() => handleOpenInfoDialog('difficulty')}
              aria-label="Difficulty Analysis information"
              sx={{ color: 'text.secondary' }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {activeTab !== 1 && (
            <IconButton
              onClick={() => setShowDifficulty(!showDifficulty)}
              sx={{ color: 'text.primary' }}
            >
              {showDifficulty ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          )}
        </Box>
      </Stack>
      {activeTab === 1 ? (
        <>
          {difficultyText === null && (
            <Button
              variant="contained"
              size="medium"
              onClick={handleCheckDifficulty}
              disabled={isCheckingDifficulty || !isContentReady}
              startIcon={
                isCheckingDifficulty ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <SpeedIcon />
                )
              }
              sx={{
                background: GRADIENTS.difficulty,
                color: 'white',
                fontWeight: 500,
                borderRadius: 1,
                py: 1,
                textTransform: 'none',
                '&:disabled': { background: GRADIENTS.difficultyDisabled, color: 'white' },
              }}
            >
              Check Difficulty
            </Button>
          )}
          <Stack spacing={1}>
            {difficultyText !== null && (
              <>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'error.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'error.contrastText',
                  }}
                >
                  <Error fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {veryDifficultCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is very hard to read'
                      : 'sentences are very hard to read'}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'warning.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'warning.contrastText',
                  }}
                >
                  <Warning fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {difficultCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is hard to read'
                      : 'sentences are hard to read'}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'success.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'success.contrastText',
                  }}
                >
                  <CheckCircle fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {easyCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is easy to read'
                      : 'sentences are easy to read'}
                  </Typography>
                </Box>
                {[...(difficultyText?.categorize_dict || [])]
                  .sort((a, b) => {
                    const order = {
                      'Very Difficult to Read': 0,
                      'Difficult to Read': 1,
                      'Easy to Read': 2,
                    };
                    return order[a.difficulty_level] - order[b.difficulty_level];
                  })
                  .map((category, categoryIndex) => (
                    <Box key={categoryIndex} sx={{ mt: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        {category.difficulty_level}
                      </Typography>
                      {category.sentences
                        .map((sentence, sentenceIndex) => ({ sentence, sentenceIndex }))
                        .filter(
                          ({ sentenceIndex }) =>
                            !dismissedDifficultySuggestions.has(`${categoryIndex}-${sentenceIndex}`)
                        )
                        .map(({ sentence, sentenceIndex }) => (
                          <Box
                            key={sentenceIndex}
                            sx={{
                              bgcolor: 'background.paper',
                              borderRadius: 1,
                              p: 1,
                              mb: 1,
                              transition: 'all 0.2s ease-in-out',
                              '&:hover': {
                                bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                                transform: 'translateY(-2px)',
                                boxShadow: theme.palette.mode === 'dark'
                                  ? '0 2px 4px rgba(0,0,0,0.3)'
                                  : '0 2px 4px rgba(0,0,0,0.1)',
                              },
                            }}
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              sx={{
                                cursor: 'pointer',
                                py: 0.5,
                                px: 1,
                                borderLeft: '3px solid',
                                borderColor:
                                  category.difficulty_level === 'Easy to Read'
                                    ? 'success.main'
                                    : category.difficulty_level === 'Difficult to Read'
                                      ? 'warning.main'
                                      : 'error.main',
                              }}
                              onClick={() =>
                                handleToggleDifficultyExpand(`${categoryIndex}-${sentenceIndex}`)
                              }
                            >
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 600, color: 'text.primary' }}
                              >
                                Sentence {sentenceIndex + 1}
                              </Typography>
                              <IconButton size="small">
                                {expandedDifficultySuggestions[
                                  `${categoryIndex}-${sentenceIndex}`
                                ] ? (
                                  <ExpandLess />
                                ) : (
                                  <ExpandMore />
                                )}
                              </IconButton>
                            </Stack>
                            <Collapse
                              in={
                                expandedDifficultySuggestions[`${categoryIndex}-${sentenceIndex}`]
                              }
                            >
                              <Stack spacing={1} sx={{ mt: 1 }}>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: theme.palette.mode === 'dark' ? 'text.primary' : 'text.secondary',
                                    p: 1.5,
                                    bgcolor:
                                      category.difficulty_level === 'Easy to Read'
                                        ? theme.palette.mode === 'dark'
                                          ? 'rgba(76, 175, 80, 0.25)'
                                          : '#D9FAE0'
                                        : category.difficulty_level === 'Difficult to Read'
                                          ? theme.palette.mode === 'dark'
                                            ? 'rgba(255, 152, 0, 0.25)'
                                            : '#FFF6D9'
                                          : theme.palette.mode === 'dark'
                                            ? 'rgba(244, 67, 54, 0.25)'
                                            : '#FFE8DE',
                                    borderRadius: 1,
                                    border: theme.palette.mode === 'dark' ? '1px solid' : 'none',
                                    borderColor:
                                      category.difficulty_level === 'Easy to Read'
                                        ? 'rgba(76, 175, 80, 0.4)'
                                        : category.difficulty_level === 'Difficult to Read'
                                          ? 'rgba(255, 152, 0, 0.4)'
                                          : 'rgba(244, 67, 54, 0.4)',
                                  }}
                                >
                                  {sentence.replace(/<\/?[^>]+(>|$)/g, '')}
                                </Typography>
                                {(category.difficulty_level === 'Difficult to Read' ||
                                  category.difficulty_level === 'Very Difficult to Read') && (
                                    <Stack direction="row" spacing={1}>
                                      <Button
                                        variant="contained"
                                        size="small"
                                        onClick={() => {
                                          const originalCategoryIndex =
                                            difficultyText?.categorize_dict.findIndex(
                                              (cat) =>
                                                cat.difficulty_level === category.difficulty_level
                                            );
                                          handleShowDifficultyFixModal(
                                            sentence,
                                            categoryIndex,
                                            sentenceIndex
                                          );
                                        }}
                                        disabled={
                                          isRewriting
                                          //  ||
                                          // appliedDifficultyFixes[`${categoryIndex}-${sentenceIndex}`]
                                        }
                                        sx={{
                                          bgcolor: 'success.main',
                                          color: 'white',
                                          textTransform: 'none',
                                          '&:hover': { bgcolor: 'success.dark' },
                                        }}
                                      >
                                        Fix Sentence
                                      </Button>
                                      <Button
                                        variant="outlined"
                                        size="small"
                                        onClick={() =>
                                          setDismissDifficultyDialog({
                                            open: true,
                                            categoryIndex,
                                            sentenceIndex,
                                          })
                                        }
                                        disabled={
                                          appliedDifficultyFixes[
                                          `${categoryIndex}-${sentenceIndex}`
                                          ] === false
                                        }
                                        sx={{
                                          textTransform: 'none',
                                          '&:hover': {
                                            bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
                                          },
                                        }}
                                      >
                                        Dismiss
                                      </Button>
                                    </Stack>
                                  )}
                              </Stack>
                            </Collapse>
                          </Box>
                        ))}
                    </Box>
                  ))}
                {(difficultCount > 0 || veryDifficultCount > 0) && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleShowFixAllModal} // Changed from handleFixAllDifficulties
                    disabled={isRewriting}
                    startIcon={
                      isRewriting ? (
                        <CircularProgress size={16} color="inherit" />
                      ) : (
                        <AutorenewIcon fontSize="small" />
                      )
                    }
                    sx={{
                      mt: 1,
                      bgcolor: 'primary.main',
                      color: 'white',
                      textTransform: 'none',
                      '&:hover': { bgcolor: 'primary.dark' },
                    }}
                  >
                    Fix All Difficult Sentences
                  </Button>
                )}
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleCheckDifficulty}
                  disabled={isCheckingDifficulty}
                  startIcon={
                    isCheckingDifficulty ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <Refresh fontSize="small" />
                    )
                  }
                  sx={{
                    mt: 1,
                    color: 'text.secondary',
                    borderColor: 'divider',
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
                    },
                  }}
                >
                  Refresh Difficulty
                </Button>
              </>
            )}
          </Stack>
        </>
      ) : (
        <Collapse in={showDifficulty}>
          <Stack spacing={1}>
            {difficultyText === null ? (
              <Button
                variant="contained"
                size="medium"
                onClick={handleCheckDifficulty}
                disabled={isCheckingDifficulty || !isContentReady}
                startIcon={
                  isCheckingDifficulty ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <SpeedIcon />
                  )
                }
                sx={{
                  background: GRADIENTS.difficulty,
                  color: 'white',
                  fontWeight: 500,
                  borderRadius: 1,
                  py: 1,
                  textTransform: 'none',
                  '&:disabled': { background: GRADIENTS.difficultyDisabled, color: 'white' },
                }}
              >
                Check Difficulty
              </Button>
            ) : (
              <>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'error.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'error.contrastText',
                  }}
                >
                  <Error fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {veryDifficultCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is very hard to read'
                      : 'sentences are very hard to read'}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'warning.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'warning.contrastText',
                  }}
                >
                  <Warning fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {difficultCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is hard to read'
                      : 'sentences are hard to read'}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'success.light',
                    borderRadius: 1,
                    p: 1,
                    color: 'success.contrastText',
                  }}
                >
                  <CheckCircle fontSize="small" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {easyCount} of {totalSentences}{' '}
                    {totalSentences === 1
                      ? 'sentence is easy to read'
                      : 'sentences are easy to read'}
                  </Typography>
                </Box>
                {[...(difficultyText?.categorize_dict || [])]
                  .sort((a, b) => {
                    const order = {
                      'Very Difficult to Read': 0,
                      'Difficult to Read': 1,
                      'Easy to Read': 2,
                    };
                    return order[a.difficulty_level] - order[b.difficulty_level];
                  })
                  .map((category, categoryIndex) => (
                    <Box key={categoryIndex} sx={{ mt: 2 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        {category.difficulty_level}
                      </Typography>
                      {category.sentences
                        .map((sentence, sentenceIndex) => ({ sentence, sentenceIndex }))
                        .filter(
                          ({ sentenceIndex }) =>
                            !dismissedDifficultySuggestions.has(`${categoryIndex}-${sentenceIndex}`)
                        )
                        .map(({ sentence, sentenceIndex }) => (
                          <Box
                            key={sentenceIndex}
                            sx={{
                              bgcolor: 'background.paper',
                              borderRadius: 1,
                              p: 1,
                              mb: 1,
                              transition: 'all 0.2s ease-in-out',
                              '&:hover': {
                                bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                                transform: 'translateY(-2px)',
                                boxShadow: theme.palette.mode === 'dark'
                                  ? '0 2px 4px rgba(0,0,0,0.3)'
                                  : '0 2px 4px rgba(0,0,0,0.1)',
                              },
                            }}
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              sx={{
                                cursor: 'pointer',
                                py: 0.5,
                                px: 1,
                                borderLeft: '3px solid',
                                borderColor:
                                  category.difficulty_level === 'Easy to Read'
                                    ? 'success.main'
                                    : category.difficulty_level === 'Difficult to Read'
                                      ? 'warning.main'
                                      : 'error.main',
                              }}
                              onClick={() =>
                                handleToggleDifficultyExpand(`${categoryIndex}-${sentenceIndex}`)
                              }
                            >
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 600, color: 'text.primary' }}
                              >
                                Sentence {sentenceIndex + 1}
                              </Typography>
                              <IconButton size="small">
                                {expandedDifficultySuggestions[
                                  `${categoryIndex}-${sentenceIndex}`
                                ] ? (
                                  <ExpandLess />
                                ) : (
                                  <ExpandMore />
                                )}
                              </IconButton>
                            </Stack>
                            <Collapse
                              in={
                                expandedDifficultySuggestions[`${categoryIndex}-${sentenceIndex}`]
                              }
                            >
                              <Stack spacing={1} sx={{ mt: 1 }}>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: theme.palette.mode === 'dark' ? 'text.primary' : 'text.secondary',
                                    p: 1.5,
                                    bgcolor:
                                      category.difficulty_level === 'Easy to Read'
                                        ? theme.palette.mode === 'dark'
                                          ? 'rgba(76, 175, 80, 0.25)'
                                          : '#D9FAE0'
                                        : category.difficulty_level === 'Difficult to Read'
                                          ? theme.palette.mode === 'dark'
                                            ? 'rgba(255, 152, 0, 0.25)'
                                            : '#FFF6D9'
                                          : theme.palette.mode === 'dark'
                                            ? 'rgba(244, 67, 54, 0.25)'
                                            : '#FFE8DE',
                                    borderRadius: 1,
                                    border: theme.palette.mode === 'dark' ? '1px solid' : 'none',
                                    borderColor:
                                      category.difficulty_level === 'Easy to Read'
                                        ? 'rgba(76, 175, 80, 0.4)'
                                        : category.difficulty_level === 'Difficult to Read'
                                          ? 'rgba(255, 152, 0, 0.4)'
                                          : 'rgba(244, 67, 54, 0.4)',
                                  }}
                                >
                                  {sentence.replace(/<\/?[^>]+(>|$)/g, '')}
                                </Typography>
                                {(category.difficulty_level === 'Difficult to Read' ||
                                  category.difficulty_level === 'Very Difficult to Read') && (
                                    <Stack direction="row" spacing={1}>
                                      <Button
                                        variant="contained"
                                        size="small"
                                        onClick={() =>
                                          handleShowDifficultyFixModal(
                                            sentence,
                                            categoryIndex,
                                            sentenceIndex
                                          )
                                        }
                                        disabled={
                                          isRewriting ||
                                          appliedDifficultyFixes[`${categoryIndex}-${sentenceIndex}`]
                                        }
                                        sx={{
                                          bgcolor: 'success.main',
                                          color: 'white',
                                          textTransform: 'none',
                                          '&:hover': { bgcolor: 'success.dark' },
                                        }}
                                      >
                                        Fix Sentence
                                      </Button>
                                      <Button
                                        variant="outlined"
                                        size="small"
                                        onClick={() =>
                                          setDismissDifficultyDialog({
                                            open: true,
                                            categoryIndex,
                                            sentenceIndex,
                                          })
                                        }
                                        disabled={
                                          appliedDifficultyFixes[
                                          `${categoryIndex}-${sentenceIndex}`
                                          ] === false
                                        }
                                        sx={{
                                          textTransform: 'none',
                                          '&:hover': {
                                            bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
                                          },
                                        }}
                                      >
                                        Dismiss
                                      </Button>
                                    </Stack>
                                  )}
                              </Stack>
                            </Collapse>
                          </Box>
                        ))}
                    </Box>
                  ))}
                {(difficultCount > 0 || veryDifficultCount > 0) && (
                  <Button
                    variant="contained"
                    size="small"
                    onClick={handleFixAllDifficulties}
                    disabled={isRewriting}
                    startIcon={
                      isRewriting ? (
                        <CircularProgress size={16} color="inherit" />
                      ) : (
                        <AutorenewIcon fontSize="small" />
                      )
                    }
                    sx={{
                      mt: 1,
                      bgcolor: 'primary.main',
                      color: 'white',
                      textTransform: 'none',
                      '&:hover': { bgcolor: 'primary.dark' },
                    }}
                  >
                    Fix All Difficult Sentences
                  </Button>
                )}
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleCheckDifficulty}
                  disabled={isCheckingDifficulty || noDifficultOrVeryDifficult}
                  startIcon={
                    isCheckingDifficulty ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <Refresh fontSize="small" />
                    )
                  }
                  sx={{
                    mt: 1,
                    color: 'text.secondary',
                    borderColor: 'divider',
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100'
                    },
                  }}
                >
                  Refresh Difficulty
                </Button>
              </>
            )}
          </Stack>
        </Collapse>
      )}
    </Stack>
  );

  // Enhanced renderFixGrammar function with auto-removal filtering
  const renderFixGrammar = (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          Grammar Suggestions
        </Typography>
        <Box>
          <Tooltip title="Learn more about Grammar Suggestions">
            <IconButton
              size="small"
              onClick={() => handleOpenInfoDialog('grammar')}
              aria-label="Grammar Suggestions information"
              sx={{ color: 'text.secondary' }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {activeTab !== 2 && (
            <IconButton onClick={() => setShowGrammar(!showGrammar)} sx={{ color: 'text.primary' }}>
              {showGrammar ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          )}
        </Box>
      </Stack>
      {activeTab === 2 ? (
        <>
          {fixedGrammar === null && (
            <Button
              variant="contained"
              size="medium"
              onClick={() => {
                setProcessButton('grammar');
              }}
              startIcon={
                isFixingGrammar ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <SpellcheckIcon />
                )
              }
              sx={{
                background: GRADIENTS.grammar,
                color: 'white',
                fontWeight: 500,
                borderRadius: 1,
                py: 1,
                textTransform: 'none',
                '&:hover': { bgcolor: 'secondary.dark' },
                '&:disabled': { background: GRADIENTS.grammarDisabled, color: 'white' },
              }}
              disabled={isFixingGrammar || !isContentReady}
            >
              Check Grammar
            </Button>
          )}
          {fixedGrammar &&
            fixedGrammar.some(
              (entry, index) =>
                entry.grammar_spelling_errors.length > 0 &&
                !dismissedSuggestions.has(index) &&
                !autoRemovedSuggestions.has(index)
            ) && (
              <Button
                variant="contained"
                size="small"
                onClick={handleFixAllGrammar}
                disabled={isFixingGrammar}
                startIcon={
                  isFixingGrammar ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <AutorenewIcon fontSize="small" />
                  )
                }
                sx={{
                  mb: 1,
                  bgcolor: 'primary.main',
                  color: 'white',
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'primary.dark' },
                }}
              >
                Fix All Grammar
              </Button>
            )}
          <Stack spacing={1}>
            {fixedGrammar &&
              fixedGrammar
                .map((entry, index) => ({ entry, index }))
                .filter(
                  ({ index }) =>
                    !dismissedSuggestions.has(index) && !autoRemovedSuggestions.has(index) // Filter out auto-removed suggestions
                )
                .map(
                  ({ entry, index }) =>
                    entry.grammar_spelling_errors.length > 0 && (
                      <Box
                        key={index}
                        sx={{
                          bgcolor: 'background.paper',
                          borderRadius: 1,
                          p: 1,
                          transition: 'all 0.2s ease-in-out',
                          '&:hover': {
                            bgcolor: theme.palette.mode === 'dark' ? 'grey.800' : 'grey.100',
                            transform: 'translateY(-2px)',
                            boxShadow: theme.palette.mode === 'dark'
                              ? '0 2px 4px rgba(0,0,0,0.3)'
                              : '0 2px 4px rgba(0,0,0,0.1)',
                          },
                        }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          justifyContent="space-between"
                          sx={{
                            cursor: 'pointer',
                            py: 0.5,
                            px: 1,
                            borderLeft: '3px solid',
                            borderColor: 'error.main',
                          }}
                          onClick={() => handleToggleExpand(index)}
                        >
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: 'text.primary' }}
                          >
                            Sentence {index + 1}: {entry.grammar_spelling_errors.length} error(s)
                          </Typography>
                          <IconButton size="small">
                            {expandedSuggestions[index] ? <ExpandLess /> : <ExpandMore />}
                          </IconButton>
                        </Stack>
                        <Collapse in={expandedSuggestions[index]}>
                          <Stack spacing={1} sx={{ mt: 1 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                              <strong>Original:</strong>{' '}
                              {underlineGrammarErrors(
                                entry.original,
                                entry.grammar_spelling_errors
                              )}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'success.main' }}>
                              <strong>Corrected:</strong> {entry.corrected}
                            </Typography>
                            {entry.grammar_spelling_errors.map((error, errIdx) => (
                              <Box key={errIdx} sx={{ pl: 2 }}>
                                {error.misspelled_word && error.misspelled_word.trim() !== '' ? (
                                  // Regular error case
                                  <>
                                    <Typography variant="body2" sx={{ color: 'error.main' }}>
                                      Error: "{error.misspelled_word}" at position{' '}
                                      {error.misspelled_word_position}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                      Suggestion: "{error.suggested_correction}"
                                    </Typography>
                                  </>
                                ) : (
                                  // Missing word case
                                  <>
                                    <Typography variant="body2" sx={{ color: 'warning.main' }}>
                                      Missing word at position {error.misspelled_word_position}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                      Missing word: "{error.suggested_correction}"
                                    </Typography>
                                    {(() => {
                                      const remainingText = entry.original.slice(
                                        error.misspelled_word_position
                                      );
                                      const nextWordMatch = remainingText.match(/^\s*(\S+)/);
                                      return nextWordMatch ? (
                                        <Typography
                                          variant="body2"
                                          sx={{ color: 'info.main', fontSize: '0.75rem' }}
                                        >
                                          💡 Should be inserted before: "{nextWordMatch[1]}"
                                        </Typography>
                                      ) : null;
                                    })()}
                                  </>
                                )}
                              </Box>
                            ))}
                          </Stack>
                        </Collapse>
                      </Box>
                    )
                )}
            {fixedGrammar &&
              fixedGrammar.every(
                (entry, index) =>
                  entry.grammar_spelling_errors.length === 0 ||
                  dismissedSuggestions.has(index) ||
                  autoRemovedSuggestions.has(index) // Include auto-removed in the check
              ) && (
                <Typography variant="body2" sx={{ color: 'success.main', mt: 1 }}>
                  {autoRemovedSuggestions.size > 0
                    ? `All grammar issues resolved! ${autoRemovedSuggestions.size} suggestion(s) were automatically removed.`
                    : 'No grammar issues found or all suggestions dismissed.'}
                </Typography>
              )}
          </Stack>

          {fixedGrammar && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => {
                handleFixGrammar();
              }}
              disabled={isFixingGrammar}
              startIcon={
                isFixingGrammar ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <Refresh fontSize="small" />
                )
              }
              sx={{
                mt: 1,
                color: 'text.secondary',
                borderColor: 'divider',
                textTransform: 'none',
                '&:hover': { bgcolor: 'grey.100' },
              }}
            >
              Refresh Check Grammar
            </Button>
          )}
        </>
      ) : (
        <Collapse in={showGrammar}>
          <Stack spacing={1}>
            {fixedGrammar === null ? (
              <Button
                variant="contained"
                size="medium"
                onClick={() => {
                  setProcessButton('grammar');
                }}
                disabled={isFixingGrammar || !isContentReady}
                startIcon={
                  isFixingGrammar ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <SpellcheckIcon />
                  )
                }
                sx={{
                  background: GRADIENTS.grammar,
                  color: 'white',
                  fontWeight: 500,
                  borderRadius: 1,
                  py: 1,
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'secondary.dark' },
                  '&:disabled': { background: GRADIENTS.grammarDisabled, color: 'white' },
                }}
              >
                Check Grammar
              </Button>
            ) : (
              <>
                {fixedGrammar && fixedGrammar.length > 0 && (
                  <Stack spacing={1}>
                    {fixedGrammar
                      .map((entry, index) => ({ entry, index }))
                      .filter(
                        ({ index }) =>
                          !dismissedSuggestions.has(index) && !autoRemovedSuggestions.has(index) // Filter out auto-removed suggestions
                      )
                      .map(
                        ({ entry, index }) =>
                          entry.grammar_spelling_errors.length > 0 && (
                            <Box
                              key={index}
                              sx={{
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                p: 1,
                                transition: 'all 0.2s ease-in-out',
                                '&:hover': {
                                  bgcolor: 'grey.100',
                                  transform: 'translateY(-2px)',
                                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                },
                              }}
                            >
                              <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                sx={{
                                  cursor: 'pointer',
                                  py: 0.5,
                                  px: 1,
                                  borderLeft: '3px solid',
                                  borderColor: 'error.main',
                                }}
                                onClick={() => handleToggleExpand(index)}
                              >
                                <Typography
                                  variant="body2"
                                  sx={{ fontWeight: 600, color: 'text.primary' }}
                                >
                                  Sentence {index + 1}: {entry.grammar_spelling_errors.length}{' '}
                                  error(s)
                                </Typography>
                                <IconButton size="small">
                                  {expandedSuggestions[index] ? <ExpandLess /> : <ExpandMore />}
                                </IconButton>
                              </Stack>
                              <Collapse in={expandedSuggestions[index]}>
                                <Stack spacing={1} sx={{ mt: 1 }}>
                                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                    <strong>Original:</strong>{' '}
                                    {highlightError(
                                      entry.original,
                                      entry.grammar_spelling_errors[0]
                                    )}
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: 'success.main' }}>
                                    <strong>Corrected:</strong> {entry.corrected}
                                  </Typography>
                                  {entry.grammar_spelling_errors.map((error, errIdx) => (
                                    <Box key={errIdx} sx={{ pl: 2 }}>
                                      {error.misspelled_word &&
                                        error.misspelled_word.trim() !== '' ? (
                                        // Regular error case
                                        <>
                                          <Typography variant="body2" sx={{ color: 'error.main' }}>
                                            Error: "{error.misspelled_word}" at position{' '}
                                            {error.misspelled_word_position}
                                          </Typography>
                                          <Typography
                                            variant="body2"
                                            sx={{ color: 'text.secondary' }}
                                          >
                                            Suggestion: "{error.suggested_correction}"
                                          </Typography>
                                        </>
                                      ) : (
                                        // Missing word case
                                        <>
                                          <Typography
                                            variant="body2"
                                            sx={{ color: 'warning.main' }}
                                          >
                                            Missing word at position{' '}
                                            {error.misspelled_word_position}
                                          </Typography>
                                          <Typography
                                            variant="body2"
                                            sx={{ color: 'text.secondary' }}
                                          >
                                            Missing word: "{error.suggested_correction}"
                                          </Typography>
                                          {(() => {
                                            const remainingText = entry.original.slice(
                                              error.misspelled_word_position
                                            );
                                            const nextWordMatch = remainingText.match(/^\s*(\S+)/);
                                            return nextWordMatch ? (
                                              <Typography
                                                variant="body2"
                                                sx={{ color: 'info.main', fontSize: '0.75rem' }}
                                              >
                                                💡 Should be inserted before: "{nextWordMatch[1]}"
                                              </Typography>
                                            ) : null;
                                          })()}
                                        </>
                                      )}
                                    </Box>
                                  ))}
                                </Stack>
                              </Collapse>
                            </Box>
                          )
                      )}
                  </Stack>
                )}
                {fixedGrammar &&
                  fixedGrammar.every(
                    (entry, index) =>
                      entry.grammar_spelling_errors.length === 0 ||
                      dismissedSuggestions.has(index) ||
                      autoRemovedSuggestions.has(index) // Include auto-removed in the check
                  ) && (
                    <Typography variant="body2" sx={{ color: 'success.main', mt: 1 }}>
                      {autoRemovedSuggestions.size > 0
                        ? `All grammar issues resolved! ${autoRemovedSuggestions.size} suggestion(s) were automatically removed.`
                        : 'No grammar issues found or all suggestions dismissed.'}
                    </Typography>
                  )}
              </>
            )}
          </Stack>
        </Collapse>
      )}
    </Stack>
  );

  const renderRewrite = (
    <Stack spacing={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          Rewrite Content
        </Typography>
        <Box>
          <Tooltip title="Learn more about Rewrite">
            <IconButton
              size="small"
              onClick={() => handleOpenInfoDialog('rewrite')}
              aria-label="Rewrite information"
              sx={{ color: 'text.secondary' }}
            >
              <InfoIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <IconButton onClick={() => setShowRewrite(!showRewrite)} sx={{ color: 'text.primary' }}>
            {showRewrite ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
      </Stack>
      <Collapse in={showRewrite}>
        <Stack spacing={1}>
          <Button
            variant="contained"
            size="medium"
            onClick={() => {
              logger.log('hello1');
              setProcessButton('rewrite');
            }}
            disabled={isRewriting || !isContentReady}
            p={1}
            startIcon={
              isRewriting ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <AutorenewIcon fontSize="small" />
              )
            }
            sx={{
              background: GRADIENTS.rewrite,
              color: 'white',
              fontWeight: 500,
              borderRadius: 1,
              textTransform: 'none',
              '&:hover': { background: 'secondary.dark' },
              '&:disabled': { background: GRADIENTS.rewriteDisabled, color: 'white' },
            }}
          >
            Rewrite Content
          </Button>
        </Stack>
      </Collapse>
    </Stack>
  );

  const renderAllTab = (
    <Stack spacing={1}>
      {renderReadability}
      <Divider sx={{ borderColor: 'divider' }} />
      {renderDetailedStats}
      <Divider sx={{ borderColor: 'divider' }} />
      {renderDifficultyAnalysis}
      <Divider sx={{ borderColor: 'divider' }} />
      {renderFixGrammar}
      <Divider sx={{ borderColor: 'divider' }} />
      {renderRewrite}
    </Stack>
  );

  const SidebarContent = () => (
    <>
      {renderInfoDialog}
      {renderDismissDialog}
      {renderDismissDifficultyDialog}
      <Box
        sx={{ position: 'sticky', top: 0, zIndex: 1000, bgcolor: 'background.paper', pt: 2, pb: 2 }}
      >
        {/* Close button for mobile drawer */}
        {isMobile && (
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
            <IconButton
              onClick={handleCloseDrawer}
              sx={{
                color: 'text.primary',
                bgcolor: 'grey.100',
                '&:hover': { bgcolor: 'grey.200' },
              }}
              size="small"
            >
              <ArrowBack />
            </IconButton>
          </Box>
        )}

        <Tabs
          value={activeTab}
          onChange={(event, newValue) => setActiveTab(newValue)}
          sx={{
            mb: 2,
            '& .MuiTabs-flexContainer': { display: 'flex', justifyContent: 'space-between' },
            '& .MuiTab-root': {
              flex: 1,
              maxWidth: 'none',
              textAlign: 'center',
              borderBottom: '2px solid transparent',
              '&.Mui-selected': { color: '#6200EA', borderBottom: '2px solid #6200EA' },
            },
            '& .MuiTabs-indicator': { display: 'none' },
          }}
        >
          <Tab label="All" />
          <Tab label="Difficulty" />
          <Tab label="Grammar" />
        </Tabs>
      </Box>
      {activeTab === 0 && renderAllTab}
      {activeTab === 1 && renderDifficultyAnalysis}
      {activeTab === 2 && renderFixGrammar}
    </>
  );

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', px: 2, gap: 2 }}>
      <Box sx={{ width: isMobile ? '100%' : '75%' }}>
        <Form methods={methods} onSubmit={onSubmit}>
          <Stack spacing={5} sx={{ mx: 'auto', maxWidth: { xs: '100vw', xl: '100vw' } }}>
            {renderDetails}
          </Stack>
          <PostDetailsPreview
            isValid={isValid}
            onSubmit={onSubmit}
            title={values.title || 'Untitled'}
            open={preview.value}
            content={values.content}
            onClose={preview.onFalse}
            coverUrl={null}
            isSubmitting={isSubmitting}
            description={values.description || ''}
          />
        </Form>
      </Box>

      {/* Desktop Sidebar */}
      {!isMobile && (
        <Box
          sx={{
            width: '25%',
            p: 2,
            pt: 0,
            bgcolor: 'background.paper',
            boxShadow: 3,
            borderRadius: 2,
            height: 'calc(100vh - 130px)',
            overflowY: 'auto',
            position: 'sticky',
            top: 20,
          }}
        >
          <SidebarContent />
        </Box>
      )}

      {/* Mobile Floating Action Button */}
      {isMobile && (
        <Fab
          color="primary"
          aria-label="show assist"
          onClick={handleToggleDrawer}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
            background: 'linear-gradient(135deg, #6200EA 0%, #3700B3 100%)',
            color: 'white',
            boxShadow: '0 8px 24px rgba(98, 0, 234, 0.3)',
            '&:hover': {
              background: 'linear-gradient(135deg, #3700B3 0%, #6200EA 100%)',
              transform: 'scale(1.05)',
            },
            transition: 'all 0.3s ease-in-out',
          }}
        >
          <Assistant />
        </Fab>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={handleCloseDrawer}
          sx={{
            '& .MuiDrawer-paper': {
              width: '85%',
              maxWidth: 400,
              bgcolor: 'background.paper',
              boxShadow: '-8px 0 24px rgba(0,0,0,0.2)',
            },
          }}
          ModalProps={{
            keepMounted: true, // Better mobile performance
          }}
        >
          <Box sx={{ p: 2, pt: 1, height: '100%', overflowY: 'auto' }}>
            <SidebarContent />
          </Box>
        </Drawer>
      )}

      {/* Show Assist Button Alternative (if you prefer a button instead of FAB) */}
      {/* {isMobile && (
        <Button
          variant="contained"
          onClick={handleToggleDrawer}
          startIcon={<AssistantIcon />}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
            background: 'linear-gradient(135deg, #6200EA 0%, #3700B3 100%)',
            color: 'white',
            borderRadius: 3,
            px: 2,
            py: 1,
            fontWeight: 600,
            textTransform: 'none',
            boxShadow: '0 8px 24px rgba(98, 0, 234, 0.3)',
            '&:hover': {
              background: 'linear-gradient(135deg, #3700B3 0%, #6200EA 100%)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s ease-in-out',
          }}
        >
          Show Assist
        </Button>
      )} */}

      {/* daily 30 free chat limit dialog */}
      <Dialog fullWidth maxWidth="xs" open={freeLimitUse} onClose={handleFreeLimitUse}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
          <MonetizationOnIcon color="warning" />
          {finalSentence <= Magic_write_free_limit - magicWriteLimit?.daily_free_count
            ? 'Free limit deduction alert'
            : finalSentence <=
              magicWriteLimit?.daily_free_count + magicWriteLimit?.grammar_rewrite_paid_credits
              ? 'Free + Paid limit deduction alert'
              : 'Credit Exchange Alert'}
        </DialogTitle>

        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ChatBubbleOutlineIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {finalSentence <= Magic_write_free_limit - magicWriteLimit?.daily_free_count
                ? `Your paragraph has ${finalSentence} sentences. ${finalSentence} of free limit will be deducted.`
                : finalSentence <=
                  Magic_write_free_limit -
                  magicWriteLimit?.daily_free_count +
                  magicWriteLimit?.grammar_rewrite_paid_credits
                  ? `Your paragraph has ${finalSentence} sentences. ${Magic_write_free_limit - magicWriteLimit?.daily_free_count
                  } from free limit and ${finalSentence - (Magic_write_free_limit - magicWriteLimit?.daily_free_count)
                  } from paid limit will be deducted.`
                  : (() => {
                    const addedLimits =
                      Math.ceil(
                        (finalSentence -
                          (magicWriteLimit?.grammar_rewrite_paid_credits +
                            (Magic_write_free_limit - magicWriteLimit?.daily_free_count))) /
                        100
                      ) * 100;
                    const deductedLimits = Math.ceil(
                      finalSentence -
                      (magicWriteLimit?.grammar_rewrite_paid_credits +
                        (Magic_write_free_limit - magicWriteLimit?.daily_free_count))
                    );
                    const deductedCredits = Math.ceil(addedLimits / 100) * magicWritePrice;
                    return `Your paragraph contains ${finalSentence} sentences. You have ${Magic_write_free_limit - magicWriteLimit?.daily_free_count
                      } free daily credits and ${magicWriteLimit?.grammar_rewrite_paid_credits
                      } paid credits available. ${addedLimits} limits will be added, and ${deductedLimits} limits will be used by deducting ${deductedCredits} credits. (100 limits = 4 credits)`;
                  })()}
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary">
            If number of sentence is more and free daily credit is less and there should be a chance
            that grammar sentence error will be less then also credit deduction and paid limit will
            renew.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleFreeLimitUse}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              processButton === 'grammar' ? handleFixGrammar() : handleRewrite();
            }}
            endIcon={<MonetizationOnIcon />}
            autoFocus
          >
            Confirm & Proceed
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        fullWidth
        maxWidth="xs"
        open={difficultyFixModal.open}
        onClose={handleCloseDifficultyFixModal}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
          <MonetizationOnIcon color="warning" />
          Rewrite Limit Deduction Alert
        </DialogTitle>

        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <AutorenewIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {magicWriteLimit?.daily_free_count > 0
                ? `1 sentence will be rewritten. 1 from your daily free limit will be deducted.`
                : magicWriteLimit?.grammar_rewrite_paid_credits > 0
                  ? `1 sentence will be rewritten. 1 from your paid credits will be deducted.`
                  : `You don't have enough credits to rewrite this sentence. Please purchase more credits.`}
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Current limits:
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Daily free limit: {Magic_write_free_limit - magicWriteLimit?.daily_free_count} /{' '}
              {Magic_write_free_limit}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Paid credits: {magicWriteLimit?.grammar_rewrite_paid_credits}
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary">
            If number of sentence is more and free daily credit is less and there should be a chance
            that grammar sentence error will be less then also credit deduction and paid limit will
            renew.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseDifficultyFixModal}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmDifficultyFix}
            endIcon={<MonetizationOnIcon />}
            disabled={
              magicWriteLimit?.daily_free_count === 0 &&
              magicWriteLimit?.grammar_rewrite_paid_credits === 0
            }
            autoFocus
          >
            Confirm & Rewrite
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog fullWidth maxWidth="xs" open={fixAllModal.open} onClose={handleCloseFixAllModal}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
          <MonetizationOnIcon color="warning" />
          Bulk Rewrite Limit Deduction Alert
        </DialogTitle>

        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <AutorenewIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {`${fixAllModal.sentenceCount} difficult sentences will be rewritten.`}
            </Typography>
          </Box>

          <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              <strong>Limit Deduction:</strong>
            </Typography>

            {(() => {
              const availableFree = Math.max(
                0,
                Magic_write_free_limit - magicWriteLimit?.daily_free_count
              );
              const availablePaid = magicWriteLimit?.grammar_rewrite_paid_credits || 0;
              const totalAvailable = availableFree + availablePaid;
              const needed = fixAllModal.sentenceCount;

              if (needed <= availableFree) {
                return (
                  <Typography variant="body2" sx={{ color: 'success.main' }}>
                    • {needed} from daily free limit
                  </Typography>
                );
              } else if (needed <= totalAvailable) {
                const fromPaid = needed - availableFree;
                return (
                  <>
                    <Typography variant="body2" sx={{ color: 'warning.main' }}>
                      • {availableFree} from daily free limit
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'error.main' }}>
                      • {fromPaid} from paid credits
                    </Typography>
                  </>
                );
              } else {
                return (
                  <Typography variant="body2" sx={{ color: 'error.main' }}>
                    ⚠️ Insufficient credits! You need {needed} but only have {totalAvailable}{' '}
                    available.
                  </Typography>
                );
              }
            })()}
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Current limits:
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Daily free limit:{' '}
              {Math.max(0, Magic_write_free_limit - magicWriteLimit?.daily_free_count)} /{' '}
              {Magic_write_free_limit}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Paid credits: {magicWriteLimit?.grammar_rewrite_paid_credits || 0}
            </Typography>
          </Box>

          <Typography variant="caption" color="text.secondary">
            If number of sentence is more and free daily credit is less and there should be a chance
            that grammar sentence error will be less then also credit deduction and paid limit will
            renew.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleCloseFixAllModal}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmFixAll}
            endIcon={<MonetizationOnIcon />}
            disabled={(() => {
              const availableFree = Math.max(
                0,
                Magic_write_free_limit - magicWriteLimit?.daily_free_count
              );
              const availablePaid = magicWriteLimit?.grammar_rewrite_paid_credits || 0;
              const totalAvailable = availableFree + availablePaid;
              return fixAllModal.sentenceCount > totalAvailable;
            })()}
            autoFocus
          >
            Confirm & Rewrite All
          </Button>
        </DialogActions>
      </Dialog>

      {/* Rewrite Option Modal */}

      <Dialog
        open={showRewriteOptionsDialog}
        onClose={() => {
          setProcessButton(null);
          setShowRewriteOptionsDialog(false);
        }}
        aria-labelledby="rewrite-options-dialog"
        sx={styles.rewriteOptionDialog}
      >
        <DialogTitle sx={styles.rewriteOptionDialogTitle}>Rewrite Options</DialogTitle>
        <DialogContent sx={{ padding: 0 }}>
          <Typography sx={styles.rewriteOptionDialogSubtext}>
            Enhance your content with AI. Rewrite for clarity, tone, and style in one click.
          </Typography>

          {/* Tone / Emotion */}
          <Typography sx={styles.label}>🎨 Tone / Emotion</Typography>
          <FormControl fullWidth sx={styles.dropdownSelector}>
            <InputLabel>Select Tone / Emotion</InputLabel>
            <Select
              value={selectedTone}
              onChange={(e) => setSelectedTone(e.target.value)}
              label="Select Tone / Emotion"
            >
              <MenuItem value="">Select Tone / Emotion</MenuItem>
              {toneOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Writing Style */}
          <Typography sx={styles.label}>✍️ Writing Style</Typography>
          <FormControl fullWidth sx={styles.dropdownSelector}>
            <InputLabel>Select Writing Style</InputLabel>
            <Select
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              label="Select Writing Style"
            >
              <MenuItem value="">Select Writing Style</MenuItem>
              {styleOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Purpose / Intent */}
          <Typography sx={styles.label}>📜 Purpose / Intent</Typography>
          <FormControl fullWidth sx={styles.dropdownSelector}>
            <InputLabel>Select Purpose / Intent</InputLabel>
            <Select
              value={selectedPurpose}
              onChange={(e) => setSelectedPurpose(e.target.value)}
              label="Select Purpose / Intent"
            >
              <MenuItem value="">Select Purpose / Intent</MenuItem>
              {purposeOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={styles.actions}>
          <Button
            sx={styles.cancelButton}
            onClick={() => {
              setProcessButton(null);
              setShowRewriteOptionsDialog(false);
            }}
          >
            Cancel
          </Button>
          <Button
            sx={styles.confirmButton}
            onClick={() => {
              setShowRewriteOptionsDialog(false);
              setFreeLimitUse(true);
            }}
          >
            Proceed
          </Button>
        </DialogActions>
      </Dialog>
      {/* Confirm Dialog */}
      {renderConfirmDialog()}

      <InsufficientCreditsDialog
        open={showInsufficientModal}
        onClose={() => setShowInsufficientModal(false)}
      />
    </Box>
  );
}
