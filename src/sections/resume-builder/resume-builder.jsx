import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Stack,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Menu,
  MenuItem,
  useTheme,
  Card,
  Skeleton,
} from '@mui/material';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import {
  NoteAdd,
  Download,
  Delete,
  Search,
  MoreVert,
  Edit,
  TextSnippetOutlined,
  EuroSymbol,
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllResumes,
  getUploadedResumeJson,
  updateResume,
} from 'src/redux/aiToolsReducer/action';
import { deletePaidToolsRes } from 'src/redux/aiAssistantReducer/action';
import { toast } from 'sonner';
import { Router, useNavigate } from 'react-router';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { ViewList, ViewModule } from '@mui/icons-material';
import {
  Work,
  CloudUpload,
  LinkedIn,
  AccountBalanceWallet,
  Description,
} from '@mui/icons-material';
import { Dialog, DialogTitle, DialogContent, DialogActions, LinearProgress } from '@mui/material';
import { Iconify } from 'src/components/iconify';

import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import 'pdfjs-dist/build/pdf.worker.entry';
pdfjsLib.GlobalWorkerOptions.workerSrc =
  window.location.origin + '/node_modules/pdfjs-dist/build/pdf.worker.entry.js';

import { Viewer, Worker, ViewMode } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/toolbar/lib/styles/index.css';
import '@react-pdf-viewer/page-navigation/lib/styles/index.css';
import '@react-pdf-viewer/thumbnail/lib/styles/index.css';
// import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { useBoolean } from 'src/hooks/use-boolean';
import { FileManagerNewFolderDialog } from '../file-manager/file-manager-new-folder-dialog';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import AuthModal from 'src/components/authModal/authModal';
import axios from 'axios';
import SideLabel from 'src/components/sideLabel/sideLabel';
import jsPDF from 'jspdf';
import Temp1Download from './templates/downloadTemplates/temp1Download';
import Temp2Download from './templates/downloadTemplates/temp2Download';
import EuroPassDownload from './templates/downloadTemplates/euroPassDownload';
import { pdf } from '@react-pdf/renderer';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const formatTimeAgo = (dateString) => {
  if (!dateString) return '';

  // Convert UTC to local time
  const utcDate = new Date(dateString);
  const localDate = new Date(utcDate.getTime() - utcDate.getTimezoneOffset() * 60000);
  const now = new Date();
  const diffMs = now - localDate;

  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 60) return `a few seconds ago`;
  if (diffMin < 60) return `${diffMin} min${diffMin === 1 ? '' : 's'} ago`;
  if (diffHour < 24) return `${diffHour} hour${diffHour === 1 ? '' : 's'} ago`;
  if (diffDay < 30) return `${diffDay} day${diffDay === 1 ? '' : 's'} ago`;
  if (diffMonth < 12) return `${diffMonth} month${diffMonth === 1 ? '' : 's'} ago`;
  return `${diffYear} year${diffYear === 1 ? '' : 's'} ago`;
};

const stripHtml = (html) => {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent || div.innerText || '';
};

