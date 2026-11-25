/* eslint-disable react/no-unescaped-entities */
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
// import { useTheme } from '@emotion/react';
import { formatDate } from '@fullcalendar/core';
import { useParams, useLocation, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';

import { LoadingButton } from '@mui/lab';
import { Box, Stack, CardHeader, Typography, IconButton, Card } from '@mui/material';
import {
  useTheme,
  useMediaQuery,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { LoadingOverlay } from 'src/components/loading-screen/loading-overlay';
import { aiAssistant } from 'src/_mock/assets';
import { PRODUCT_PUBLISH_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { makeHumanizedContent, textToPdf } from 'src/redux/aiToolsReducer/action';
import { saveAiContent, createAiContent } from 'src/redux/aiAssistantReducer/action';

import { Form, Field } from 'src/components/hook-form';
import { SelectField } from 'src/components/select-field/SelectField';

import { ProductDetailsSkeleton } from '../product-skeleton';
import { ProductDetailsToolbar } from '../product-details-toolbar';
import {
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { getAllAITools } from 'src/redux/aiChatReducer/action';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Include the styles
import { LoadingScreen } from 'src/components/loading-screen';
import { Iconify } from 'src/components/iconify';
import AuthModal from 'src/components/authModal/authModal';
import { FileManagerNewFolderDialog } from 'src/sections/file-manager/file-manager-new-folder-dialog';
// ICONS
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { marked } from 'marked';
import { useRouter } from 'src/routes/hooks';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { logger } from 'src/utils/logger';
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export function ProductDetailsView({ product, error, loading, slug }) {
  const [publish, setPublish] = useState('');
  const [output, setOutput] = useState('');
  const [formData, setFormData] = useState({});
  const [downloadBtnText, setDownloadBtnText] = useState('');
  const [finalContent, setFinalContent] = useState('');
  const [value, setValue] = useState('');
  const [disable, setDisable] = useState('');
  const [dailyLimit, setDailyLimit] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [deductionAmount, setDeductionAmount] = useState(0);
  const { allAIAssistantList } = useSelector((store) => store.AiAssistantReducer);
  const [dailyFreeLimitCount, setDailyFreeLimitCount] = useState();
  const { allMessage, token, transactionHistory, activeSubscription, user } = useSelector(
    (store) => store.AuthReducer
  );
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
  const [requiredCredits, setRequiredCredits] = useState(0);
  const [responseReceived, setResponseReceived] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const amount = useSelector((store) => store.AuthReducer.account);
  const DAILY_FREE_AI_ASSISTANT_LIMIT = allMessage.find(
    (tool) => tool.tool_name === 'DAILY_FREE_AI_ASSISTANT_LIMIT' && tool.status === 'active'
  );
  const [humanizedContent, setHumanizedContent] = useState(null);
  const [showHumanizedContent, setShowHumanizedContent] = useState(false);
  const [humanizeLoading, setHumanizeLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const newFolder = useBoolean();
  const [folderName, setFolderName] = useState('');
  const [selectedModelObject, setSlectedModelObject] = useState({});
  const [aiSwitchToPaid, setAiSwitchToPaid] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);

  logger.log('token:', token);
  logger.log('activeSubscription:', activeSubscription);
  logger.log('allMessageL', allMessage);

  const router = useRouter();

  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'AiAssistance')
    .map((tool) => tool.price)[0];
  const humanizePrice = allMessage
    .filter((tool) => tool.tool_name === 'Humanize Content')
    .map((tool) => tool.price)[0];

  const { isAuth } = useSelector((store) => store.AuthReducer);

  // logger.log('finalContent:', finalContent);
  logger.log('output:', output);
  // logger.log('allAIAssistantList:', allAIAssistantList);
  // logger.log('value:', showHumanizedContent ? humanizedContent : value);
  // logger.log('humanizedContent:', humanizedContent);

  useEffect(() => {
    if (showHumanizedContent) {
      setValue(humanizedContent);
    } else {
      setValue(output);
    }
  }, [showHumanizedContent, humanizedContent, output]);

  const { _id } = useParams();
  const confirm = useBoolean();
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Reset editor content when the route changes
  useEffect(() => {
    // Clear the editor output and editor value when navigating to a different route
    setOutput('');
    setValue('');
    setFinalContent('');
    // Reset humanize-related state as well
    setShowHumanizedContent(false);
    setHumanizedContent(null);
    setHumanizeLoading(false);
    setResponseReceived(false);
  }, [location.pathname]);

  // logger.log('allMessage:', allMessage);

  function filterTransactions(transactions) {
    const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

    const totalNumberOfTransactions = transactions
      .filter((transaction) => {
        const transactionDate = new Date(transaction.timestamp);
        if (isNaN(transactionDate)) {
          return false; // Skip invalid dates
        }
        const formattedTransactionDate = transactionDate.toISOString().split('T')[0]; // Extract the date part of the transaction date
        return formattedTransactionDate === today;
      })
      .filter((transaction) => transaction.transaction_type === 'Debited from')
      .filter((transaction) => transaction.reason.includes('AI Assistant'))
      .filter((transaction) => transaction.amount === '0.00');
    setDailyFreeLimitCount(totalNumberOfTransactions.length);
    const dailyLimitExceeded =
      totalNumberOfTransactions.length == DAILY_FREE_AI_ASSISTANT_LIMIT?.price;

    setDailyLimit(dailyLimitExceeded);
    return dailyLimitExceeded;
  }

  useEffect(() => {
    filterTransactions(transactionHistory);
  }, [transactionHistory]);
  // useEffect(() => {
  //   // Clear the state when the location changes
  //   humanizedContent("");
  // }, [location]);

  const handleTopup = () => {
    newFolder.onTrue();
  };

  const handleAiAssistant = (e) => {
    e.preventDefault();
    // logger.log('123:', dailyLimit, selectedModelObject.isFree == true);
    if (dailyLimit && selectedModelObject.isFree == true) {
      // logger.log('inside');
      setAiSwitchToPaid(true);
      return;
    }
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    const amountToDeduct = price !== 0 ? (price < amount ? price : amount) : 0;
    console.log('amountToDeduct:', amountToDeduct);
    if (!activeSubscription || !activeSubscription.is_active) {
      if (reward_balance < amountToDeduct) {
        setIsSubscriptionModalOpen(true);
        return false;
      }
    }
    setDeductionAmount(amountToDeduct);
    if (amountToDeduct <= amount) {
      setShowDialog(true); // Show the dialog before submitting
    }
  };
  const handleDialogConfirm = () => {
    if (!activeSubscription?.is_active && !selectedModelObject.isFree && price > amount) {
      setShowDialog(false);
      setIsSubscriptionModalOpen(true);
    } else if (activeSubscription?.is_active && !selectedModelObject.isFree && price > amount) {
      setShowDialog(false);
      handleTopup();
    } else {
      setShowDialog(false);
      if (typeof onSubmit === 'function') {
        onSubmit();
      }
    }
  };

  const handleDialogCancel = () => {
    setShowDialog(false);
  };

  // const handleHumanizeDialogConfirm = () => {
  //   if (
  //     (!dailyLimit && amount < price && selectedModelObject.isFree === false) ||
  //     (dailyLimit && amount < price && selectedModelObject.isFree === false)
  //   ) {
  //     handleTopup();
  //   }

  //   setDialogOpen(false);
  //   handleHumanizeContent();
  // };
  // const handleHumanizeDialogCancel = () => {
  //   setDialogOpen(false);
  // };

  // const { _id } = useParams();
  // const confirm = useBoolean();
  // const location = useLocation();
  // const dispatch = useDispatch();

  const filteredList = allAIAssistantList?.filter((item) => item._id === _id);

  // logger.log('filteredList:', filteredList);

  useEffect(() => {
    logger.log('askjdflkasd', filteredList);
    setValue(_id ? filteredList[0]?.res_blob_url : output);
    filteredList.length != 0 && setOutput(markdownToHtml(filteredList[0]?.res_blob_url));
    // setResponseReceived(true);
    _id && setDownloadBtnText('Download as PDF');
  }, [_id, filteredList, output]);

  const finalHeading = (slug) => {
    const processedSlug = slug
      .split('-')
      .join(' ')
      .replace(/(^\w{1})|(\s+\w{1})/g, (letter) => letter.toUpperCase());
    return processedSlug;
  };

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const finalDescription = (slug) => {
    const heading = finalHeading(slug);
    for (const category of aiAssistant) {
      for (const item of category.list) {
        if (item.name === heading) {
          return item.desc;
        }
      }
    }
    return 'Description not found';
  };

  useEffect(() => {
    setOutput('');
  }, []);

  useEffect(() => {
    setFinalContent('');
    setOutput('');
    setResponseReceived(false);
    setDisable(false);
    setDownloadBtnText('');
    setFormData({});
    if (product) {
      setPublish(product?.publish);
    }
  }, [product, location]);

  const handleChangePublish = useCallback((newValue) => {
    setPublish(newValue);
  }, []);

  if (loading) {
    return (
      <DashboardContent sx={{ pt: 5 }}>
        <ProductDetailsSkeleton />
      </DashboardContent>
    );
  }

  const markdownToHtml = (markdown) => {
    let html = markdown
      // Headings (with optional leading spaces)
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      .replace(/^ # (.*$)/gm, '<h1>$1</h1>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^ ## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^ ### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^#### (.*$)/gm, '<h4>$1</h4>')
      .replace(/^ #### (.*$)/gm, '<h4>$1</h4>')
      .replace(/^##### (.*$)/gm, '<h5>$1</h5>')
      .replace(/^ ##### (.*$)/gm, '<h5>$1</h5>')
      .replace(/^###### (.*$)/gm, '<h6>$1</h6>')
      .replace(/^ ###### (.*$)/gm, '<h6>$1</h6>')

      // Underline-style headings
      .replace(/^([^\n]+)\n=+$/gm, '<h1>$1</h1>')
      .replace(/^([^\n]+)\n-+$/gm, '<h2>$1</h2>')

      // Bold and italic
      .replace(/\*\*(.*?)\*\*/gm, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/gm, '<em>$1</em>')
      .replace(/~(.*?)~/gm, '<del>$1</del>')

      // Inline code
      .replace(/`([^`]+)`/gm, '<code>$1</code>')

      // Code block
      .replace(/```([\s\S]*?)```/gm, '<pre><code>$1</code></pre>')

      // Links and images
      .replace(/\[([^\]]+)\]\(([^)]+)\)/gm, '<a href="$2" target="_blank">$1</a>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/gm, '<img src="$2" alt="$1" />')

      // Blockquotes
      .replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')

      // Horizontal rule
      .replace(/^[-*_]{3,}$/gm, '<hr />')

      // Lists
      .replace(/^- (.*)$/gm, '<li>$1</li>')
      .replace(/^\d+\. (.*)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/gms, (match) => {
        const isOrdered = markdown.match(/^\d+\. /m);
        return isOrdered ? `<ol>${match}</ol>` : `<ul>${match}</ul>`;
      })

      // Nested unordered lists
      .replace(/((?: {0,2}[*-+] .*\n?)+)/gm, (match) => {
        const lines = match.trim().split('\n');
        let html = '';
        let indentLevel = 0;

        lines.forEach((line) => {
          const spaces = line.match(/^ */)[0].length;
          const content = line.trim().replace(/^[-*+] /, '');
          const level = Math.floor(spaces / 2);

          while (indentLevel < level) {
            html += '<ul>';
            indentLevel++;
          }
          while (indentLevel > level) {
            html += '</ul>';
            indentLevel--;
          }

          html += `<li>${content}</li>`;
        });

        while (indentLevel-- > 0) {
          html += '</ul>';
        }

        return html;
      })

      // Table handling (including calendar format)
      .replace(/((?:\|.*\|\n)+)\|[-:| ]+\|\n((?:\|.*\|\n*)*)/gm, (match, headerRow, bodyRows) => {
        const headers = headerRow
          .trim()
          .split('\n')[0]
          .split('|')
          .slice(1, -1)
          .map((h) => h.trim());
        const isCalendar = headers[0].toLowerCase() === 'day';
        const className = isCalendar ? 'calendar-table' : '';

        const headerHtml = headers
          .map(
            (h) =>
              `<th style="background: linear-gradient(90deg, #2D3748, #4A5568); color: #F7FAFC; padding: 16px 20px; font-size: 14px; font-weight: 600; text-align: left; border-bottom: 2px solid #CBD5E0; ">${h}</th>`
          )
          .join('');

        const rows = bodyRows
          .trim()
          .split('\n')
          .filter((row) => row.trim().startsWith('|'))
          .map((row, index) => {
            const cells = row
              .split('|')
              .slice(1, -1)
              .map(
                (cell) =>
                  `<td style="border:1px solid #E2E8F0; background-color: ${index % 2 === 0 ? '#F7FAFC' : '#EDF2F7'}; border-radius: 6px; transition: background 0.3s ease; padding:8px; color: #2D3748;">${cell.trim()}</td>`
              )
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('');

        return (
          `<table class="${className}" style="border-collapse:collapse;">` +
          `<thead><tr>${headerHtml}</tr></thead>` +
          `<tbody>${rows}</tbody></table>`
        );
      })

      // Paragraph wrapper for plain text
      .replace(
        /^(?!<(h\d|ul|ol|li|blockquote|pre|hr|img|a|code|p|table|\/))(.*)$/gm,
        (match, _, content) => {
          if (content.trim()) {
            return `<p>${content.trim()}</p>`;
          }
          return '';
        }
      )

      // Remove empty paragraphs
      .replace(/<p>\s*<\/p>/g, '');

    return html;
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
    if (amount < price && dailyLimit) {
      newFolder.onTrue();
    } else {
      setOutput('');
      try {
        // const dailyLimitExceeded = filterTransactions(transactionHistory);
        let payload = formData;
        // logger.log('dailyLimitRabi:', dailyLimit);
        dailyLimit || !selectedModelObject.isFree ? (payload.amount = price) : (payload.amount = 0);
        setOutput('');
        const heading = finalHeading(slug);
        // logger.log('aiPayload:', payload);
        if (finalEndPoint[heading]) {
          const apiEndPoint = finalEndPoint[heading];
          const formDataRes = await dispatch(createAiContent(payload, apiEndPoint, token));
          logger.log('formDataRes:', formDataRes);
          if (formDataRes) {
            setIsDisabled(false);
            // Update wallet balance and transaction history after a successful API call
            await Promise.all([
              dispatch(walletBalance(token)),
              dispatch(walletTransactionHistory(token)),
            ]);

            // onSubmit(category);
          }
          setDownloadBtnText('Download as PDF');
          // logger.log("formDataResavi", formDataRes)
          const mardownavi = markdownToHtml(formDataRes?.data?.msg);
          logger.log('mardownavi', mardownavi);
          // setOutput(formDataRes?.data?.msg); // Ensure response.data.msg exists
          setOutput(mardownavi); // Ensure response.data.msg exists

          setFormData({});
          setDisable(false);
          setResponseReceived(true);
          payload = formData;
        } else {
          // logger.log('No matching endpoint for heading:', heading);
        }
      } catch (error) {
        // logger.error('Error during fetch ai assistant:', error);
        throw error;
      } finally {
        setIsGenerating(false);
      }
    }
  });

  const onInputChange = (fieldName, value, dailyLimitExceeded) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
      model_name: selectedModelObject.model_name,
    }));
  };

  const clearState = useCallback(() => {
    setPublish('');
    setOutput('');
    setFormData({});
    setDownloadBtnText('');
    setFinalContent('');
    setValue('');
    setDisable('');
    setDailyLimit(false);
    setShowDialog(false);
    setDeductionAmount(0);
    // setDailyFreeLimitCount(0);
    setResponseReceived(false);
  }, []);

  const handleCreateNew = () => {
    clearState();
    // logger.log('formData:', formData);
    navigate(`/ai-assistant/${slug}`);
    // logger.log('click');
  };

  const handleFieldChange = (fieldName, value) => {
    onInputChange(fieldName, value, dailyLimit);
    setDisable(value);
  };

  const handleEditorChange = (content) => {
    // logger.log("content", content);

    if (content !== '') {
      // logger.log('Edited:', content);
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
        </html>
      `);
      setDownloadBtnText('Save & Download');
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
    // logger.log('clickeddd');
    if (downloadBtnText === 'Save & Download') {
      // logger.log("downloadBtnText:", downloadBtnText);
      // logger.log("finalContent:", finalContent);
      const payload = {
        html_content: finalContent,
      };
      try {
        const params = {
          docs_id: filteredList[0]?._id,
          content: finalContent,
        };

        dispatch(saveAiContent(params, token));
        // logger.log("token:", token);

        const res = await dispatch(textToPdf(payload, token));
        // logger.log("textToPdfRes:", res);
        // window.open(res.data.res_blob_url);
        toast.success('Saved and Downloaded');
        downloadFile(res.data.res_blob_url);
        // toast.success('File Downloaded Successfully');
      } catch (err) {
        // logger.log(err);
      }
    } else if (downloadBtnText === 'Download as PDF') {
      const payload = {
        html_content: value,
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

  const stripHtmlTagsAndConcatenate = (html) => {
    // Remove <style>, <script>, and <title> contents
    let textOnly = html?.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
    textOnly = textOnly?.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
    textOnly = textOnly?.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '');

    // Remove all HTML tags using regex
    textOnly = textOnly?.replace(/<[^>]*>/g, '');

    // Replace multiple spaces and newlines with a single space
    const cleanedText = textOnly?.replace(/\s+/g, ' ').trim();

    return cleanedText;
  };
  const text = stripHtmlTagsAndConcatenate(output);
  const strippedTextLength = text?.trim().split(/\s+/).length; // Calculate word count once

  // --- Humanize Dialog State ---
  const [humanizeDialogOpen, setHumanizeDialogOpen] = useState(false);
  const [insufficientCreditsOpen, setInsufficientCreditsOpen] = useState(false);
  // --- Humanize Credit Deduction Logic ---
  const handleHumanizeContent = async () => {
    const calculatedCredits = Math.ceil(strippedTextLength / 100) * humanizePrice;
    if (calculatedCredits > amount) {
      setInsufficientCreditsOpen(true);
    } else {
      setHumanizeDialogOpen(true);
    }
    setRequiredCredits(calculatedCredits); // update state for display
  };

  // Called when user confirms deduction in CreditDeductionDialog
  const proceedWithHumanize = async () => {
    const message = output;
    const id = 0;
    const strippedText = stripHtmlTagsAndConcatenate(message);
    const payload = {
      tools_type: 'AI Assistant',
      content: strippedText,
      chat_id: id,
      total_word: strippedText.trim().split(/\s+/).length,
    };

    try {
      const response = await dispatch(makeHumanizedContent(payload, token));
      if (response.status === 201) {
        setShowHumanizedContent(true);
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
        setHumanizedContent(response.data.humanized_answer);
        setHumanizeLoading(false);
      }
      // logger.log('Humanized content successfully created:', response);
    } catch (error) {
      setHumanizeLoading(false);
      // logger.error('Error in handleHumanizeContent:', error);
    }
    setHumanizeDialogOpen(false);
  };


  const finalEndPoint = {
    // Blog Tools ------------------------------------------------------------------------------------------------------
    'Blog Topic Ideas': 'blog/topic/ideas/',
    'Blog Outlines': 'blog/outline/',
    'Blog Content': 'blog/content/',
    'Image Brief For Blog': 'blog/image/brief/',
    'Blog Title Generator': 'blog/title/generator/',
    'Blog Content Calendar': 'blog/content/calendar/',
    'Quick 1 Click Blog Post': 'blog/quick/click/',
    'Rewrite Article With Keywords': 'blog/rewrite/article/',
    'Advanced Blog Post': 'blog/advanced/post/',
    'Seo Optimized Blog Post': 'blog/seo/optimized/',
    'Human Written Blog Post': 'blog/human/written/',

    // Social Media Tools ---------------------------------------------------------------------------------------------
    'All In One Social Post': 'social/post/allinone/',
    'Hidden Fact Finder': 'social/fact/finder/',
    'Social Media Calendar': 'social/media/calendar/',
    'Facebook Post': 'social/facebook/post/',
    'Instagram Carousel': 'social/instagram/carousel/',
    'Instagram Caption': 'social/instagram/caption/',
    'Linkedin Post': 'social/linkedIn/post/',
    'Pinterest Pin': 'social/pinterest/pin/',
    'Instagram Hashtag Generator': 'social/instagram/hashtag/',
    'Script For Youtube Video': 'social/youtube/video/',
    'Script For Tiktok Video': 'social/tiktok/video/',
    'Script For Instagram Reel': 'social/instagram/reel/',
    'Twitter Post': 'social/twitter/post/',
    'Hook Generator': 'social/hook/generator/',
    'Motivational Posts': 'social/motivational/posts/',
    'Tiktok Caption': 'social/tiktok/captions/',
    'Instagram Threads Generator': 'social/threads/generator/',
    'Replies For Instagram': 'social/instagram/replies/',
    'Replies For Linkedin': 'social/linkedin/replies/',
    'Replies For Twitter': 'social/twitter/replies/',
    'Replies For Facebook': 'social/facebook/replies/',

    // Youtube Tools ------------------------------------------------------------------
    'Yt Idea And Content Planner': 'yt/content_planner/',
    'Title and Thumbnail Ideas': 'yt/title/thumbnail/',
    'Yt Script Creator': 'yt/script/creator/',
    'Description And Tags': 'yt/description/tags/',
    'Timestamps': 'yt/timestamps/',
    'Shorts And Reels Creator': 'yt/shorts/reels/',
    'Explainer Video Script': 'yt/explainer/video/script/',
    'Youtube Tag Generator': 'yt/tag/generator/',

    // SEO Tools ------------------------------------------------------------------------------
    'Meta Title And Description': 'seo/meta/descriptions/',
    'Create Topical Map': 'seo/create/topical_map/',
    'Clickbait Title Generator': 'seo/clickbait/title/',
    'Quora Answer': 'seo/quora/answer/',
    'Long Tail Keyword Generator': 'seo/long_tail/keyword/',
    'Related Keyword And On Page Seo Guide': 'seo/on_page_SEO/guide/',

    // Advertising Tools--------------------------------------------------------------------------------
    'Ad Copy': 'advertising/ad_copy/',
    'Google Ad Copy': 'advertising/google_ad_copy/',
    'Ad Hook Creator': 'advertising/hook/creator/',
    'Facebook Ad Copy': 'advertising/facebook/ad/',
    'Ad Targeting Helper': 'advertising/targeting/helper/',
    'Find User Pain Point': 'advertising/user/pain/point/',
    'Linkedin Ad': 'advertising/linkedIn/ad/',
    'Tiktok Ads': 'advertising/tiktok/ads/',

    // Writing Assistant ----------------------------------------------------------------------------------------
    'Add Emojis To Text': 'wa/add_emojis/text/',
    'Text Improver': 'wa/text/improver/',
    'Summarize Pro': 'wa/summarize_pro/',
    'Rewrite Article Plagiarism Free And Ai Detector Bypass': 'wa/plagiarism_free/aI_detector/',
    'Rewrite Article Extreme Ai Bypass': 'wa/rewrite/article/',

    // Website Content ------------------------------------------------------------------------------------------
    'Domain Name Ideas': 'wc/domain/name/',
    'Creative Home Page': 'wc/creative/home_page/',
    'Service Page Content': 'wc/service_page/content/',
    'About Us Page': 'wc/about_us/page/',
    'Get Service Descriptions': 'wc/get_service/descriptions/',
    'Individual Service Full Page': 'wc/individual/service_full_page/',
    'Image Content Of The Landing Page': 'wc/content/landing_page/',

    // Email Tools ----------------------------------------------------------------------------------------------
    'Generate Email': 'general/email/generator/',
    'Rewrite Email': 'email/rewrite/',
    'Reply To Email': 'generate/email/answer/',
    'Sales Email V1': 'email/sales/v1/',
    'Sales Email V2': 'email/sales/v2/',
    'Promotion Email': 'email/promotion/e_mail/',
    'Email Subject Lines': 'email/subject/line/',
    'Abandoned Cart Emails': 'email/abandoned/art/',
    'Lead Magnet Ideas': 'email/magnet/ideas/',
    'Newsletter Email': 'email/newsletter/',
    'Cold Email': 'email/cold/email/',
    'Follow Up Cold Email': 'email/follow_up/cold_email/',

    // Application Tools ----------------------------------------------------------------------------------------------
    'Application Writing': 'application/generator/',

    // E-commerce Tools -----------------------------------------------------------------------------------------------
    'Product Description': 'e_commerce/product/description/',
    'Tagline Generator': 'e_commerce/tagline/generator/',
    'Optimize Ebay Listing': 'e_commerce/optimize/eBay_listing/',
    'Amazon Product Description': 'e_commerce/amazon/product/',

    // Idea Generator -------------------------------------------------------------------------------------------------
    'Niche Idea Generator': 'idea/generator/',

    // Image Prompts --------------------------------------------------------------------------------------------------
    'Logo Design Ideas': 'image/logo/design/',
    'Ai Art': 'image/aI_art/',

    // Re-purpose Content ---------------------------------------------------------------------------------------------
    'Video To Article Converter': 're_purpose/video/article/',
    'Article To Video Script Convertor': 're_purpose/article/video/',
    'Blog To Reels Script': 're_purpose/blog/reels/',
    'Youtube Video To Blog Post': 're_purpose/ytvideo/blog/',

    // HR Tools -------------------------------------------------------------------------------------------------------
    'Job Description Generator': 'hr/job/description/generator/',
    'Interview Scheduling Email Generator': 'hr/interview/scheduling/',
    'Employee Confirmation Email': 'hr/mail/confirmation/',
    'On Boarding Process Email': 'hr/on_boarding/email/',
    'Job Rejection Email Generator': 'hr/job/rejection/email/generator/',
    'Employee Survey Questionnaire Generator': 'hr/survey/questionnaire/',
    'Employee Referral Email Generator': 'hr/referral/email_generator/',
    'Exit Interview Questionnaire Generator': 'hr/exit/interview/questionnaire/',
    'Interview Assessment Questionnaire Generator': 'hr/interview/assessment/',
    'Interview Feedback Or Ai Assesment Feedback': 'hr/interview/feedback/',
    'Fun Friday Ideas': 'hr/friday/ideas/',
    'Potential Candidate Reach Out Email Generator': 'hr/potential/candidate/',

    // Music Tools ----------------------------------------------------------------------------------------------------
    'Song Lyrics Designer': 'music/lyrics/designer/',

    // Web Story ----------------------------------------------------------------------------------------------------
    'Generate Web Story': 'webstory/by_url/',
  };
  // logger.log('slugss', slug);
  useEffect(() => {
    setValue(''); // Clear the editor value
    setFormData({}); // Clear form data
    setResponseReceived(false); // Reset any other state as needed
    setDownloadBtnText('');
    // logger.log('dhfjksadfjsadhjah');
  }, [location.pathname, navigate]);

  return (
    <DashboardContent>
      <ProductDetailsToolbar
        backLink={paths.dashboard.tour.root}
        editLink={paths.dashboard.product.edit(`${product?.id}`)}
        liveLink={paths.product.details(`${product?.id}`)}
        publish={publish}
        handleClick={handleClick}
        downloadBtnText={downloadBtnText}
        clearState={clearState}
        onChangePublish={handleChangePublish}
        publishOptions={PRODUCT_PUBLISH_OPTIONS}
        allFilesLink="/all-files/ai-assistant"
        _id={_id}
        slug={slug}
        handleCreateNew={handleCreateNew}
        responseReceived={responseReceived}
        handleHumanizeContent={handleHumanizeContent}
        humanizedContent={humanizedContent}
        setShowHumanizedContent={setShowHumanizedContent}
        showHumanizedContent={showHumanizedContent}
        setDialogOpen={setDialogOpen}
        setAuthModalVisible={setAuthModalVisible}
        AiAssistantFreeLimitLeft={dailyFreeLimitCount}
        AiAssitantDailyFreeLimit={DAILY_FREE_AI_ASSISTANT_LIMIT?.price}
        setSlectedModelObject={setSlectedModelObject}
        selectedModelObject={selectedModelObject}
        aiAssistantPrice={price}
        aiSwitchToPaid={aiSwitchToPaid}
        setAiSwitchToPaid={setAiSwitchToPaid}
        responseText={text}
      />

      <Box
        display="flex"
        flexDirection={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        gap={'20px'}
      >
        <Card sx={{ p: 3 }}>
          <Box flex={1} sx={{ flexBasis: isSmallScreen ? '100%' : '40%' }}>
            <CardHeader
              title={finalHeading(slug)}
              subheader={finalDescription(slug)}
              sx={{ mb: 3, p: isSmallScreen ? 0 : 3, pl: 0 }}
            />
            {isGenerating && <LoadingOverlay message="Generating..." />}
            <Form methods={methods} onSubmit={handleAiAssistant}>
              {/* -------------------------------------------------------------------------------------- */}
              {/* BLOG TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Blog Topic Ideas ---------- */}
              {finalHeading(slug) === 'Blog Topic Ideas' && (
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">
                      What is the focus or niche of your blog?
                    </Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      value={formData.niche_of_blog || ''}
                      onChange={(e) => handleFieldChange('niche_of_blog', e.target.value)}
                      name="niche_of_blog"
                      placeholder="Please specify your blog’s niche eg. Health, Beauty, Travel.."
                    />
                  </Stack>
                </Stack>
              )}

              {/* ---------- Blog Outlines ---------- */}
              {finalHeading(slug) === 'Blog Outlines' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your blog topic.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      value={formData.blog_title || ''}
                      onChange={(e) => handleFieldChange('blog_title', e.target.value)}
                      name="title"
                      placeholder="Type here your blog topic e.g. Fitness, Finance, Fashion"
                    />
                    <SelectField setFormData={setFormData} formData={formData} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Blog Content ---------- */}
              {finalHeading(slug) === 'Blog Content' && (
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your blog topic.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      value={formData.blog_title || ''}
                      onChange={(e) => handleFieldChange('blog_title', e.target.value)}
                      name="title"
                      placeholder="Input your blog topics such as Traveling, and Model"
                    />
                    <Typography variant="subtitle2">Enter your blog outline here.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      value={formData.blog_outline || ''}
                      onChange={(e) => handleFieldChange('blog_outline', e.target.value)}
                      name="description"
                      multiline
                      rows={4}
                      placeholder="Please specify your key sections such as points for the introduction, main body paragraphs, conclusions, etc."
                    />
                    <SelectField
                      setFormData={setFormData}
                      formData={formData}
                      showLanguage
                      showTone
                    />
                  </Stack>
                </Stack>
              )}

              {/* ---------- Image Brief For Blog ---------- */}
              {finalHeading(slug) === 'Image Brief For Blog' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your blog outline here.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="description"
                      multiline
                      rows={4}
                      placeholder="Please summarize your blog topics such as titles, topics, and key points here"
                      value={formData.blog_outline || ''}
                      onChange={(e) => handleFieldChange('blog_outline', e.target.value)}
                    />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Blog Title Generator ---------- */}
              {finalHeading(slug) === 'Blog Title Generator' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your Focus Keyword.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Enter your content keywords such as tourist places in Delhi, and favorite fast food of Noida."
                      value={formData.keyword || ''}
                      onChange={(e) => handleFieldChange('keyword', e.target.value)}
                    />
                    <Typography variant="subtitle2">No. of Blog Titles you need?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="eg, 1,3,5"
                      value={formData.number_of_title || ''}
                      onChange={(e) => handleFieldChange('number_of_title', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formData} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Blog Content Calendar ---------- */}
              {finalHeading(slug) === 'Blog Content Calendar' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your target keyword.</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Please specify your topics such as beauty salon, gym, etc."
                      value={formData.target_keyword || ''}
                      onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formData} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Quick 1 Click Blog Post ---------- */}
              {finalHeading(slug) === 'Quick 1 Click Blog Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your blog title?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Type here your blog title e.g. Common SEO Mistakes, Email Marketing Metrics, etc."
                      value={formData.blog_title || ''}
                      onChange={(e) => handleFieldChange('blog_title', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formData} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Rewrite Article With Keywords ---------- */}
              {finalHeading(slug) === 'Rewrite Article With Keywords' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Enter your Existing Article</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="description"
                      multiline
                      rows={4}
                      placeholder="Paste your Content here"
                      value={formData.existing_article || ''}
                      onChange={(e) => handleFieldChange('existing_article', e.target.value)}
                    />
                    <Typography variant="subtitle2">Enter your Focus Keyword</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Please enter your Focus Keyword"
                      value={formData.focus_keyword || ''}
                      onChange={(e) => handleFieldChange('focus_keyword', e.target.value)}
                    />
                    <Typography variant="subtitle2">Enter your second Focus Keyword</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Please enter your other focus keyword"
                      value={formData.second_focus_keyword || ''}
                      onChange={(e) => handleFieldChange('second_focus_keyword', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formData} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Advanced Blog Post ---------- */}
              {finalHeading(slug) === 'Advanced Blog Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your blog title?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Enter your blog title here"
                      value={formData.blog_title || ''}
                      onChange={(e) => handleFieldChange('blog_title', e.target.value)}
                    />
                    <Typography variant="subtitle2">Who is your target audience?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Enter your target audience here"
                      value={formData.target_audience || ''}
                      onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                    />
                    <Typography variant="subtitle2">Enter your Focus Keyword(s)</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="eg: Artificial Intelligence, Future"
                      value={formData.focus_keyword || ''}
                      onChange={(e) => handleFieldChange('focus_keyword', e.target.value)}
                    />
                    <Typography variant="subtitle2">Word Count</Typography>
                    <Field.Select
                      native
                      name="category"
                      InputLabelProps={{ shrink: true }}
                      value={formData.word_count || ''}
                      onChange={(e) => handleFieldChange('word_count', e.target.value)}
                    >
                      <optgroup key="" label="">
                        <option key="" value="Select">
                          Select
                        </option>
                        <option key="" value="0 to 500">
                          0 to 500
                        </option>
                        <option key="" value="500 to 1000">
                          500 to 1000
                        </option>
                        <option key="" value="1000 to 2000">
                          1000 to 2000
                        </option>
                        <option key="" value="Other">
                          Other
                        </option>
                      </optgroup>
                    </Field.Select>
                    <SelectField setFormData={setFormData} formData={formData} showTone />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Seo Optimized Blog Post ---------- */}
              {finalHeading(slug) === 'Seo Optimized Blog Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2"> Enter your Focus Keyword</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Please enter your Focus Keyword"
                      value={formData.focus_keyword || ''}
                      onChange={(e) => handleFieldChange('focus_keyword', e.target.value)}
                    />
                    <Typography variant="subtitle2">
                      {' '}
                      What are the keywords you want to incorporate into your blog post?(Optional)
                    </Typography>
                    <Field.Text
                      name="description"
                      disabled={_id ? true : false}
                      multiline
                      rows={4}
                      placeholder="e.g., Vegan baking, vegan recipes, vegan desserts, baking substitutes"
                      value={formData.keyword || ''}
                      onChange={(e) => handleFieldChange('keyword', e.target.value)}
                    />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Human Written Blog Post ---------- */}
              {finalHeading(slug) === 'Human Written Blog Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your blog title?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Please specify your blog title e.g. Flavourful Feasts, Foodie Fair, etc."
                      value={formData.blog_title || ''}
                      onChange={(e) => handleFieldChange('blog_title', e.target.value)}
                    />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* SOCIAL MEDIA TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- All In One Social Post ---------- */}
              {finalHeading(slug) === 'All In One Social Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your post about?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="description"
                      multiline
                      rows={4}
                      placeholder="Mention here the description for your post. E.g. Traveling to GOA."
                      value={formData.post_about || ''}
                      onChange={(e) => handleFieldChange('post_about', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Hidden Fact Finder ---------- */}
              {finalHeading(slug) === 'Hidden Fact Finder' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">
                      Enter your keyword here to get a list of hidden facts.
                    </Typography>
                    <Field.Text
                      value={formData.fact_keyword || ''}
                      disabled={_id ? true : false}
                      name="title"
                      placeholder="Specify your keyword here to unlock the hidden facts"
                      onChange={(e) => handleFieldChange('fact_keyword', e.target.value)}
                    />
                    <Typography variant="subtitle2">How many Facts do you want?</Typography>
                    <Field.Text
                      value={formData.number_of_fact || ''}
                      name="title"
                      placeholder="E.g., 10"
                      disabled={_id ? true : false}
                      onChange={(e) => handleFieldChange('number_of_fact', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}
              {/* ---------- Social Media Calendar ---------- */}
              {finalHeading(slug) === 'Social Media Calendar' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">Product/Brand Name</Typography>
                    <Field.Text
                      name="title"
                      placeholder="Type your Product/Brand name here"
                      disabled={_id ? true : false}
                      value={formData.brand_name || ''}
                      onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                    />
                    <Typography variant="subtitle2">Describe your Product / Service</Typography>
                    <Field.Text
                      name="description"
                      multiline
                      value={formData.product_or_service || ''}
                      rows={4}
                      disabled={_id ? true : false}
                      placeholder="What are you promoting, who are you tartgeting, and what is the main benefit?"
                      onChange={(e) => handleFieldChange('product_or_service', e.target.value)}
                    />
                    <Typography variant="subtitle2">What are the Social Medias?</Typography>
                    <Field.Text
                      name="description"
                      multiline
                      rows={4}
                      disabled={_id ? true : false}
                      placeholder="Enter the Social Medias that you use. Eg: Instagram, Twitter, LinkedIn...."
                      value={formData.social_media_platform || ''}
                      onChange={(e) => handleFieldChange('social_media_platform', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Facebook Post ---------- */}
              {finalHeading(slug) === 'Facebook Post' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your post about?</Typography>
                    <Field.Text
                      name="description"
                      multiline
                      rows={4}
                      disabled={_id ? true : false}
                      placeholder="Type your description about your post such as traveling to Goa."
                      value={formData.post_about || ''}
                      onChange={(e) => handleFieldChange('post_about', e.target.value)}
                    />
                    <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}
              {/* ---------- Instagram Carousel ---------- */}
              {finalHeading(slug) === 'Instagram Carousel' && (
                // <Form methods={methods} onSubmit={handleSubmit}>
                <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                  <Stack spacing={1.5}>
                    <Typography variant="subtitle2">What is your post about?</Typography>
                    <Field.Text
                      disabled={_id ? true : false}
                      name="description"
                      multiline
                      rows={4}
                      placeholder="Enter the niche of your post."
                      value={formData.about_post || ''}
                      onChange={(e) => handleFieldChange('about_post', e.target.value)}
                    />
                    <Typography variant="subtitle2">No. of slides required?</Typography>
                    <Field.Select
                      native
                      name="category"
                      InputLabelProps={{ shrink: true }}
                      value={formData.slides || ''}
                      onChange={(e) => handleFieldChange('slides', e.target.value)}
                    >
                      <optgroup key="" label="">
                        <option key="" value="">
                          Select
                        </option>
                        <option key="" value="2 - 3">
                          2 - 3
                        </option>
                        <option key="" value="3 - 5">
                          3 - 5
                        </option>
                        <option key="" value="More than 5">
                          More than 5
                        </option>
                        <option key="" value="Other">
                          Other
                        </option>
                      </optgroup>
                    </Field.Select>
                    <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                  </Stack>
                </Stack>
                // </Form>
              )}

              {/* ---------- Instagram Caption ---------- */}
              {finalHeading(slug) === 'Instagram Caption' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your post about?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="description"
                        multiline
                        rows={4}
                        placeholder="Please specify what is your picture related to e.g. enjoying snowfall, I Love my bike, etc."
                        value={formData.about_post || ''}
                        onChange={(e) => handleFieldChange('about_post', e.target.value)}
                      />
                      <SelectField setFormData={setFormData} formData={formatDate} showLanguage />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Linkedin Post ---------- */}
              {finalHeading(slug) === 'Linkedin Post' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your post about?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="description"
                        multiline
                        rows={4}
                        placeholder="Enter the description for your post such as XYZ company is hiring, open to work, etc."
                        value={formData.about_post || ''}
                        onChange={(e) => handleFieldChange('about_post', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Pinterest Pin ---------- */}
              {finalHeading(slug) === 'Pinterest Pin' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your post about?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="description"
                        multiline
                        rows={4}
                        placeholder="Enter the description of your post."
                        value={formData.about_post || ''}
                        onChange={(e) => handleFieldChange('about_post', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Instagram Hashtag Generator ---------- */}
              {finalHeading(slug) === 'Instagram Hashtag Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your Profile About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: E-Learning, Cooking"
                        value={formData.about_profile || ''}
                        onChange={(e) => handleFieldChange('about_profile', e.target.value)}
                      />
                      <Typography variant="subtitle2">Title of the Post</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Independence Day 29% Offer"
                        value={formData.post_title || ''}
                        onChange={(e) => handleFieldChange('post_title', e.target.value)}
                      />
                      <Typography variant="subtitle2">What is your post about?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="description"
                        multiline
                        rows={4}
                        placeholder="Enter a description of your post such as Groom makeup, skincare, motivational, etc."
                        value={formData.about_profile || ''}
                        onChange={(e) => handleFieldChange('about_profile', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Script for Youtube Video ---------- */}
              {finalHeading(slug) === 'Script For Youtube Video' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your YouTube Video title?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="eg., 10 Ways to improve Your Mental Health"
                        value={formData.yt_video_title || ''}
                        onChange={(e) => handleFieldChange('yt_video_title', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are the key talking points or topics that need to be included in your
                        video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please list the main topics for your video. e.g, Introduction, Product Features etc.."
                        value={formData.key_points || ''}
                        onChange={(e) => handleFieldChange('key_points', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your target audience for your video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group. eg., Your adults, Working professional, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage={false}
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Script For Tiktok Video ---------- */}
              {finalHeading(slug) === 'Script For Tiktok Video' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the main theme or topic of your TikTok video?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., My Daily Skincare Routine&quot, Easy Cooking Hacks etc.."
                        value={formData.topic_of_tiktok || ''}
                        onChange={(e) => handleFieldChange('topic_of_tiktok', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are the key talking points or topics that need to be included in your
                        video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please list the main topics for your video. e.g., Introduction, Product Features etc.."
                        value={formData.key_points || ''}
                        onChange={(e) => handleFieldChange('key_points', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your target audience for your video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Script For Instagram Reel ---------- */}
              {finalHeading(slug) === 'Script For Instagram Reel' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the topic or title of your Instagram Reel?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., Summer Travel Vlog, Healthy Smoothie Recipe, Fashion Haul etc.."
                        value={formData.topic || ''}
                        onChange={(e) => handleFieldChange('topic', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are the key talking points or topics that need to be included in your
                        video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please list the main topics for your video. e.g., Introduction, Product Features etc.."
                        value={formData.key_points || ''}
                        onChange={(e) => handleFieldChange('key_points', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your target audience for your video? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}
              {/* ---------- Twitter Post ---------- */}
              {finalHeading(slug) === 'Twitter Post' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the topic you wish the tweet to be about?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., Mental Health Awareness, Climate Change, Latest Technology Trends etc.."
                        value={formData.topic || ''}
                        onChange={(e) => handleFieldChange('topic', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What mood do you want to convey in the tweet?
                      </Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.mood || ''}
                        onChange={(e) => handleFieldChange('mood', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Humorous">
                            Humorous
                          </option>
                          <option key="" value="Informative">
                            Informative
                          </option>
                          <option key="" value="Inspirational">
                            Inspirational
                          </option>
                          <option key="" value="Thought Provoking">
                            Thought Provoking
                          </option>
                          <option key="" value="Conversational">
                            Conversational
                          </option>
                          <option key="" value="Formal">
                            Formal
                          </option>
                          <option key="" value="Casual">
                            Casual
                          </option>
                          <option key="" value="Motivational">
                            Motivational
                          </option>
                          <option key="" value="Sarcastic">
                            Sarcastic
                          </option>
                          <option key="" value="Nostalgic">
                            Nostalgic
                          </option>
                          <option key="" value="Playful">
                            Playful
                          </option>
                          <option key="" value="Poetic">
                            Poetic
                          </option>
                          <option key="" value="Satirical">
                            Satirical
                          </option>
                          <option key="" value="Passionate">
                            Passionate
                          </option>
                          <option key="" value="Uplifting">
                            Uplifting
                          </option>
                          <option key="" value="Empowering">
                            Empowering
                          </option>
                          <option key="" value="Supportive">
                            Supportive
                          </option>
                          <option key="" value="Mysterious">
                            Mysterious
                          </option>
                          <option key="" value="Celebratory">
                            Celebratory
                          </option>
                          <option key="" value="Romantic">
                            Romantic
                          </option>
                          <option key="" value="Heartfelt">
                            Heartfelt
                          </option>
                          <option key="" value="Curious">
                            Curious
                          </option>
                          <option key="" value="Bold">
                            Bold
                          </option>
                          <option key="" value="Adventurous">
                            Adventurous
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>

                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Hook Generator ---------- */}
              {finalHeading(slug) === 'Hook Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the Main Topic or Theme of your content?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., sustainable fashion, graphic design trends in 2023, Travel Vlog etc..."
                        value={formData.topic_or_theme || ''}
                        onChange={(e) => handleFieldChange('topic_or_theme', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What type of content are you creating a hook for?
                      </Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.hook || ''}
                        onChange={(e) => handleFieldChange('hook', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Advertisement">
                            Advertisement
                          </option>
                          <option key="" value="Article">
                            Article
                          </option>
                          <option key="" value="Blog Post">
                            Blog Post
                          </option>
                          <option key="" value="Book Introduction">
                            Book Introduction
                          </option>
                          <option key="" value="Brand Story">
                            Brand Story
                          </option>
                          <option key="" value="Brochure">
                            Brochure
                          </option>
                          <option key="" value="E-book">
                            E-book
                          </option>
                          <option key="" value="Email">
                            Email
                          </option>
                          <option key="" value="Landing Page">
                            Landing Page
                          </option>
                          <option key="" value="Marketing Collateral">
                            Marketing Collateral
                          </option>
                          <option key="" value="Newsletter">
                            Newsletter
                          </option>
                          <option key="" value="Press Release">
                            Press Release
                          </option>
                          <option key="" value="Product Description">
                            Product Description
                          </option>
                          <option key="" value="Social Media Posts">
                            Social Media Posts
                          </option>
                          <option key="" value="Shorts/Reels Script">
                            Shorts/Reels Script
                          </option>
                          <option key="" value="Website Content">
                            Website Content
                          </option>
                          <option key="" value="YouTube Script">
                            YouTube Script
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>

                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Motivational Posts ---------- */}
              {finalHeading(slug) === 'Motivational Posts' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the Main Topic or Theme for this motivational post?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., Struggling to find time, Fear of launching something etc..."
                        value={formData.topic_theme || ''}
                        onChange={(e) => handleFieldChange('topic_theme', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Tiktok Caption ---------- */}
              {finalHeading(slug) === 'Tiktok Caption' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the main theme or topic of your TikTok video?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., My Daily Skincare Routine, Easy Cooking Hacks etc.."
                        value={formData.topic || ''}
                        onChange={(e) => handleFieldChange('topic', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Instagram Threads Generator ---------- */}
              {finalHeading(slug) === 'Instagram Threads Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Can you share what the Instagram Thread is about?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please describe the topic of your Instagram Thread. e.g., Fashion tips, Food recipes, Daily fitness routine."
                        value={formData.instagram_thread || ''}
                        onChange={(e) => handleFieldChange('instagram_thread', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Replies For Instagram ---------- */}
              {finalHeading(slug) === 'Replies For Instagram' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Please share the message or comment you received?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="e.g., Great job on the project!"
                        value={formData.comment || ''}
                        onChange={(e) => handleFieldChange('comment', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Context of the conversation (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
                        value={formData.conversation || ''}
                        onChange={(e) => handleFieldChange('conversation', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage={false}
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Replies For Linkedin ---------- */}
              {finalHeading(slug) === 'Replies For Linkedin' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Please share the message or comment you received?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="e.g., Great job on the project!"
                        value={formData.comment || ''}
                        onChange={(e) => handleFieldChange('comment', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Context of the conversation (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
                        value={formData.conversation || ''}
                        onChange={(e) => handleFieldChange('conversation', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage={false}
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Replies For Twitter ---------- */}
              {finalHeading(slug) === 'Replies For Twitter' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Please share the message or comment you received?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="e.g., Great job on the project!"
                        value={formData.comment || ''}
                        onChange={(e) => handleFieldChange('comment', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Context of the conversation (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
                        value={formData.conversation || ''}
                        onChange={(e) => handleFieldChange('conversation', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage={false}
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Replies For Facebook ---------- */}
              {finalHeading(slug) === 'Replies For Facebook' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Please share the message or comment you received?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="e.g., Great job on the project!"
                        value={formData.comment || ''}
                        onChange={(e) => handleFieldChange('comment', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Context of the conversation (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please specify the context of the conversation, e.g., Discussing business strategies etc."
                        value={formData.conversation || ''}
                        onChange={(e) => handleFieldChange('conversation', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage={false}
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* YOUTUBE TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Yt Idea And Content Planner ---------- */}

              {finalHeading(slug) === 'Yt Idea And Content Planner' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the specific niche you want to create YouTube videos for?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., Cooking, Travel, Fitness, Photography etc.."
                        value={formData.niche || ''}
                        onChange={(e) => handleFieldChange('niche', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Title And Thumbnail Ideas ---------- */}

              {finalHeading(slug) === 'Title And Thumbnail Ideas' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your keyword(s)</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Paste the message here."
                        value={formData.keyword || ''}
                        onChange={(e) => handleFieldChange('keyword', e.target.value)}
                      />
                      <SelectField setFormData={setFormData} formData={formData} showLanguage />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Yt Script Creator ---------- */}

              {finalHeading(slug) === 'Yt Script Creator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Enter your video title & the points you want to cover?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Video title, what your audience is looking for, points you want to cover."
                        value={formData.video_title_points || ''}
                        onChange={(e) => handleFieldChange('video_title_points', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Description And Tags ---------- */}
              {finalHeading(slug) === 'Description And Tags' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your video script.</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Paste here the title and content of your script."
                        value={formData.video_title || ''}
                        onChange={(e) => handleFieldChange('video_title', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Timestamps ---------- */}
              {finalHeading(slug) === 'Timestamps' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Enter your video script with timestamps.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Paste here your video content with timestamps."
                        value={formData.video_script || ''}
                        onChange={(e) => handleFieldChange('video_script', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Shorts And Reels Creator ---------- */}
              {finalHeading(slug) === 'Shorts And Reels Creator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Enter your title or points you want to cover in your video
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="I want to talk about idea1, idea 2..."
                        value={formData.title || ''}
                        onChange={(e) => handleFieldChange('title', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Explainer Video Script ---------- */}
              {finalHeading(slug) === 'Explainer Video Script' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.service || ''}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Minimum words</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Minimum words"
                        value={formData.minimum_word || ''}
                        onChange={(e) => handleFieldChange('minimum_word', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Maximum words</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Maximum words"
                        value={formData.maximum_word || ''}
                        onChange={(e) => handleFieldChange('maximum_word', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Youtube Tag Generator ---------- */}
              {finalHeading(slug) === 'Youtube Tag Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your video script.</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Mention here your video content. e.g. Explore breathtaking landscapes in this 15-second journey through natures wonders, etc."
                        value={formData.video_script || ''}
                        onChange={(e) => handleFieldChange('video_script', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* SEO TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Meta Title And Description ---------- */}
              {finalHeading(slug) === 'Meta Title And Description' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your target keyword</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter your primary target keyword (e.g., digital marketing tips)"
                        value={formData.target_keyword || ''}
                        onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Create Topical Map ---------- */}
              {finalHeading(slug) === 'Create Topical Map' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your target keyword</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter your main keyword (e.g., digital marketing)"
                        value={formData.target_keyword || ''}
                        onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                      />
                      <Typography variant="subtitle2">Number of Titles you need?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter number of topics or titles (e.g., 10)"
                        value={formData.number_of_title || ''}
                        onChange={(e) => handleFieldChange('number_of_title', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Clickbait Title Generator ---------- */}
              {finalHeading(slug) === 'Clickbait Title Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your keyword(s)</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Mention here your video content. e.g. Explore breathtaking landscapes in this 15-second journey through natures wonders, etc."
                        value={formData.target_keyword || ''}
                        onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                      />
                      <Typography variant="subtitle2">Number of Titles you need?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: 10"
                        value={formData.number_of_title || ''}
                        onChange={(e) => handleFieldChange('number_of_title', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Quora Answer ---------- */}
              {finalHeading(slug) === 'Quora Answer' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                      />
                      <Typography variant="subtitle2">Describe Niche</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: 10"
                        value={formData.niche || ''}
                        onChange={(e) => handleFieldChange('niche', e.target.value)}
                      />
                      <Typography variant="subtitle2">What is your Quora Question?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Enter the Quora question you need the answer for"
                        value={formData.quora_question || ''}
                        onChange={(e) => handleFieldChange('quora_question', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Long Tail Keyword Generator ---------- */}
              {finalHeading(slug) === 'Long Tail Keyword Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your target keyword</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your target keyword here"
                        value={formData.target_keyword || ''}
                        onChange={(e) => handleFieldChange('target_keyword', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Related Keyword And On Page SEO Guide ---------- */}
              {finalHeading(slug) === 'Related Keyword And On Page Seo Guide' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        value={formData.describe_your_business || ''}
                        onChange={(e) =>
                          handleFieldChange('describe_your_business', e.target.value)
                        }
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* ADVERTISING TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Ad Copy ---------- */}
              {finalHeading(slug) === 'Ad Copy' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product Name?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc."
                        value={formData.product_name || ''}
                        onChange={(e) => handleFieldChange('product_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter your product description</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Product Description"
                        multiline
                        rows={4}
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Google Ad Copy ---------- */}
              {finalHeading(slug) === 'Google Ad Copy' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your Focus Keyword</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please enter your focus keyword."
                        value={formData.focus_keyword || ''}
                        onChange={(e) => handleFieldChange('focus_keyword', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is the target audience for the ad? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., young professionals interested in tech products."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What is the advertising goal of the ad? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., drive traffic, increase sales, increase website visits, drive app downloads, etc."
                        value={formData.ads_goal || ''}
                        onChange={(e) => handleFieldChange('ads_goal', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Ad Hook Creator ---------- */}
              {finalHeading(slug) === 'Ad Hook Creator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Facebook Ad Copy ---------- */}
              {finalHeading(slug) === 'Facebook Ad Copy' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">No. of Ad Copies you need?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter the number e.g., 1, 3, 5 ..."
                        value={formData.no_of_ads || ''}
                        onChange={(e) => handleFieldChange('no_of_ads', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Ad Targeting Helper ---------- */}
              {finalHeading(slug) === 'Ad Targeting Helper' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">Your Target Location (Optional)</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="United States, France, Canada, etc."
                        value={formData.no_of_ads || ''}
                        onChange={(e) => handleFieldChange('no_of_ads', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Find User Pain Point ---------- */}
              {finalHeading(slug) === 'Find User Pain Point' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        value={formData.business_description || ''}
                        onChange={(e) => handleFieldChange('business_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">Your Target Location (Optional)</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="United States, France, Canada, etc."
                        value={formData.target_location || ''}
                        onChange={(e) => handleFieldChange('target_location', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        value={formData.selling_promoting || ''}
                        onChange={(e) => handleFieldChange('selling_promoting', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Linkedin Ad ---------- */}
              {finalHeading(slug) === 'Linkedin Ad' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="United States, France, Canada, etc."
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">Who is your target audience ?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter your target audience here"
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Tiktok Ads ---------- */}
              {finalHeading(slug) === 'Tiktok Ads' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What's the focus of your TikTok ad?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Describe your ad purpose, e.g., Promoting a new product for XYZ, Increasing app downloads for ABC"
                        value={formData.ad_purpose || ''}
                        onChange={(e) => handleFieldChange('ad_purpose', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* WRITING ASSISTANT */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Add Emojis To Text ---------- */}
              {finalHeading(slug) === 'Add Emojis To Text' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your text to add emojis.</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Paste here the text you want the emoji for. e.g.  I am sad, I am happy."
                        multiline
                        rows={4}
                        value={formData.text_to_emojis || ''}
                        onChange={(e) => handleFieldChange('text_to_emojis', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Text Improver ---------- */}
              {finalHeading(slug) === 'Text Improver' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Enter the text that you want to re-write or improve.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Paste the text here to improve your existing content."
                        multiline
                        rows={4}
                        value={formData.text || ''}
                        onChange={(e) => handleFieldChange('text', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Summarize Pro ---------- */}
              {finalHeading(slug) === 'Summarize Pro' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Enter the Text you want to summarize
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Paste the text here"
                        multiline
                        rows={4}
                        value={formData.paragraph || ''}
                        onChange={(e) => handleFieldChange('paragraph', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Rewrite Article Plagiarism Free And Ai Detector Bypass ---------- */}
              {finalHeading(slug) === 'Rewrite Article Plagiarism Free And Ai Detector Bypass' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Provide your Article/Blogpost or any other content to rewrite.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the AI-produced content that you'd like to be revised to sound more human."
                        multiline
                        rows={4}
                        value={formData.article || ''}
                        onChange={(e) => handleFieldChange('article', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Rewrite Article Extreme Ai Bypass ---------- */}
              {finalHeading(slug) === 'Rewrite Article Extreme Ai Bypass' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Provide your Article/Blogpost or any other content to rewrite.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the AI-produced content that you'd like to be revised to sound more human."
                        multiline
                        rows={4}
                        value={formData.article || ''}
                        onChange={(e) => handleFieldChange('article', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* WEBSITE CONTENT */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Domain Name Ideas ---------- */}
              {finalHeading(slug) === 'Domain Name Ideas' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Describe what your Website or App is about?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type here a description of your website e.g. My website is an e-commerce Platform."
                        multiline
                        rows={4}
                        value={formData.about_website || ''}
                        onChange={(e) => handleFieldChange('about_website', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Enter the TLD or extention you want (like .com, in. .ai, .org) (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the AI-produced content that you'd like to be revised to sound more human."
                        value={formData.tld || ''}
                        onChange={(e) => handleFieldChange('tld', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Creative Home Page ---------- */}
              {finalHeading(slug) === 'Creative Home Page' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        value={formData.selling_or_promoting || ''}
                        onChange={(e) => handleFieldChange('selling_or_promoting', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Ideal Customer? (describe their interests)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Service Page Content ---------- */}
              {finalHeading(slug) === 'Service Page Content' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        value={formData.selling_or_promoting || ''}
                        onChange={(e) => handleFieldChange('selling_or_promoting', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Ideal Customer? (describe their interests)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: Implementing SpeedyChat's generated copy can result in a 200% to 300% increase in your conversion rate."
                        value={formData.benefits || ''}
                        onChange={(e) => handleFieldChange('benefits', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- About Us Page ---------- */}
              {finalHeading(slug) === 'About Us Page' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        value={formData.selling_or_promoting || ''}
                        onChange={(e) => handleFieldChange('selling_or_promoting', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        value={formData.describe_your_business || ''}
                        onChange={(e) =>
                          handleFieldChange('describe_your_business', e.target.value)
                        }
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Get Service Descriptions ---------- */}
              {finalHeading(slug) === 'Get Service Descriptions' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2"> What Service(s) do you Provide?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Consulting, Marketing, Design"
                        value={formData.service || ''}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        No. of Words for Each Service (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="20"
                        value={formData.no_of_word || ''}
                        onChange={(e) => handleFieldChange('no_of_word', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Individual Service Full Page ---------- */}
              {finalHeading(slug) === 'Individual Service Full Page' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        value={formData.product_services || ''}
                        onChange={(e) => handleFieldChange('product_services', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Maximum words</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Maximum words"
                        value={formData.max_word || ''}
                        onChange={(e) => handleFieldChange('max_word', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Image Content Of The Landing Page ---------- */}
              {finalHeading(slug) === 'Image Content Of The Landing Page' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter the content of your Website</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Paste your content here"
                        value={formData.content_of_website || ''}
                        onChange={(e) => handleFieldChange('content_of_website', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Maximum words</Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.art_form || ''}
                        onChange={(e) => handleFieldChange('art_form', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Photography">
                            Photography
                          </option>
                          <option key="" value="Illustration">
                            Illustration
                          </option>
                          <option key="" value="Watercolor">
                            Watercolor
                          </option>
                          <option key="" value="Oil Painting">
                            Oil Painting
                          </option>
                          <option key="" value="Conversational">
                            Conversational
                          </option>
                          <option key="" value="Comics">
                            Comics
                          </option>
                          <option key="" value="Pixar 3D">
                            Pixar 3D
                          </option>
                          <option key="" value="Digital Illustration">
                            Digital Illustration
                          </option>
                          <option key="" value="Artwork">
                            Artwork
                          </option>
                          <option key="" value="Paperwork">
                            Paperwork
                          </option>
                          <option key="" value="3D Paperwork">
                            3D Paperwork
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* EMAIL TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Generate Email ---------- */}
              {finalHeading(slug) === 'Generate Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Sender's name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Sender's Name"
                        value={formData.sender_name || ''}
                        onChange={(e) => handleFieldChange('sender_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Receiver's Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Receiver's Name"
                        value={formData.receiver_name || ''}
                        onChange={(e) => handleFieldChange('receiver_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Email Subject</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter subject"
                        value={formData.subject || ''}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                      />
                      <Typography variant="subtitle2">Email Outline</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Email Outline here"
                        multiline
                        rows={4}
                        value={formData.reason || ''}
                        onChange={(e) => handleFieldChange('reason', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Rewrite Email ---------- */}
              {finalHeading(slug) === 'Rewrite Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Paste your previous email</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Paste your previous email here to make it properly arranged with concise & clear points."
                        multiline
                        rows={4}
                        value={formData.previous_email || ''}
                        onChange={(e) => handleFieldChange('previous_email', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Reply To Email ---------- */}
              {finalHeading(slug) === 'Reply To Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Paste your received email</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Paste your previous email here to make it properly arranged with concise & clear points."
                        multiline
                        rows={4}
                        value={formData.previous_email || ''}
                        onChange={(e) => handleFieldChange('previous_email', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Sales Email V1 ---------- */}
              {finalHeading(slug) === 'Sales Email V1' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        multiline
                        rows={4}
                        value={formData.selling_promoting_product || ''}
                        onChange={(e) =>
                          handleFieldChange('selling_promoting_product', e.target.value)
                        }
                      />
                      <Typography variant="subtitle2">
                        Who is your Ideal Customer? (describe their interests)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
                        multiline
                        rows={4}
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Minimum Words</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Minimum Words"
                        value={formData.min_word || ''}
                        onChange={(e) => handleFieldChange('min_word', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter Maximum Words</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Maximum Words"
                        value={formData.max_word || ''}
                        onChange={(e) => handleFieldChange('max_word', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Sales Email V2 ---------- */}
              {finalHeading(slug) === 'Sales Email V2' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        multiline
                        rows={4}
                        value={formData.selling_promoting_product || ''}
                        onChange={(e) =>
                          handleFieldChange('selling_promoting_product', e.target.value)
                        }
                      />
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Ideal Customer? (describe their interests)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
                        multiline
                        rows={4}
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />

                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Promotion Email ---------- */}
              {finalHeading(slug) === 'Promotion Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Describe your Product / Service</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="What are you promoting, who are you targeting, and what is the main benefit?"
                        multiline
                        rows={4}
                        value={formData.product_or_service || ''}
                        onChange={(e) => handleFieldChange('product_or_service', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Email Subject Lines ---------- */}
              {finalHeading(slug) === 'Email Subject Lines' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What's the primary goal or reason you're reaching out to the recipient?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., collaboration, job offer, product introduction, etc."
                        value={formData.primary_goal || ''}
                        onChange={(e) => handleFieldChange('primary_goal', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What type of email are you planning to sent?
                      </Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.email_type || ''}
                        onChange={(e) => handleFieldChange('email_type', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Cold Outreach Emails">
                            Cold Outreach Emails
                          </option>
                          <option key="" value="Job Application Emails">
                            Job Application Emails
                          </option>
                          <option key="" value="Networking Follow-up Emails">
                            Networking Follow-up Emails
                          </option>
                          <option key="" value="Promotional Emails">
                            Promotional Emails
                          </option>
                          <option key="" value="Newsletter Emails">
                            Newsletter Emails
                          </option>
                          <option key="" value="Transactional Emails">
                            Transactional Emails (Order Confirmations; Receipts; Password Resets)
                          </option>
                          <option key="" value="Welcome Emails">
                            Welcome Emails (for new subscribers or customers)
                          </option>
                          <option key="" value="Feedback and Survey Emails">
                            Feedback and Survey Emails
                          </option>
                          <option key="" value="Event Invitation Emails">
                            Event Invitation Emails
                          </option>
                          <option key="" value="Re-engagement or Win-back Emails">
                            Re-engagement or Win-back Emails
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>

                      <Typography variant="subtitle2">
                        Please provide the draft of the email you're sending. (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the entire email if you've drafted."
                        multiline
                        rows={4}
                        value={formData.email_draft || ''}
                        onChange={(e) => handleFieldChange('email_draft', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Abandoned Cart Emails ---------- */}
              {finalHeading(slug) === 'Abandoned Cart Emails' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the entire email if you've drafted."
                        multiline
                        rows={4}
                        value={formData.selling_promoting_product || ''}
                        onChange={(e) =>
                          handleFieldChange('selling_promoting_product', e.target.value)
                        }
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Lead Magnet Ideas ---------- */}
              {finalHeading(slug) === 'Lead Magnet Ideas' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        value={formData.business_descriptions || ''}
                        onChange={(e) => handleFieldChange('business_descriptions', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Ideal Customer? (describe their interests)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: A local business owner who is in need of professional, creative, and effective website design to improve their online presence."
                        multiline
                        rows={4}
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Newsletter Email ---------- */}
              {finalHeading(slug) === 'Newsletter Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.business_descriptions || ''}
                        onChange={(e) => handleFieldChange('business_descriptions', e.target.value)}
                      />
                      <Typography variant="subtitle2"> What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        multiline
                        rows={4}
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        {' '}
                        Specify the theme (or the main topic )for this newsletter.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Summer Specials at our Coffee Shop"
                        multiline
                        rows={4}
                        value={formData.Themes || ''}
                        onChange={(e) => handleFieldChange('Themes', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What’s the 1st update or topic you want to cover in the newsletter?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Introduction of our new summer drink menu, featuring refreshing iced coffees."
                        multiline
                        rows={4}
                        value={formData.first_topic || ''}
                        onChange={(e) => handleFieldChange('first_topic', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What’s the 2nd update or topic you want to feature in the newsletter?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Buy One, Get One Free on all our pastries every Friday"
                        multiline
                        rows={4}
                        value={formData.second_topic || ''}
                        onChange={(e) => handleFieldChange('second_topic', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What’s the 3rd update or topic you want to feature in the newsletter?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="An invitation to our ‘Coffee Tasting Event’ where customers can sample different coffee beans sourced from local farms"
                        multiline
                        rows={4}
                        value={formData.third_topic || ''}
                        onChange={(e) => handleFieldChange('third_topic', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Cold Email ---------- */}
              {finalHeading(slug) === 'Cold Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What's the primary goal or reason you're reaching out to the recipient?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., collaboration, job offer, product introduction, etc."
                        value={formData.primary_goal || ''}
                        onChange={(e) => handleFieldChange('primary_goal', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Provide the full details and highlights of the person you're reaching out
                        to?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please enter person's profile details."
                        multiline
                        rows={4}
                        value={formData.ideal_customer || ''}
                        onChange={(e) => handleFieldChange('ideal_customer', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Describe yourself? (Include Name, Company or Organization, role, etc...)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please, briefly describe who you are."
                        multiline
                        rows={4}
                        value={formData.describe_your_self || ''}
                        onChange={(e) => handleFieldChange('describe_your_self', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What unique opportunity, benefit, or solution are you offering to the
                        recipient?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify the solution you provide or what you want to pitch"
                        value={formData.unique_opportunity || ''}
                        onChange={(e) => handleFieldChange('unique_opportunity', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        After reading your email, what specific action would you like the recipient
                        to take?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., schedule a call, reply to the email, check out a link, etc."
                        value={formData.specific_action || ''}
                        onChange={(e) => handleFieldChange('specific_action', e.target.value)}
                      />

                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Follow Up Cold Email ---------- */}
              {finalHeading(slug) === 'Follow Up Cold Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Please share the original cold email you sent.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste the email content you sent"
                        multiline
                        rows={4}
                        value={formData.original_cold_email || ''}
                        onChange={(e) => handleFieldChange('original_cold_email', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Did the recipient reply? If yes, please share their response. (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please write down the recipient's response"
                        multiline
                        rows={4}
                        value={formData.recipient_reply || ''}
                        onChange={(e) => handleFieldChange('recipient_reply', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Any new updates or offers for the follow-up? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please enter any new details or updates."
                        multiline
                        rows={4}
                        value={formData.new_update || ''}
                        onChange={(e) => handleFieldChange('new_update', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* APPLICATION CONTENT */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Application Writing ---------- */}
              {finalHeading(slug) === 'Application Writing' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Sender's name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Sender's Name"
                        value={formData.sender_name || ''}
                        onChange={(e) => handleFieldChange('sender_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Receiver's Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter Receiver's Name"
                        value={formData.receiver_name || ''}
                        onChange={(e) => handleFieldChange('receiver_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Application Subject</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Enter subject"
                        value={formData.subject || ''}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                      />
                      <Typography variant="subtitle2">Application Outline</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Application Outline here"
                        multiline
                        rows={4}
                        value={formData.reason || ''}
                        onChange={(e) => handleFieldChange('reason', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* E-COMMERCE TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Product Description ---------- */}
              {finalHeading(slug) === 'Product Description' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your product description</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Product Description"
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">Product Name?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc."
                        value={formData.product_name || ''}
                        onChange={(e) => handleFieldChange('product_name', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Tagline Generator ---------- */}
              {finalHeading(slug) === 'Tagline Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are you selling or promoting? (Include key features of your product or
                        service)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: We offer freshly baked cakes made with high-quality, locally-sourced ingredients. / We offer an intensive 3-month personalised fitness program designed specifically for your body type and fitness goals."
                        value={formData.selling_or_promoting || ''}
                        onChange={(e) => handleFieldChange('selling_or_promoting', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Optimize Ebay Listing ---------- */}
              {finalHeading(slug) === 'Optimize Ebay Listing' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: 3 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter Product Name or Keyword</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Apple iPhone 12 Pro Max"
                        value={formData.product_or_keyword || ''}
                        onChange={(e) => handleFieldChange('product_or_keyword', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        {' '}
                        List any specific features of the product (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: Weight, Size, Bundle set, UNIT, or any other specific information"
                        value={formData.specific_features_product || ''}
                        onChange={(e) =>
                          handleFieldChange('specific_features_product', e.target.value)
                        }
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Amazon Product Description ---------- */}
              {finalHeading(slug) === 'Amazon Product Description' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product Name?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., iPhone 12, Samsung Galaxy Note 20, etc.x"
                        value={formData.product_name || ''}
                        onChange={(e) => handleFieldChange('product_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        {' '}
                        Please describe your product, including its key features, benefits, and any
                        other relevant details.
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please provide a detailed description of your product."
                        value={formData.product_description || ''}
                        onChange={(e) => handleFieldChange('product_description', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Who is your Target Audience? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please specify your intended viewer group.  e.g., Young adults, Working professionals, Students etc."
                        value={formData.target_audience || ''}
                        onChange={(e) => handleFieldChange('target_audience', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* IDEA GENERATION */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Niche Idea Generator ---------- */}
              {finalHeading(slug) === 'Niche Idea Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What are you interested in?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., Health, Technology, Fashion etc.."
                        value={formData.interest || ''}
                        onChange={(e) => handleFieldChange('interest', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* IMAGE PROMPTS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Logo Design Ideas ---------- */}
              {finalHeading(slug) === 'Logo Design Ideas' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Product/Brand Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Type your Product/Brand name here"
                        value={formData.brand_name || ''}
                        onChange={(e) => handleFieldChange('brand_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">What's Your Business About?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Example: A landscaping company in Tempe Arizona"
                        value={formData.business_descriptions || ''}
                        onChange={(e) => handleFieldChange('business_descriptions', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Ai Art ---------- */}
              {finalHeading(slug) === 'Ai Art' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What subject do you want to have in the image?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="eg: flamingo in a busy street"
                        value={formData.image_subject || ''}
                        onChange={(e) => handleFieldChange('image_subject', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What action should the subject be doing? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="taking a photograph"
                        value={formData.action || ''}
                        onChange={(e) => handleFieldChange('action', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What action should the subject be doing? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="evening time with pink sky"
                        value={formData.time_day || ''}
                        onChange={(e) => handleFieldChange('time_day', e.target.value)}
                      />
                      <Typography variant="subtitle2">Which art form to use?</Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.art_form || ''}
                        onChange={(e) => handleFieldChange('art_form', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Photography">
                            Photography
                          </option>
                          <option key="" value="Illustration">
                            Illustration
                          </option>
                          <option key="" value="Watercolor">
                            Watercolor
                          </option>
                          <option key="" value="Oil Painting">
                            Oil Painting
                          </option>
                          <option key="" value="Conversational">
                            Conversational
                          </option>
                          <option key="" value="Comics">
                            Comics
                          </option>
                          <option key="" value="Pixar 3D">
                            Pixar 3D
                          </option>
                          <option key="" value="Digital Illustration">
                            Digital Illustration
                          </option>
                          <option key="" value="Artwork">
                            Artwork
                          </option>
                          <option key="" value="Paperwork">
                            Paperwork
                          </option>
                          <option key="" value="3D Paperwork">
                            3D Paperwork
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* RE-PURPOSE CONTENT */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Video To Article Converter ---------- */}
              {finalHeading(slug) === 'Video To Article Converter' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What are you interested in?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: 0:00 - Intro"
                        value={formData.video_transcript || ''}
                        onChange={(e) => handleFieldChange('video_transcript', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Article To Video Script Convertor ---------- */}
              {finalHeading(slug) === 'Article To Video Script Convertor' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your whole article below</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: 0:00 - Intro"
                        value={formData.article || ''}
                        onChange={(e) => handleFieldChange('article', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Blog To Reels Script ---------- */}
              {finalHeading(slug) === 'Blog To Reels Script' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your blog post or article</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="blog post or article you want to convert into a video script"
                        value={formData.blog_post || ''}
                        onChange={(e) => handleFieldChange('blog_post', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Youtube Video To Blog Post ---------- */}
              {finalHeading(slug) === 'Youtube Video To Blog Post' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Provide the YouTube video transcript
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Please provide the YouTube video transcript that needs to be transformed into a blog post."
                        value={formData.yt_video || ''}
                        onChange={(e) => handleFieldChange('yt_video', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* HR TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Job Description Generator ---------- */}
              {finalHeading(slug) === 'Job Description Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_name || ''}
                        onChange={(e) => handleFieldChange('company_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Tell about your Company?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="We make saas products on ai based content generation"
                        value={formData.about_company || ''}
                        onChange={(e) => handleFieldChange('about_company', e.target.value)}
                      />
                      <Typography variant="subtitle2">Requirements</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="2-5 years of experience in developing react application. Need to have ability to work individually"
                        value={formData.requirements || ''}
                        onChange={(e) => handleFieldChange('requirements', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Interview Scheduling Email Generator ---------- */}
              {finalHeading(slug) === 'Interview Scheduling Email Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_name || ''}
                        onChange={(e) => handleFieldChange('company_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What is the interview date and time?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: October 19, 11:00AM"
                        value={formData.Interview_date_time || ''}
                        onChange={(e) => handleFieldChange('Interview_date_time', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What is the interview address? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: 1600 Pennsylvania Avenue NW, Washington, DC, 20500"
                        value={formData.interview_address || ''}
                        onChange={(e) => handleFieldChange('interview_address', e.target.value)}
                      />
                      <Typography variant="subtitle2">What is the interview mode?</Typography>

                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.Interview_mode || ''}
                        onChange={(e) => handleFieldChange('Interview_mode', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Offline">
                            Offline
                          </option>
                          <option key="" value="Online">
                            Online
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>

                      <Typography variant="subtitle2">
                        Any other information you want to add ? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: Dress code: Formal"
                        value={formData.other_information || ''}
                        onChange={(e) => handleFieldChange('other_information', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Employee Confirmation Email ---------- */}
              {finalHeading(slug) === 'Employee Confirmation Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_Name || ''}
                        onChange={(e) => handleFieldChange('company_Name', e.target.value)}
                      />
                      <Typography variant="subtitle2">What is your employee name ?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Rahul, Mohit"
                        value={formData.employee_name || ''}
                        onChange={(e) => handleFieldChange('employee_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">Work location</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Downtown Manhattan, New York"
                        value={formData.work_location || ''}
                        onChange={(e) => handleFieldChange('work_location', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- On Boarding Process Email ---------- */}
              {finalHeading(slug) === 'On Boarding Process Email' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_Name || ''}
                        onChange={(e) => handleFieldChange('company_Name', e.target.value)}
                      />
                      <Typography variant="subtitle2">What is your employee name ?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Rahul, Mohit"
                        value={formData.employee_name || ''}
                        onChange={(e) => handleFieldChange('employee_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">Work location</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Downtown Manhattan, New York"
                        value={formData.work_location || ''}
                        onChange={(e) => handleFieldChange('work_location', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What is the joining date and Reporting time?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: July 10 2023, 9:00 AM"
                        value={formData.reporting_time || ''}
                        onChange={(e) => handleFieldChange('reporting_time', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Any other information you want to add ?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: Dress code: Formal"
                        value={formData.other_information || ''}
                        onChange={(e) => handleFieldChange('other_information', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Job Rejection Email Generator ---------- */}
              {finalHeading(slug) === 'Job Rejection Email Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_Name || ''}
                        onChange={(e) => handleFieldChange('company_Name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Employee Survey Questionnaire Generator ---------- */}
              {finalHeading(slug) === 'Employee Survey Questionnaire Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your survey objectives?</Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.survey_objectives || ''}
                        onChange={(e) => handleFieldChange('survey_objectives', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="Improving Workplace Morale">
                            Improving Workplace Morale
                          </option>
                          <option key="" value="Identifying Areas of Concern">
                            Identifying Areas of Concern
                          </option>
                          <option key="" value="Assessing Employee Engagement">
                            Assessing Employee Engagement
                          </option>
                          <option key="" value="Evaluating Communication Effectiveness">
                            Evaluating Communication Effectiveness
                          </option>
                          <option key="" value="Measuring Employee Well-being">
                            Measuring Employee Well-being
                          </option>
                          <option key="" value="Identifying Training and Development Needs">
                            Identifying Training and Development Needs
                          </option>
                          <option key="" value="Evaluating Diversity and Inclusion">
                            Evaluating Diversity and Inclusion
                          </option>
                          <option key="" value="Understanding Career Growth and Advancement">
                            Understanding Career Growth and Advancement
                          </option>
                          <option key="" value="Evaluating Work Environment and Facilities">
                            Evaluating Work Environment and Facilities
                          </option>
                          <option key="" value="Measuring Job Performance">
                            Measuring Job Performance
                          </option>
                          <option key="" value="Improving Employee Benefits">
                            Improving Employee Benefits
                          </option>
                          <option key="" value="Measuring Employee Retention Factors">
                            Measuring Employee Retention Factors
                          </option>
                          <option key="" value="Assessing Team Dynamics">
                            Assessing Team Dynamics
                          </option>
                          <option key="" value="Measuring Employee Motivation">
                            Measuring Employee Motivation
                          </option>
                          <option key="" value="Monitoring Employee Satisfaction Over Time">
                            Monitoring Employee Satisfaction Over Time
                          </option>
                          <option key="" value="Evaluating Workload Distribution">
                            Evaluating Workload Distribution
                          </option>
                          <option key="" value="Identifying Leadership Potential">
                            Identifying Leadership Potential
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>
                      <Typography variant="subtitle2">What is your Industry or Field?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Technology, Education, Education, etc"
                        value={formData.Industry_or_Field || ''}
                        onChange={(e) => handleFieldChange('Industry_or_Field', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Employee Referral Email Generator ---------- */}
              {finalHeading(slug) === 'Employee Referral Email Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_name || ''}
                        onChange={(e) => handleFieldChange('company_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />

                      <Typography variant="subtitle2">
                        What are the roles and responsibilities of the job?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Designing and implementing software solutions. Writing clean and maintainable code using best practices."
                        value={formData.roles_responsibilities || ''}
                        onChange={(e) =>
                          handleFieldChange('roles_responsibilities', e.target.value)
                        }
                      />
                      <Typography variant="subtitle2">
                        What are the eligibility criteria for the job?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Minimum of 2 years experience in a related role."
                        value={formData.eligibility_criteria || ''}
                        onChange={(e) => handleFieldChange('eligibility_criteria', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Any other information you want to add? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: Dress code: Formal"
                        value={formData.other_information || ''}
                        onChange={(e) => handleFieldChange('other_information', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- 'Exit Interview Questionnaire Generator ---------- */}
              {finalHeading(slug) === 'Exit Interview Questionnaire Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">What is your Industry or Field?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Technology ,Education, Education, etc"
                        value={formData.Industry_or_Field || ''}
                        onChange={(e) => handleFieldChange('Industry_or_Field', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- 'Interview Assessment Questionnaire Generator ---------- */}
              {finalHeading(slug) === 'Interview Assessment Questionnaire Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">Tell us about your experience?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: Fresher, 2 years of experience"
                        value={formData.your_experience || ''}
                        onChange={(e) => handleFieldChange('your_experience', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- 'Interview Feedback Or Ai Assesment Feedback ---------- */}
              {finalHeading(slug) === 'Interview Feedback Or Ai Assesment Feedback' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">Enter your meeting Transcript</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="g: Enter your interview transcript here"
                        value={formData.meeting_transcript || ''}
                        onChange={(e) => handleFieldChange('meeting_transcript', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Fun Friday Ideas  ---------- */}
              {finalHeading(slug) === 'Fun Friday Ideas' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        Where would you prefer the Fun Friday event to take place?
                      </Typography>
                      <Field.Select
                        native
                        name="category"
                        InputLabelProps={{ shrink: true }}
                        value={formData.fun_friday || ''}
                        onChange={(e) => handleFieldChange('fun_friday', e.target.value)}
                      >
                        <optgroup key="" label="">
                          <option key="" value="">
                            Select
                          </option>
                          <option key="" value="At the office">
                            At the office
                          </option>
                          <option key="" value="Open space (Eg: Play ground)">
                            Open space (Eg: Play ground)
                          </option>
                          <option key="" value="Virtually (online)">
                            Virtually (online)
                          </option>
                          <option key="" value="Other">
                            Other
                          </option>
                        </optgroup>
                      </Field.Select>
                      <Typography variant="subtitle2">
                        What is your group size / how many people are participating?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="10 members"
                        value={formData.participating || ''}
                        onChange={(e) => handleFieldChange('participating', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        How long do you have to prepare for the event?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: 1 day, 3 hours, etc."
                        value={formData.duration || ''}
                        onChange={(e) => handleFieldChange('duration', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        How long is the event going to be?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: 1 day, 1 hour, 1 week long (like chris ma & chris child)"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Anything else you want to note? (Optional)
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: I don’t want any games which can clutter the office / mess with the office"
                        value={formData.other_things || ''}
                        onChange={(e) => handleFieldChange('other_things', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* ---------- Potential Candidate Reach Out Email Generator  ---------- */}
              {finalHeading(slug) === 'Potential Candidate Reach Out Email Generator' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Company Name</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="ABC company"
                        value={formData.company_name || ''}
                        onChange={(e) => handleFieldChange('company_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">Tell about your Company?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="We make saas products on ai based content generation"
                        value={formData.about_company || ''}
                        onChange={(e) => handleFieldChange('about_company', e.target.value)}
                      />
                      <Typography variant="subtitle2">Role</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Full Stack Developer"
                        value={formData.role || ''}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        What are the roles and responsibilities of the job?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Designing and implementing software solutions. Writing clean and maintainable code using best practices."
                        value={formData.roles_responsibilities || ''}
                        onChange={(e) =>
                          handleFieldChange('roles_responsibilities', e.target.value)
                        }
                      />
                      <Typography variant="subtitle2">what is the candidate name?</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: Rahul,Mohit"
                        value={formData.candidate_name || ''}
                        onChange={(e) => handleFieldChange('candidate_name', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Where/how you found their profile ?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: LinkedIn, Referral, Company Website"
                        value={formData.found_their_profile || ''}
                        onChange={(e) => handleFieldChange('found_their_profile', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        Tell more about the person you’re contacting ?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        multiline
                        rows={4}
                        placeholder="Eg: She has published several influential papers and leads a research team at the Green Earth Institute."
                        value={formData.more_about_the_person || ''}
                        onChange={(e) => handleFieldChange('more_about_the_person', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* MUSIC TOOLS */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Song Lyrics Designer ---------- */}
              {finalHeading(slug) === 'Song Lyrics Designer' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">
                        What is the concept, theme or idea for the song lyrics?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Friendship is an unbreakable bond."
                        value={formData.theme_or_idea || ''}
                        onChange={(e) => handleFieldChange('theme_or_idea', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        {' '}
                        What genre do you want for your song?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., pop, country, hip-hop, rock, jazz"
                        value={formData.genre || ''}
                        onChange={(e) => handleFieldChange('genre', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        How many verses would you like in the song?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Eg: 4"
                        value={formData.no_of_verses || ''}
                        onChange={(e) => handleFieldChange('no_of_verses', e.target.value)}
                      />
                      <Typography variant="subtitle2">
                        How would you like the overall mood or emotion of the song to feel?
                      </Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="e.g., uplifting, happy, sad, calm, energetic etc"
                        value={formData.mood_or_emotion || ''}
                        onChange={(e) => handleFieldChange('mood_or_emotion', e.target.value)}
                      />
                      <SelectField
                        setFormData={setFormData}
                        formData={formData}
                        showLanguage
                        showTone={false}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}

              {/* -------------------------------------------------------------------------------------- */}
              {/* WEB STORY */}
              {/* -------------------------------------------------------------------------------------- */}

              {/* ---------- Generate Web Story ---------- */}
              {finalHeading(slug) === 'Generate Web Story' && (
                <Form methods={methods} onSubmit={handleSubmit}>
                  <Stack spacing={3} sx={{ p: isSmallScreen ? 0 : 3, pl: 0 }}>
                    <Stack spacing={1.5}>
                      <Typography variant="subtitle2">Enter your URL</Typography>
                      <Field.Text
                        disabled={_id ? true : false}
                        name="title"
                        placeholder="Please paste your copied URL here E.g. https://en.wikipedia.org/wiki/Internet"
                        value={formData.url || ''}
                        onChange={(e) => handleFieldChange('url', e.target.value)}
                      />
                    </Stack>
                  </Stack>
                </Form>
              )}
              <Box
                width={isSmallScreen ? '100%' : '95%'}
                margin={isSmallScreen ? 'auto' : '0'}
                mt={isSmallScreen ? 3 : 1}
              >
                <LoadingButton
                  type="submit"
                  variant="contained"
                  size="large"
                  loading={isSubmitting}
                  fullWidth
                  disabled={!disable}
                >
                  Create Content
                </LoadingButton>
              </Box>
            </Form>
          </Box>
        </Card>
        {humanizeLoading ? (
          <LoadingScreen />
        ) : (
          <Box flex={1} sx={{ flexBasis: '100%' }}>
            <Form sx={{ width: '100%' }} methods={methods} onSubmit={handleSubmit}>
              <Stack
                sx={{
                  width: '100%',
                  // position: { md: 'fixed' }, // Fixed position for medium screens and above
                  pr: { xs: 0, md: 0 }, // Padding-right 0 for xs, 5 for md and above
                  pt: { xs: 4, md: 0 }, // Padding-top 4 for xs, 0 for md and above
                }}
                spacing={1.5}
              >
                <Box
                  sx={{
                    width: { xs: '100%', sm: '100%', md: '100%' },
                    flexGrow: 1,
                    display: { xs: 'flex' },
                    justifyContent: { xs: 'center', md: 'flex-start' },
                    marginTop: { xs: '60px', md: '0px' },
                  }}
                >
                  {finalHeading(slug) === 'Blog Content Calendar' && output !== '' ? (
                    <div
                      contentEditable
                      className="ql-editor"
                      dangerouslySetInnerHTML={{
                        __html: showHumanizedContent ? humanizedContent : output,
                      }}
                      style={{
                        maxWidth: '670px',
                        margin: 'auto',
                        padding: '20px',
                        border: '1px solid #ccc',
                        borderRadius: '8px',
                        height: '500px',
                        overflowY: 'auto',
                        scrollbarWidth: 'none', // For Firefox
                        msOverflowStyle: 'none', // For Internet Explorer and Edge
                      }}
                      onBlur={(e) => {
                        const content = e.target.innerHTML;
                        handleEditorChange(content);
                        setOutput(content);
                        setValue(content);
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: '100%',
                        maxWidth: '670px',
                        height: '500px',
                        '& .ql-toolbar': {
                          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.background.paper : '#fff',
                          borderColor: theme.palette.mode === 'dark' ? theme.palette.divider : '#ccc',
                          borderRadius: '8px 8px 0 0',
                        },
                        '& .ql-container': {
                          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.background.paper : '#fff',
                          borderColor: theme.palette.mode === 'dark' ? theme.palette.divider : '#ccc',
                          borderRadius: '0 0 8px 8px',
                          color: theme.palette.text.primary,
                        },
                        '& .ql-editor': {
                          color: theme.palette.text.primary,
                          minHeight: '400px',
                        },
                        '& .ql-editor.ql-blank::before': {
                          color: theme.palette.text.secondary,
                        },
                        // Toolbar button styles
                        '& .ql-toolbar .ql-stroke': {
                          stroke: theme.palette.mode === 'dark' ? theme.palette.text.primary : '#444',
                        },
                        '& .ql-toolbar .ql-fill': {
                          fill: theme.palette.mode === 'dark' ? theme.palette.text.primary : '#444',
                        },
                        '& .ql-toolbar .ql-picker-label': {
                          color: theme.palette.mode === 'dark' ? theme.palette.text.primary : '#444',
                        },
                        '& .ql-toolbar .ql-picker-options': {
                          backgroundColor: theme.palette.mode === 'dark' ? theme.palette.background.paper : '#fff',
                          borderColor: theme.palette.mode === 'dark' ? theme.palette.divider : '#ccc',
                        },
                        '& .ql-toolbar .ql-picker-item': {
                          color: theme.palette.mode === 'dark' ? theme.palette.text.primary : '#444',
                        },
                        // Hover states
                        '& .ql-toolbar button:hover .ql-stroke': {
                          stroke: theme.palette.primary.main,
                        },
                        '& .ql-toolbar button:hover .ql-fill': {
                          fill: theme.palette.primary.main,
                        },
                        '& .ql-toolbar button.ql-active .ql-stroke': {
                          stroke: theme.palette.primary.main,
                        },
                        '& .ql-toolbar button.ql-active .ql-fill': {
                          fill: theme.palette.primary.main,
                        },
                      }}
                    >
                      <ReactQuill
                        theme="snow"
                        value={showHumanizedContent ? humanizedContent : output}
                        onChange={(content) => {
                          handleEditorChange(content);
                          setOutput(content);
                          setValue(content);
                        }}
                        style={{
                          width: '100%',
                          height: '100%',
                        }}
                        readOnly={isDisabled && !responseReceived && !isGenerating}
                      />
                    </Box>
                  )}

                  {output && humanizedContent === null && (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'fixed',
                        bottom: { xs: 16, sm: 20, md: 24 },
                        right: { xs: 16, sm: 20, md: 24 },
                        zIndex: 1000,
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease-in-out',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        },
                      }}
                      onClick={handleHumanizeContent}
                      title="Click here to humanize this content"
                    >
                      <Box
                        sx={{
                          backgroundColor: '#43ccb4',
                          width: { xs: 45, sm: 50, md: 56 },
                          height: { xs: 45, sm: 50, md: 56 },
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 12px rgba(67, 204, 180, 0.3)',
                          transition: 'box-shadow 0.2s ease-in-out',
                          '&:hover': {
                            boxShadow: '0 6px 16px rgba(67, 204, 180, 0.4)',
                          },
                        }}
                      >
                        <IconButton size="large" sx={{ color: '#fff', p: 0 }}>
                          <Iconify icon="material-symbols:auto-awesome" width={{ xs: 22, sm: 24, md: 26 }} />
                        </IconButton>
                      </Box>
                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: { xs: '0.65rem', sm: '0.75rem', md: '0.875rem' },
                          fontWeight: 600,
                          color: '#43ccb4',
                          textAlign: 'center',
                          letterSpacing: 0.5,
                        }}
                      >
                        HUMANIZE
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Stack>
            </Form>
          </Box>
        )}
      </Box>

      <Dialog fullWidth maxWidth="xs" open={showDialog} onClose={handleDialogCancel}>
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            fontWeight: 600,
          }}
        >
          {
            // !selectedModelObject?.isFree && !activeSubscription?.is_active && amount < price ? (
            //   <>
            //     <WarningAmberOutlinedIcon color="warning" />
            //     Top Up Required
            //   </>
            // ) :
            !selectedModelObject?.isFree && amount < price ? (
              <>
                <MonetizationOnIcon color="warning" />
                Top Up Required
              </>
            ) : !selectedModelObject?.isFree && (dailyLimit || amount >= price) ? (
              <>
                <MonetizationOnIcon color="warning" />
                Confirm Credit Deduction
              </>
            ) : (
              <>
                <AccessTimeIcon color="warning" />
                Free Limit Notice
              </>
            )
          }
        </DialogTitle>
        <DialogContent>
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <ChatBubbleOutlineIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {/* Free Model & Within Daily Limit */}
              {!dailyLimit &&
                selectedModelObject?.isFree === true &&
                `You are using ${dailyFreeLimitCount + 1} out of ${DAILY_FREE_AI_ASSISTANT_LIMIT?.price} daily free limits.`}

              {/* Not Free Model & Has Credit */}
              {!dailyLimit &&
                amount > price &&
                selectedModelObject?.isFree === false &&
                `The amount to be deducted is ${price} credits. Do you want to proceed?`}

              {/* Not Free Model & No Credit & Has Active Sub */}
              {!dailyLimit &&
                amount < price &&
                selectedModelObject?.isFree === false &&
                'You don’t have enough credits to continue. Please top up.'}

              {/* Not Free Model & No Credit & No Active Sub */}
              {!dailyLimit &&
                amount < price &&
                selectedModelObject?.isFree === false &&
                !activeSubscription?.is_active &&
                'You need an active subscription to add credits to your account.'}

              {/* Daily Limit Reached & Has Credit & Not Free */}
              {dailyLimit &&
                amount > price &&
                selectedModelObject?.isFree === false &&
                `The amount to be deducted is ${price} credits. Do you want to proceed?`}

              {/* Daily Limit Reached & No Credit */}
              {/* {dailyLimit &&
                amount < price &&
                selectedModelObject?.isFree === false &&
                activeSubscription?.is_active &&
                'You don’t have enough credits to continue. Please top up.'} */}

              {dailyLimit &&
                amount < price &&
                selectedModelObject?.isFree === false &&
                !activeSubscription?.is_active &&
                'You don’t have enough credits to continue. Please top up.'}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {!activeSubscription?.is_active
              ? ' Please subscribe to a plan to unlock credit top-ups and other premium features.'
              : dailyLimit || selectedModelObject.isFree === false
                ? 'Unlock more responses and continue your experience without interruptions.'
                : 'Keep exploring! You have more free limits available today.'}
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleDialogCancel}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDialogConfirm}
            endIcon={<MonetizationOnIcon />}
            autoFocus
          >
            {!activeSubscription?.is_active && !selectedModelObject.isFree && price > amount
              ? 'Top Up Now'
              : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* <Dialog open={dialogOpen} onClose={handleHumanizeDialogCancel}>
        <DialogTitle>Humanize Content</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {requiredCredits <= amount
              ? `Your document comprises ${strippedTextLength} words. Deductions are calculated at ${price} credits per 100 words. Confirm to proceed with deductions as necessary.`
              : `You have ${amount} credits, but you need ${requiredCredits} credits. Please top up your wallet.`}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleHumanizeDialogCancel} color="primary">
            Cancel
          </Button>
          <Button onClick={handleHumanizeDialogConfirm} color="primary">
            Confirm
          </Button>
        </DialogActions>
      </Dialog> */}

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
      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
      {/* Humanize: Insufficient Credits Dialog */}
      <InsufficientCreditsDialog
        open={insufficientCreditsOpen}
        onClose={() => setInsufficientCreditsOpen(false)}
      />
      {/* Humanize: Credit Deduction Dialog */}
      <CreditDeductionDialog
        open={humanizeDialogOpen}
        onClose={() => setHumanizeDialogOpen(false)}
        onConfirm={proceedWithHumanize}
        price={requiredCredits}
        confirmText="Confirm"
        description={`This content has ${strippedTextLength} words. Proceeding will deduct ${requiredCredits} credits (${humanizePrice} credits per 100 words). Do you want to continue?`}
        caption="This action will deduct credits for humanizing your content."
      />
    </DashboardContent>
  );
}