export const ResumeBuilder = () => {
  const newFolder = useBoolean();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [sortKey, setSortKey] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedIds, setSelectedIds] = useState([]);
  const [showStartModal, setShowStartModal] = useState(false);
  const [view, setView] = useState('list');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuIndex, setMenuIndex] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [showLinkedInModal, setShowLinkedInModal] = useState(false);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [showProcessingModal, setShowProcessingModal] = useState(false);
  const [processingMsg, setProcessingMsg] = useState('');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState({ open: false, resume: null, index: null });
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [atsLoading, setAtsLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [resumeJsonForTemplate, setResumeJsonForTemplate] = useState(null);
  const [startBlankPending, setStartBlankPending] = useState(false);
  const [pendingStartModal, setPendingStartModal] = useState(false);
  const [showCreditConfirmModal, setShowCreditConfirmModal] = useState(false);
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [pendingTemplate, setPendingTemplate] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const { user, token, isAuth, account, allMessage } = useSelector((store) => store.AuthReducer);
  logger.log("token", token);
  const price = allMessage
    .filter((tool) => tool.tool_name === 'Resume Builder')
    .map((tool) => tool.price)[0];
  const TEMPLATES = Array.from({ length: 2 }, (_, i) => ({
    key: `temp${i + 1}`,
    label: `Temp ${i + 1}`,
    image: `/public/assets/template${i + 1}.png`,
    price: price,
  }));
  const { resumeAllFiles } = useSelector((store) => store.AiToolsReducer);
  const [resumes, setResumes] = useState(Array.isArray(resumeAllFiles) ? resumeAllFiles : []);
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedIds(filteredRows.map((r) => r._id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (event, id) => {
    if (event.target.checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((selectedId) => selectedId !== id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    setDeletingId('bulk');
    logger.log('selectedIds', selectedIds);
    try {
      const finaldata = JSON.stringify(selectedIds).replace(/'/g, '"');
      const payload = { finaldata: finaldata, name: 'resume_data' };
      // const payload = { finaldata: selectedIds, name: 'resume_data' };
      await dispatch(deletePaidToolsRes(payload, token));
      dispatch(getAllResumes(token));
      toast.success('Selected documents deleted successfully!');
      setSelectedIds([]);
    } catch (error) {
      alert('Failed to delete selected resumes. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => {
    setLoadingResumes(true);
    dispatch(getAllResumes(token)).finally(() => setLoadingResumes(false));
  }, [dispatch, token]);

  useEffect(() => {
    setResumes(Array.isArray(resumeAllFiles) ? resumeAllFiles : []);
  }, [resumeAllFiles]);

  // Tabs logic
  const tabLabels = [
    'All documents',
    //  'Resumes', 'Cover letters'
  ];

  const allDocs = resumes;
  const resumesTab = resumes.filter((r) => r.document_type === 'Resume');
  const coverLettersTab = resumes.filter((r) => r.document_type === 'Cover Letter');
  const tabData = [allDocs, resumesTab, coverLettersTab];

  // Search filter
  const filteredRows = tabData[tab].filter((resume) =>
    stripHtml(resume.file_name || '')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const isAllSelected = filteredRows.length > 0 && selectedIds.length === filteredRows.length;

  const handleMenuClick = (event, index) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setMenuIndex(index);
  };

  const handleMenuClose = (event) => {
    event?.stopPropagation();
    setAnchorEl(null);
    setMenuIndex(null);
  };

  const handleCardClick = (resume) => {
    logger.log('Navigating to edit resume:', resume);
    if (resume.euro_cv === true) {
      // setOldResumeData(null);
      navigate(`/ai-tools/resume-builder/edit/${resume._id}`, {
        state: {
          resumeData: resume.resume_json,
          resumeId: resume._id,
          template: 'europass',
          isEuroPass: true,
        },
      });
      // navigate(`/ai-tools/resume-builder/euro-pass-edit/${resume._id}`, {
      //   state: { resumeData: resume.resume_json, resumeId: resume._id },
      // });
    } else {
      navigate(`/ai-tools/resume-builder/edit/${resume._id}`, {
        state: { resumeData: resume.resume_json, resumeId: resume._id },
      });
    }
  };

  const handleDownload = async (resume, index) => {
    logger.log('Resume data:', resume);
    setDownloadingId(index);

    try {
      // Get template from resume data
      const template = resume.resume_json.templateName;

      logger.log(
        'Using template:',
        template,
        resume.resume_json.designPanelConfig,
        resume.resume_json
      );

      // Select appropriate download component based on template
      let DownloadComponent = null;
      switch (template.toLowerCase()) {
        case '0':
        case 'temp1':
          DownloadComponent = (
            <Temp1Download
              data={resume.resume_json}
              design={resume.resume_json.designPanelConfig}
            />
          );
          break;

        case '1':
        case 'temp2':
          DownloadComponent = (
            <Temp2Download
              data={resume.resume_json}
              design={resume.resume_json.designPanelConfig}
            />
          );
          break;

        case 'europass':
          DownloadComponent = (
            <EuroPassDownload
              data={resume.resume_json}
              design={resume.resume_json.designPanelConfig}
            />
          );
          break;

        default:
          alert('PDF download not supported for this template.');
          setDownloadingId(null);

          return;
      }

      // Generate PDF if we have a template component
      const blob = await pdf(DownloadComponent).toBlob();
      logger.log('Generated blob:', blob);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${resume.file_name || 'resume'}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      logger.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = async (resume, index) => {
    setDeletingId(index);
    try {
      const deleteitem = [];
      deleteitem.push(resume._id);
      const finaldata = JSON.stringify(deleteitem).replace(/'/g, '"');
      const payload = { finaldata: finaldata, name: 'resume_data' };
      await dispatch(deletePaidToolsRes(payload, token));
      dispatch(getAllResumes(token));
      toast.success('Document deleted successfully!');
      setResumes((prev) => prev.filter((_, idx) => idx !== index));
    } catch (error) {
      alert('Failed to delete resume. Please try again.');
    } finally {
      setDeletingId(null);
      setAnchorEl(null);
      setMenuIndex(null);
    }
  };

  const fileInputRef = React.useRef(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 1. File size check (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File must be less than 10MB.');
      return;
    }

    setAtsLoading(true);
    setShowProcessingModal(true);
    setProcessingMsg('Checking your file...');
    setProcessingProgress(10);

    try {
      let pdfFile = file;

      // 2. If the file is an image, convert to PDF
      if (file.type.startsWith('image/')) {
        setProcessingMsg('Converting image to PDF...');
        setProcessingProgress(20);

        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = URL.createObjectURL(file);
        });

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });
        const imgData = canvas.toDataURL('image/jpeg', 0.9);
        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);

        // Convert PDF to Blob for upload
        pdfFile = pdf.output('blob');
        pdfFile = new File([pdfFile], file.name.replace(/\.[^/.]+$/, '.pdf'), { type: 'application/pdf' });
      }

      // 3. File size check (max 10MB) after conversion
      if (pdfFile.size > 10 * 1024 * 1024) {
        setShowProcessingModal(false);
        setAtsLoading(false);
        toast.error('File must be less than 10MB.');
        return;
      }

      setProcessingMsg('Validating PDF...');
      setProcessingProgress(30);

      // 4. PDF-specific validations (page count, corruption, password)
      try {
        const arrayBuffer = await pdfFile.arrayBuffer();
        const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer, password: '' }).promise;

        if (pdfDoc.numPages > 5) {
          setShowProcessingModal(false);
          setAtsLoading(false);
          toast.error('PDF must be 5 pages or less.');
          return;
        }

        // (Optional) Password protection check
        if (pdfDoc._transport._params.password && pdfDoc._transport._params.password.length > 0) {
          setShowProcessingModal(false);
          setAtsLoading(false);
          toast.error('PDF is password protected.');
          return;
        }
      } catch (err) {
        setShowProcessingModal(false);
        setAtsLoading(false);
        toast.error('PDF is corrupt or cannot be processed.');
        return;
      }

      // --- If all validations pass, proceed with ATS analysis ---
      setProcessingMsg('Preparing to analyze your resume...');
      setProcessingProgress(40);

      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setProcessingProgress(50);
        setProcessingMsg('Uploading resume file...');

        await new Promise((resolve) => setTimeout(resolve, 800));
        setProcessingProgress(60);
        setProcessingMsg('Analyzing content with ATS system...');

        const formData = new FormData();
        formData.append('files', pdfFile);

        // Simulate progress during API call
        const apiPromise = axios.post(`${API_KEY}get/ats/score/`, formData, {
          headers: {
            Authorization: `Bearer ${token?.access}`,
          },
        });

        const progressInterval = setInterval(() => {
          setProcessingProgress((prev) => {
            if (prev < 85) {
              const increment = Math.random() * 8 + 2;
              const newProgress = Math.min(prev + increment, 85);

              if (newProgress > 60 && newProgress <= 75) {
                setProcessingMsg('Evaluating keywords and formatting...');
              } else if (newProgress > 75) {
                setProcessingMsg('Generating detailed analysis...');
              }

              return newProgress;
            }
            return prev;
          });
        }, 800);

        const response = await apiPromise;
        clearInterval(progressInterval);

        setProcessingProgress(100);
        setProcessingMsg('Analysis complete! Redirecting...');
        await new Promise((resolve) => setTimeout(resolve, 500));

        navigate('/ai-tools/resume-builder/ats-checker', {
          state: {
            file: pdfFile,
            response: response.data.msg,
          },
        });
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to analyze resume');
      } finally {
        setAtsLoading(false);
        setShowProcessingModal(false);
        setProcessingProgress(0);
        setProcessingMsg('');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    } catch (err) {
      setShowProcessingModal(false);
      setAtsLoading(false);
      toast.error('File is corrupt or cannot be processed.');
    }
  };

  const handleAtsChecker = () => {
    // Trigger file input click
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleCreateNewClick = () => {
    logger.log('hello');
    if (resumes.length >= 1) {
      setShowTemplateModal(true);
      setSelectedTemplate('');
      setPendingStartModal(true);
    } else if (
      resumes.length === 0
      // && activeSubscription.is_active
    ) {
      navigate('/ai-tools/resume-builder/new');
    } else {
      setIsSubscriptionModalOpen(true);
    }
  };

  // const handleOldResumeClick = () => {
  //   setShowStartModal(false);
  //   // Only trigger upload logic, do not open template modal again
  //   const input = document.createElement('input');
  //   input.type = 'file';
  //   input.accept = '.pdf';
  //   input.onchange = async (e) => {
  //     const file = e.target.files[0];
  //     if (!file) return;

  //     // Validation
  //     if (file.size > 10 * 1024 * 1024) {
  //       toast.error('PDF must be less than 10MB.');
  //       return;
  //     }

  //     setProcessingMsg('Checking your PDF...');
  //     setShowProcessingModal(true);
  //     setProcessingProgress(10);

  //     try {
  //       const arrayBuffer = await file.arrayBuffer();
  //       const pdf = await pdfjsLib.getDocument({ data: arrayBuffer, password: '' }).promise;

  //       if (pdf.numPages > 5) {
  //         setShowProcessingModal(false);
  //         toast.error('PDF must be 5 pages or less.');
  //         return;
  //       }

  //       // Check for encryption/password
  //       if (pdf._transport._params.password && pdf._transport._params.password.length > 0) {
  //         setShowProcessingModal(false);
  //         toast.error('PDF is password protected.');
  //         return;
  //       }

  //       const messages = [
  //         'Extracting your experience...',
  //         'Analyzing your resume data...',
  //         'Parsing sections...',
  //         'Optimizing formatting...',
  //         'Finishing up...',
  //       ];
  //       setProcessingMsg(messages[0]);
  //       setProcessingProgress(50);

  //       // Cycle through messages every 1s
  //       let msgIdx = 1;
  //       const msgInterval = setInterval(() => {
  //         if (msgIdx < messages.length) {
  //           setProcessingMsg(messages[msgIdx]);
  //           msgIdx++;
  //         } else {
  //           clearInterval(msgInterval);
  //         }
  //       }, 3000);

  //       // API call
  //       const formData = new FormData();
  //       formData.append('files', file);
  //       formData.append('template', 'Sample');
  //       formData.append('template_charge', 50);
  //       const resumeJson = await dispatch(getUploadedResumeJson(formData, token));
  //       dispatch(walletBalance(token));
  //       dispatch(walletTransactionHistory(token));
  //       logger.log('resumeJson:', resumeJson);
  //       if (!resumeJson) {
  //         setShowProcessingModal(false);
  //         toast.error('Failed to upload resume.');
  //         return;
  //       }
  //       setTimeout(() => {
  //         setProcessingProgress(90);
  //       }, 4000);
  //       setTimeout(() => {
  //         setProcessingProgress(100);
  //         setShowProcessingModal(false);
  //         toast.success('Resume uploaded successfully!');
  //         // Instead of opening template modal, navigate directly if needed
  //         if (resumeJson && resumeJson.data && resumeJson.data.docs_id && resumeJson.data.msg) {
  //           navigate(`/ai-tools/resume-builder/edit/${resumeJson.data.docs_id}`, {
  //             state: {
  //               resumeData: resumeJson.data.msg,
  //               resumeId: resumeJson.data.docs_id,
  //               template: selectedTemplate,
  //             },
  //           });
  //         }
  //       }, 5000);
  //       return resumeJson;
  //     } catch (err) {
  //       logger.log('error:', err);
  //       setShowProcessingModal(false);
  //       toast.error('PDF is corrupt or cannot be processed.');
  //     }
  //   };
  //   input.click();
  // };

  const handleOldResumeClick = () => {
    setShowStartModal(false);
    // Only trigger upload logic, do not open template modal again
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.jpeg,.png'; // <-- Updated to accept images
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      // Validation
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File must be less than 10MB.');
        return;
      }

      setProcessingMsg('Checking your file...');
      setShowProcessingModal(true);
      setProcessingProgress(10);

      try {
        let pdfFile = file; // Default to original file if PDF

        // If the file is an image, convert to PDF
        if (file.type.startsWith('image/')) {
          setProcessingMsg('Converting image to PDF...');
          setProcessingProgress(20);

          const img = new Image();
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          // Load image into canvas
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = URL.createObjectURL(file);
          });

          // Set canvas size to image size (or resize if needed for A4)
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);

          // Create PDF from canvas
          const pdf = new jsPDF({
            orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height],
          });
          const imgData = canvas.toDataURL('image/jpeg', 0.9); // Convert to JPEG for PDF
          pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);

          // Convert PDF to Blob for upload
          pdfFile = pdf.output('blob');
          pdfFile.name = file.name.replace(/\.[^/.]+$/, '.pdf'); // Rename to .pdf
        }

        // Now treat pdfFile as the PDF (original or converted)
        setProcessingMsg('Extracting your experience...');
        setProcessingProgress(50);

        // PDF-specific validations (skip for converted images if needed)
        if (pdfFile.type === 'application/pdf') {
          const arrayBuffer = await pdfFile.arrayBuffer();
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer, password: '' }).promise;

          if (pdf.numPages > 5) {
            setShowProcessingModal(false);
            toast.error('PDF must be 5 pages or less.');
            return;
          }
        }

        const messages = [
          'Extracting your experience...',
          'Analyzing your resume data...',
          'Parsing sections...',
          'Optimizing formatting...',
          'Finishing up...',
        ];
        setProcessingMsg(messages[0]);
        setProcessingProgress(50);

        // Cycle through messages every 1s
        let msgIdx = 1;
        const msgInterval = setInterval(() => {
          if (msgIdx < messages.length) {
            setProcessingMsg(messages[msgIdx]);
            msgIdx++;
          } else {
            clearInterval(msgInterval);
          }
        }, 3000);

        // API call with the PDF file
        const formData = new FormData();
        formData.append('files', pdfFile); // Use pdfFile (original PDF or converted)
        formData.append('template', 'temp1');
        formData.append('template_charge', 50);
        const resumeJson = await dispatch(getUploadedResumeJson(formData, token));
        dispatch(walletBalance(token));
        dispatch(walletTransactionHistory(token));
        logger.log('resumeJson:', resumeJson);
        if (!resumeJson) {
          setShowProcessingModal(false);
          toast.error('Failed to upload resume.');
          return;
        }
        setTimeout(() => {
          setProcessingProgress(90);
        }, 4000);
        setTimeout(() => {
          setProcessingProgress(100);
          setShowProcessingModal(false);
          toast.success('Resume uploaded successfully!');
          // Instead of opening template modal, navigate directly if needed
          if (resumeJson && resumeJson.data && resumeJson.data.docs_id && resumeJson.data.msg) {
            navigate(`/ai-tools/resume-builder/edit/${resumeJson.data.docs_id}`, {
              state: {
                resumeData: resumeJson.data.msg,
                resumeId: resumeJson.data.docs_id,
                template: selectedTemplate,
              },
            });
          }
        }, 5000);
        return resumeJson;
      } catch (err) {
        logger.log('error:', err);
        setShowProcessingModal(false);
        toast.error('File is corrupt or cannot be processed.');
      }
    };
    input.click();
  };

  const handleEuroPassDirectClick = () => {
    // First check authentication
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    // Check credit balance
    if (account < 50) {
      setShowInsufficientModal(true);
      return;
    }

    // Show credit confirmation for Euro Pass CV
    setShowCreditConfirmModal(true);
    setPendingTemplate('europass');
  };

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const getArrow = (key) => {
    if (sortKey !== key) return <span style={{ marginLeft: 4 }}>▼</span>;
    return <span style={{ marginLeft: 4 }}>{sortOrder === 'asc' ? '▲' : '▼'}</span>;
  };

  const sortedRows = [...filteredRows].sort((a, b) => {
    let aVal, bVal;
    if (sortKey === 'file_name') {
      aVal = a.file_name?.toLowerCase() || '';
      bVal = b.file_name?.toLowerCase() || '';
    } else {
      aVal = a[sortKey];
      bVal = b[sortKey];
    }
    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const deductCredits = async () => {
    try {
      const response = await axios.post(
        `${API_KEY}deductcredit/`,
        {
          reason: '50 Credits for Resume Generate',
          amount: price,
          transaction_type: 'Debited from',
        },
        {
          headers: {
            Authorization: `Bearer ${token.access}`,
          },
        }
      );
      toast.success(response.data.message || 'Credits deducted successfully!');
      return response.data;
    } catch (error) {
      logger.log('deduct error:', error);
      // You can show a toast or handle error as needed
      toast.error('Failed to deduct credits.');
      throw error;
    }
  };

  const handleSave = (euroCv) => {
    try {
      // const dataWithTemplate = {
      const resume_data = {
        personalInformation: {
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          address: '',
          linkedin: '',
          GitHub: '',
          Portfolio: '',
        },

        templateName: selectedTemplate,
        paid: true,
      };
      // };
      const payload = { json_resume: resume_data, euro_cv: euroCv, paid: true };
      // RETURN the dispatch so you can await it!
      return dispatch(updateResume(payload, token))
        .then((res) => {
          logger.log('Resume saved successfully:', res);
          toast.success('Document saved successfully!');
          return res;
        })
        .catch((err) => {
          logger.error('Error saving resume:', err);
          toast.error('Error saving document');
          throw err;
        });
    } catch (err) {
      logger.error('Error before dispatch:', err);
      throw err;
    }
  };

  return (
    <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
      {loadingResumes ? (
        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Skeleton variant="rectangular" width={24} height={24} />
                </TableCell>
                <TableCell><Skeleton width={120} /></TableCell>
                <TableCell><Skeleton width={80} /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
                <TableCell><Skeleton width={100} /></TableCell>
                <TableCell><Skeleton width={80} /></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[...Array(5)].map((_, idx) => (
                <TableRow key={idx}>
                  <TableCell padding="checkbox">
                    <Skeleton variant="rectangular" width={24} height={24} />
                  </TableCell>
                  <TableCell><Skeleton width="80%" /></TableCell>
                  <TableCell><Skeleton width="60%" /></TableCell>
                  <TableCell><Skeleton width="70%" /></TableCell>
                  <TableCell><Skeleton width="70%" /></TableCell>
                  <TableCell><Skeleton width="70%" /></TableCell>
                  <TableCell><Skeleton width="60%" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <>
          {/* Header with tabs on left, controls on right */}
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            alignItems={{ xs: 'stretch', md: 'center' }}
            justifyContent="space-between"
            mb={3}
            spacing={{ xs: 2, md: 0 }}
          >
            {/* Tabs Section */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              justifyContent={{ xs: 'center', md: 'flex-start' }}
            >
              <Tabs
                value={tab}
                onChange={(_, v) => setTab(v)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{ mb: 0 }}
              >
                {tabLabels.map((label, idx) => (
                  <Tab key={label} label={`${label} (${tabData[idx].length})`} />
                ))}
              </Tabs>
            </Stack>

            {/* Actions Section */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'stretch', sm: 'center' }}
              spacing={2}
              justifyContent={{ xs: 'center', md: 'flex-end' }}
              sx={{ width: { xs: '100%', md: 'auto' } }}
            >
              {/* Search */}
              <TextField
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                fullWidth
                sx={{ maxWidth: { xs: '100%', sm: 300, md: 400, lg: 450 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />

              {/* View toggle */}
              <ToggleButtonGroup
                value={view}
                exclusive
                onChange={(_, v) => v && setView(v)}
                size="small"
                sx={{ justifyContent: { xs: 'center', sm: 'flex-start' } }}
              >
                <ToggleButton value="list" aria-label="List view">
                  <ViewList />
                </ToggleButton>
                <ToggleButton value="grid" aria-label="Grid view">
                  <ViewModule />
                </ToggleButton>
              </ToggleButtonGroup>

              {/* Create Button */}
              <Button
                variant="contained"
                color="primary"
                startIcon={<NoteAdd />}
                onClick={handleCreateNewClick}
                fullWidth={{ xs: true, sm: false }}
                sx={{
                  minWidth: { xs: '100%', sm: 120 },
                }}
              >
                Create New
              </Button>

              {/* Euro Pass CV Button */}
              <Button
                variant="contained"
                color="secondary"
                startIcon={<Description />}
                onClick={handleEuroPassDirectClick}
                fullWidth={{ xs: true, sm: false }}
                sx={{
                  minWidth: { xs: '100%', sm: 140 },
                  background: 'linear-gradient(135deg, #0066CC 0%, #004499 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #004499 0%, #003366 100%)',
                  },
                }}
              >
                Euro Pass CV
              </Button>

              {/* ATS checker Button */}
              <Button
                variant="contained"
                color="primary"
                startIcon={atsLoading ? <CircularProgress size={20} color="inherit" /> : <NoteAdd />}
                onClick={handleAtsChecker}
                disabled={atsLoading}
                fullWidth={{ xs: true, sm: false }}
                sx={{
                  minWidth: { xs: '100%', sm: 120 },
                }}
              >
                {atsLoading ? 'Analyzing...' : 'Free ATS Check'}
              </Button>
            </Stack>
          </Stack>

          {/* Only render the selected view */}
          {view === 'list' ? (
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell padding="checkbox">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={handleSelectAll}
                        style={{
                          cursor: 'pointer',
                          width: '10px',
                          height: '10px',
                          transform: 'scale(1.5)',
                          accentColor: '#42ccb4',
                        }}
                      />
                    </TableCell>

                    {selectedIds.length > 0 ? (
                      <TableCell colSpan={6} sx={{ p: 0 }}>
                        <Stack
                          direction="row"
                          alignItems="center"
                          sx={{
                            px: 3,
                            py: 1,
                            width: '100%',
                          }}
                        >
                          <Box
                            sx={{
                              cursor: 'pointer',
                              backgroundColor: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              borderRadius: 1,
                              padding: '0px 8px',
                              '&:hover': {
                                backgroundColor: '#f4f6f8',
                              },
                            }}
                            onClick={() => setConfirmDelete({ open: true, resume: 'bulk' })}
                          >
                            <IconButton size="small" disabled={deletingId === 'bulk'}>
                              {deletingId === 'bulk' ? (
                                <CircularProgress size={18} color="inherit" />
                              ) : (
                                <Delete />
                              )}
                            </IconButton>

                            <Typography
                              title="Delete all"
                              fontWeight={600}
                              color="#1E1E1E"
                              fontSize={14}
                            >
                              Delete All
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                    ) : (
                      <>
                        <TableCell
                          onClick={() => handleSort('file_name')}
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                            padding: '12px',
                          }}
                        >
                          Name {getArrow('file_name')}
                        </TableCell>
                        <TableCell
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                          }}
                        >
                          Tag
                        </TableCell>
                        <TableCell
                          onClick={() => handleSort('document_type')}
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                          }}
                        >
                          Document Type
                        </TableCell>
                        <TableCell
                          onClick={() => handleSort('created_at')}
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                          }}
                        >
                          Created {getArrow('created_at')}
                        </TableCell>
                        <TableCell
                          onClick={() => handleSort('updated_at')}
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                          }}
                        >
                          Last modified {getArrow('updated_at')}
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{
                            cursor: 'pointer',
                            fontWeight: 700,
                            color: isDarkMode ? '#ffffff' : '#1e1e1e',
                          }}
                        >
                          Actions
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {sortedRows.length > 0 ? (
                    sortedRows.map((resume, idx) => (
                      <TableRow key={resume._id || idx} hover>
                        <TableCell padding="checkbox" sx={{ width: '5%' }}>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(resume._id)}
                            onChange={(e) => handleSelectOne(e, resume._id)}
                            style={{
                              cursor: 'pointer',
                              width: '10px',
                              height: '10px',
                              transform: 'scale(1.5)', // increase size
                              accentColor: '#42ccb4', // optional: change tick color (works in modern browsers)
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ width: '20%' }}>
                          <Button
                            variant="text"
                            color="primary"
                            sx={{ textTransform: 'none', fontWeight: 500 }}
                            onClick={() => handleCardClick(resume)}
                          >
                            {resume?.euro_cv == true ? (
                              <IconButton onClick={() => handleCardClick(resume)} title="Edit">
                                <EuroSymbol fontSize="small" sx={{ color: '#0065ca' }} />
                              </IconButton>
                            ) : (
                              <IconButton onClick={() => handleCardClick(resume)} title="Edit">
                                <TextSnippetOutlined fontSize="small" />
                              </IconButton>
                            )}
                            {resume.file_name}
                          </Button>
                        </TableCell>
                        <TableCell sx={{ width: '15%' }}>
                          <Chip label="Add a label" size="small" variant="outlined" />
                        </TableCell>
                        <TableCell sx={{ width: '15%' }}>{resume.document_type || 'Resume'}</TableCell>
                        <TableCell sx={{ width: '15%' }}>{formatDate(resume.created_at)}</TableCell>
                        <TableCell sx={{ width: '15%' }}>
                          {formatTimeAgo(resume.updated_at || resume.created_at)}
                        </TableCell>
                        <TableCell align="center" sx={{ width: '15%' }}>
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            justifyContent="center"
                          >
                            <IconButton
                              onClick={() => handleCardClick(resume)}
                              title="Edit"
                              sx={{ borderLeft: '1px solid grey' }}
                            >
                              <Edit fontSize="small" />
                            </IconButton>

                            <IconButton
                              onClick={() => handleDownload(resume, idx)}
                              title="Download"
                              disabled={downloadingId === idx}
                              sx={{ borderLeft: '1px solid grey' }}
                            >
                              {downloadingId === idx ? (
                                <CircularProgress size={16} color="inherit" />
                              ) : (
                                <Download fontSize="small" />
                              )}
                            </IconButton>
                            <IconButton
                              onClick={() => setConfirmDelete({ open: true, resume, index: idx })}
                              title="Delete"
                              disabled={deletingId === idx}
                              sx={{ borderLeft: '1px solid grey' }}
                            >
                              {deletingId === idx ? (
                                <CircularProgress size={16} color="inherit" />
                              ) : (
                                <Delete fontSize="small" />
                              )}
                            </IconButton>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} align="center">
                        No documents found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'repeat(1, 1fr)', // 1 column for mobile
                  sm: 'repeat(2, 1fr)', // 2 columns for tablet
                  md: 'repeat(3, 1fr)', // 3 columns for desktop
                },
                gap: 3,
              }}
            >
              {sortedRows.length > 0 ? (
                sortedRows.map((resume, idx) => (
                  <Paper
                    key={resume._id || idx}
                    elevation={1}
                    sx={{
                      p: 2,
                      borderRadius: 1,
                      transition: 'transform 0.18s, box-shadow 0.18s',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row', md: 'row' },
                      gap: 2,
                      backgroundColor: isDarkMode ? '#1c252e' : 'rgba(244, 255, 251, 0.64)',
                      '&:hover': {
                        transform: 'translateY(-4px) scale(1.02)',
                        boxShadow: '0 8px 32px rgba(80, 80, 180, 0.18)',
                      },
                      // cursor: 'pointer',
                    }}
                  >
                    {/* Thumbnail */}
                    <Box
                      sx={{
                        height: '100%',
                        overflow: 'hidden',
                        boxShadow: '0 4px 24px rgba(80, 80, 180, 0.1)',
                        '& .rpv-core__viewer': {
                          overflow: 'hidden !important',
                        },
                        '& .rpv-core__inner-pages': {
                          overflow: 'hidden !important',
                        },
                        '& .rpv-core__inner-page': {
                          overflow: 'hidden !important',
                        },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                        <Box
                          sx={{
                            width: '186px',
                            height: '255px',
                            overflow: 'hidden',
                            borderRadius: 1,

                            backgroundColor: '#fff',
                            pointerEvents: 'none',
                            cursor: 'pointer',
                            '& .rpv-core__viewer-container': {
                              overflow: 'hidden !important',
                            },
                          }}
                          onClick={() => handleCardClick(resume)}
                        >
                          <Viewer
                            fileUrl={resume.pdf_blob_url}
                            defaultScale={0.3}
                            viewMode={ViewMode.SinglePageWithCover}
                            renderPage={(props) => (
                              <div style={{ overflow: 'hidden' }}>{props.canvasLayer.children}</div>
                            )}
                          />
                        </Box>
                      </Worker>
                    </Box>

                    {/* Details */}
                    <Stack spacing={1} flex={1} justifyContent="space-between">
                      <Box>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mb: 0.5,
                          }}
                        >
                          <Typography variant="subtitle2" color="primary" fontWeight={600}>
                            RESUME #{idx + 1}
                          </Typography>
                          <Chip
                            label="Add a label"
                            size="small"
                            variant="outlined"
                            onClick={() => logger.log('Add label for resume', idx + 1)}
                          />
                        </Box>

                        <Typography
                          onClick={() => handleCardClick(resume)}
                          variant="h6"
                          fontWeight={700}
                          sx={{
                            cursor: 'pointer',
                          }}
                        >
                          {resume.file_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Edited {formatTimeAgo(resume.updated_at || resume.created_at)}
                        </Typography>
                      </Box>

                      {/* Actions */}
                      <Stack spacing={1}>
                        <Stack direction="row" spacing={1}>
                          <IconButton
                            onClick={() => handleCardClick(resume)}
                            title="Edit"
                            sx={{ bgcolor: !isDarkMode && '#f1f1f1ff', borderRadius: 10 }}
                          >
                            <Iconify icon="solar:pen-bold" style={{ fontSize: 20 }} />
                          </IconButton>
                          <IconButton
                            onClick={() => handleDownload(resume, idx)}
                            title="Download"
                            disabled={downloadingId === idx}
                            sx={{ bgcolor: !isDarkMode && '#f1f1f1ff', borderRadius: 10 }}
                          >
                            {downloadingId === idx ? (
                              <CircularProgress size={16} color="inherit" />
                            ) : (
                              <Download fontSize="small" />
                            )}
                          </IconButton>
                          <IconButton
                            onClick={() => setConfirmDelete({ open: true, resume, index: idx })}
                            title="Delete"
                            disabled={deletingId === idx}
                            sx={{ bgcolor: !isDarkMode && '#f1f1f1ff', borderRadius: 10 }}
                          >
                            {deletingId === idx ? (
                              <CircularProgress size={16} color="inherit" />
                            ) : (
                              <Delete fontSize="small" />
                            )}
                          </IconButton>
                        </Stack>

                        <Typography variant="caption" color="text.secondary">
                          Created on {formatDate(resume.created_at)}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Paper>
                ))
              ) : (
                <Typography align="center" sx={{ gridColumn: '1/-1', py: 4 }}>
                  No documents found.
                </Typography>
              )}
            </Box>
          )}

          {/* Bulk delete button moved to header */}

          {/* Modal for starting resume */}
          <Dialog
            open={showStartModal}
            onClose={() => setShowStartModal(false)}
            maxWidth="md"
            fullWidth
            sx={{
              '& .MuiDialog-paper': {
                width: { xs: '100%', sm: '90%', md: 'auto' }, // responsive width
                maxWidth: 720,
                borderRadius: 2,
                boxShadow: 8,
                p: { xs: 2, sm: 3 }, // more padding on larger screens
              },
            }}
          >
            <DialogTitle
              sx={{
                textAlign: 'center',
                fontWeight: 700,
                fontSize: { xs: 18, sm: 20, md: 22 }, // responsive font
                mb: 3,
              }}
            >
              How would you like to start your resume?
            </DialogTitle>

            <DialogContent>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={3}
                padding={2}
                justifyContent="center"
                alignItems="stretch"
              >
                {/* Upload Resume */}
                <Card
                  onClick={handleOldResumeClick}
                  sx={{
                    flex: 1,
                    p: { xs: 2, sm: 3 },
                    textAlign: 'center',
                    borderRadius: 2,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    width: { xs: '100%', md: 'auto' }, // full width on mobile
                    '&:hover': {
                      boxShadow: 6,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      border: '2px dashed',
                      color: 'primary.main',
                      borderRadius: '50%',
                      width: 64,
                      height: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <CloudUpload sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    Upload Resume
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Start by uploading your existing CV
                  </Typography>
                </Card>

                {/* LinkedIn Import - Commented for future use */}
                {/* <Card
              onClick={() => {
                setShowStartModal(false);
                setShowLinkedInModal(true);
              }}
              sx={{
                flex: 1,
                p: { xs: 2, sm: 3 },
                textAlign: 'center',
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                width: { xs: '100%', md: 'auto' },
                '&:hover': {
                  boxShadow: 6,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box
                sx={{
                  bgcolor: '#E8F4FD',
                  color: '#0A66C2',
                  borderRadius: '50%',
                  width: 64,
                  height: 64,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <LinkedIn sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="subtitle1" fontWeight={600}>
                Import from LinkedIn
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Use your LinkedIn profile data directly
              </Typography>
            </Card> */}

                {/* Blank Document */}
                <Card
                  onClick={async () => {
                    setShowStartModal(false);
                    setStartBlankPending(true);
                    try {
                      await handleSave(false);
                      await deductCredits();
                      navigate('/ai-tools/resume-builder/edit/blank', {
                        state: {
                          resumeData: {},
                          resumeId: 'blank',
                          template: selectedTemplate,
                          isEuroPass: false,
                        },
                      });
                    } catch (error) {
                      // Optionally handle navigation or error UI here
                    }
                  }}
                  sx={{
                    flex: 1,
                    p: { xs: 2, sm: 3 },
                    textAlign: 'center',
                    borderRadius: 2,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    width: { xs: '100%', md: 'auto' },
                    '&:hover': {
                      boxShadow: 6,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      border: '2px dashed',
                      color: 'secondary.main',
                      borderRadius: '50%',
                      width: 64,
                      height: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <NoteAdd sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    Start Blank
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Create a new resume from scratch
                  </Typography>
                </Card>
              </Stack>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'center', pt: 2 }}>
              <Button
                onClick={() => setShowStartModal(false)}
                variant="outlined"
                sx={{ textTransform: 'none', borderRadius: 1 }}
              >
                Cancel
              </Button>
            </DialogActions>
          </Dialog>

          {/* LinkedIn Import Modal */}
          <Dialog
            open={showLinkedInModal}
            onClose={() => setShowLinkedInModal(false)}
            maxWidth="xs"
            fullWidth
            sx={{
              '& .MuiDialog-paper': {
                minWidth: 400,
                borderRadius: 2,
                padding: 0,
              },
            }}
          >
            <DialogTitle sx={{ textAlign: 'center', fontWeight: 600, fontSize: 24, pt: 3 }}>
              Import your LinkedIn
            </DialogTitle>
            <DialogContent>
              <Typography align="center" sx={{ mb: 2 }}>
                Convert your LinkedIn profile into a resume in a matter of seconds using Enhancv's
                LinkedIn resume builder.
              </Typography>
              <TextField
                fullWidth
                placeholder="linkedin.com/in/your.name"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LinkedIn sx={{ color: '#0A66C2' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />
              <Button
                fullWidth
                variant="contained"
                color="primary"
                disabled={!linkedinUrl}
                onClick={() => {
                  // Your import logic here
                  setShowLinkedInModal(false);
                  navigate('/ai-tools/resume-builder/edit/blank');
                  // navigate or call API as needed
                }}
                sx={{ py: 1.5, fontWeight: 600, fontSize: 16 }}
              >
                Convert to Resume
              </Button>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setShowLinkedInModal(false)} color="inherit">
                Cancel
              </Button>
            </DialogActions>
          </Dialog>

          {/* Processing modal */}
          <Dialog
            open={showProcessingModal}
            onClose={() => setShowProcessingModal(false)}
            maxWidth="sm"
            fullWidth
            sx={{
              '& .MuiDialog-paper': {
                width: { xs: '100%', sm: 500 }, // responsive width
                maxWidth: '90vw', // prevent overflow on small screens
                borderRadius: 2,
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                position: 'relative',
                overflow: 'hidden',
              },
            }}
          >
            <DialogContent
              sx={{
                py: { xs: 4, sm: 6 }, // smaller padding on mobile
                px: { xs: 2, sm: 4 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
              }}
            >
              <LinearProgress
                variant="determinate"
                value={processingProgress}
                sx={{
                  width: '100%',
                  height: 10,
                  borderRadius: 5,
                  my: 2,
                  backgroundColor: '#f1f1f1',
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(90deg, #9b7af2, #6a4dd8)',
                    transition: 'all 0.3s ease',
                  },
                }}
              />
              <Typography
                fontWeight={600}
                fontSize={{ xs: 16, sm: 18, md: 20 }} // scale font size
                color="text.primary"
                sx={{ letterSpacing: 0.5 }}
              >
                {processingMsg || 'Extracting your experience...'}
              </Typography>
            </DialogContent>

            {/* Close Button */}
            <Button
              onClick={() => setShowProcessingModal(false)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                minWidth: 32,
                height: 32,
                borderRadius: '50%',
                bgcolor: '#f5f5f5',
                color: '#333',
                fontSize: 20,
                lineHeight: 1,
                '&:hover': {
                  bgcolor: '#e0e0e0',
                },
              }}
            >
              ×
            </Button>
          </Dialog>

          {/* Confirm Delete Dialog Box */}
          <Dialog
            open={confirmDelete.open}
            onClose={() => setConfirmDelete({ open: false, resume: null, index: null })}
          >
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
              <Typography>
                Are you sure you want to delete{' '}
                <strong>
                  {confirmDelete.resume === 'bulk' ? 'all the selected resumes' : 'this resume'}
                </strong>
                ?
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setConfirmDelete({ open: false, resume: null, index: null })}>
                Cancel
              </Button>
              <Button
                color="error"
                variant="contained"
                onClick={() => {
                  if (confirmDelete.resume === 'bulk') {
                    handleBulkDelete().then(() => {
                      setConfirmDelete({ open: false, resume: null, index: null });
                    });
                  } else {
                    handleDelete(confirmDelete.resume, confirmDelete.index);
                    setConfirmDelete({ open: false, resume: null, index: null });
                  }
                }}
              >
                Delete
              </Button>
            </DialogActions>
          </Dialog>

          {/* Template Selection Modal */}
          <Dialog
            open={showTemplateModal}
            onClose={() => {
              setShowTemplateModal(false);
              setSelectedTemplate('');
              setResumeJsonForTemplate(null);
              setStartBlankPending(false);
            }}
            maxWidth="lg"
            fullWidth
            sx={{
              '& .MuiDialog-paper': {
                width: '95%',
                minWidth: { xs: '95%', sm: '600px', md: '900px' },
                maxWidth: { xs: '100%', sm: '90%', md: '1200px' },
                maxHeight: { xs: '100vh', sm: '90vh' },
                margin: { xs: '16px', sm: '32px' },
                borderRadius: { xs: 0, sm: 2, md: 3 },
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
              },
            }}
          >
            {/* Header */}
            <DialogTitle
              sx={{
                textAlign: 'center',
                fontWeight: 700,
                fontSize: { xs: '18px', sm: '20px', md: '22px' },
                py: { xs: 1.5, sm: 2, md: 2.5 },
                px: { xs: 2, sm: 3, md: 4 },
                borderBottom: '1px solid',
                borderColor: 'divider',
                bgcolor: isDarkMode ? '#1e1f24' : '#fafafa',
              }}
            >
              Choose a Template
            </DialogTitle>

            {/* Scrollable Content */}
            <DialogContent
              sx={{
                p: { xs: 2, sm: 3 },
                maxHeight: { xs: 'calc(100vh - 200px)', sm: '70vh' },
                overflowY: 'auto',
                bgcolor: isDarkMode ? '#18191d' : '#fff',
              }}
            >
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(3, 1fr)',
                    lg: 'repeat(4, 1fr)',
                    xl: 'repeat(5, 1fr)',
                  },
                  gap: { xs: 2, sm: 3 },
                  py: { xs: 2, sm: 3 },
                }}
              >
                {TEMPLATES.map((tpl) => (
                  <Box
                    key={tpl.key}
                    onClick={() => {
                      setPendingTemplate(tpl.key);
                      setSelectedTemplate(tpl.key);
                    }}
                    sx={{
                      textAlign: 'center',
                      bgcolor: isDarkMode ? '#23272f' : '#fff',
                      borderRadius: { xs: 1, sm: 2 },
                      boxShadow: isDarkMode
                        ? '0 2px 8px rgba(20,20,40,0.30)'
                        : '0 2px 8px rgba(60,60,120,0.10)',
                      p: { xs: 1.5, sm: 2 },
                      transition: 'all 0.25s ease',
                      border:
                        selectedTemplate === tpl.key ? '2px solid #42ccb4' : '1px solid transparent',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: { xs: 'scale(1.02)', sm: 'translateY(-4px) scale(1.02)' },
                        boxShadow: isDarkMode
                          ? '0 8px 24px rgba(60,120,180,0.25)'
                          : '0 8px 24px rgba(80,80,180,0.15)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                    <img
                      src={tpl.image}
                      alt={tpl.label}
                      style={{
                        width: '100%',
                        maxWidth: { xs: 140, sm: 160, md: 180 },
                        height: 'auto',
                        aspectRatio: '3/4',
                        objectFit: 'cover',
                        borderRadius: 6,
                        marginBottom: { xs: 8, sm: 16 },
                        boxShadow: isDarkMode
                          ? '0 2px 8px rgba(20,20,40,0.30)'
                          : '0 2px 8px rgba(80,80,180,0.10)',
                      }}
                    />
                    <Typography
                      fontWeight={700}
                      fontSize={{ xs: 14, sm: 16 }}
                      color={isDarkMode ? 'secondary.light' : 'text.primary'}
                      mb={1}
                      sx={{ letterSpacing: 0.5 }}
                    >
                      {tpl.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </DialogContent>

            {/* Sticky Footer */}
            <DialogActions
              sx={{
                px: { xs: 2, sm: 3 },
                py: { xs: 1.5, sm: 2 },
                borderTop: '1px solid',
                borderColor: 'divider',
                bgcolor: isDarkMode ? '#1e1f24' : '#fafafa',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: { xs: 1, sm: 2 },
              }}
            >
              <Button
                onClick={() => {
                  setShowTemplateModal(false);
                  setSelectedTemplate('');
                  setResumeJsonForTemplate(null);
                  setStartBlankPending(false);
                }}
                color="inherit"
                fullWidth={Boolean(window.innerWidth < 600)}
                sx={{ mb: { xs: 1, sm: 0 } }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                disabled={!selectedTemplate}
                fullWidth={Boolean(window.innerWidth < 600)}
                onClick={() => {
                  if (!user) {
                    setShowAuthModal(true);
                    return;
                  }
                  if (account < 50) {
                    setShowInsufficientModal(true);
                    return;
                  }
                  setShowCreditConfirmModal(true);
                  setPendingTemplate(selectedTemplate);
                }}
              >
                Continue
              </Button>
            </DialogActions>
          </Dialog>

          {/* Credit confirmation modal */}

          <Dialog
            fullWidth
            maxWidth="xs"
            open={showCreditConfirmModal}
            onClose={() => setShowCreditConfirmModal(false)}
          >
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                fontWeight: 600,
              }}
            >
              <MonetizationOnIcon color="warning" />
              Confirm Credit Deduction
            </DialogTitle>

            <DialogContent>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <ChatBubbleOutlineIcon color="primary" />
                <Typography variant="body1" fontWeight={500}>
                  {`The amount to be deducted is ${price} credits. Do you want to proceed?`}
                </Typography>
              </Box>

              <Typography variant="caption" color="text.secondary">
                Keep exploring! You have more free limits available today.
              </Typography>

              {/* Added justification points */}
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                  Why is there a 50 credit deduction?
                </Typography>
                <ul style={{ margin: 0, paddingLeft: 20, color: '#666', fontSize: 14 }}>
                  <li>Access to premium resume templates and designs</li>
                  <li>AI-powered content suggestions and formatting</li>
                  <li>Unlimited downloads in PDF format</li>
                  <li>Priority processing and faster resume generation</li>
                  <li>Secure storage and easy editing of your resumes</li>
                </ul>
              </Box>
            </DialogContent>

            <DialogActions>
              <Button
                onClick={() => setShowCreditConfirmModal(false)}
                startIcon={<CancelOutlinedIcon />}
                sx={{ color: '#888' }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  setShowCreditConfirmModal(false);
                  // Handle Euro Pass CV case
                  if (pendingTemplate === 'europass') {
                    // setOldResumeData(null);
                    handleSave(true);
                    navigate('/ai-tools/resume-builder/edit/blank', {
                      state: {
                        resumeData: {},
                        resumeId: 'europass',
                        template: 'europass',
                        isEuroPass: true,
                      },
                    });
                    return;
                  }

                  // Original template continue flow
                  setShowTemplateModal(false);
                  if (pendingStartModal) {
                    setShowStartModal(true);
                    setPendingStartModal(false);
                    return;
                  }
                  const selectedTpl = TEMPLATES.find((t) => t.key === selectedTemplate);
                  navigate('/ai-tools/resume-builder/edit/blank', {
                    state: {
                      resumeJson: resumeJsonForTemplate,
                      template: selectedTpl,
                      isNew: true,
                    },
                  });
                }}
                endIcon={<MonetizationOnIcon />}
                autoFocus
              >
                Confirm & Continue
              </Button>
            </DialogActions>
          </Dialog>

          {/* Insufficient credits modal */}
          <InsufficientCreditsDialog
            open={showInsufficientModal}
            onClose={() => setShowInsufficientModal(false)}
          />

          {/* <FileManagerNewFolderDialog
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
      /> */}

          <AuthModal
            heading="Login to continue"
            description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
            isAuth={isAuth}
            visible={showAuthModal}
            onClose={() => setShowAuthModal(false)}
            setAuthModalVisible={setShowAuthModal}
          />

          <SideLabel price={price} unit="Resume" />

          {/* Hidden file input for ATS checker */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,.doc,.docx"
            style={{ display: 'none' }}
          />
        </>
      )}
    </Box>
  );
};
