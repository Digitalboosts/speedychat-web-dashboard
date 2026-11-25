import React, { useEffect, useMemo, useRef, useState } from 'react';
import Joyride from 'react-joyride';

// third party libraries
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import '@react-pdf-viewer/core/lib/styles/index.css';
import { useDispatch, useSelector } from 'react-redux';
import '@react-pdf-viewer/toolbar/lib/styles/index.css';
import { toolbarPlugin } from '@react-pdf-viewer/toolbar';
import '@react-pdf-viewer/thumbnail/lib/styles/index.css';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import DescriptionIcon from '@mui/icons-material/Description';
import LanguageIcon from '@mui/icons-material/Language';
import '@react-pdf-viewer/page-navigation/lib/styles/index.css';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { Viewer, Worker, ViewMode, ScrollMode, SpecialZoomLevel } from '@react-pdf-viewer/core';
import { Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, InputAdornment, ListItemText, Menu, MenuItem, Paper, Stack, Switch, Tab, Tabs, TextField, Tooltip, Typography, useMediaQuery } from '@mui/material';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';

// internal imports
import './workspace.css';
import { useTabs } from 'src/hooks/use-tabs';
import { useBoolean } from 'src/hooks/use-boolean';
import { Iconify } from 'src/components/iconify';
import { Field, Form } from 'src/components/hook-form';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { editorClasses } from 'src/components/editor/classes';
import { Markdown } from 'src/components/markdown';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import { getAllPaidToolFiles, getSummarizerPromptNames, uploadSummarizerFile } from 'src/redux/aiToolsReducer/action';
import { FileManagerNewFolderDialog } from 'src/sections/file-manager/file-manager-new-folder-dialog';
import removeMarkdown from 'remove-markdown';
import { logger } from 'src/utils/logger';
import { useWalktour, Walktour } from 'src/components/walktour';
import { _mock } from 'src/_mock';
import { markdownToHtml } from 'src/utils/markdown-to-html';

// constant
const wsUrl = import.meta.env.VITE_WEBSOCKET_API;
const API_KEY = import.meta.env.VITE_API_BASE_URL;
const MAX_CHAT_LIMIT = 20;

const tabItems = [
    { label: 'Summary', icon: <DescriptionIcon /> },
    { label: 'Ai Chat', icon: <ChatBubbleOutlineIcon /> }
];

export const Workspace = () => {
    const [showPromptMenu, setShowPromptMenu] = useState(false);
    // Joyride steps
    const [runTour, setRunTour] = useState(() => {
        const hasSeenTour = localStorage.getItem('hasSeenTour');
        return !hasSeenTour;
    });
    const [tourStepIndex, setTourStepIndex] = useState(0);
    const joyrideSteps = [
        {
            target: '.MuiTab-root:nth-child(1)',
            content: 'Summary tab where you can view and analyze the summarized content.',
            // disableBeacon: true,
            placement: 'bottom'
        },
        {
            target: '.MuiTab-root:nth-child(2)',
            content: 'Switch to the Notes tab to chat with AI about your document.',
            placement: 'bottom'
        },
        {
            target: '#prompt-type-dropdown',
            content: 'Click here to choose different types of summaries for your document.',
            lastStepNextButton: '✅ Ok',
            placement: 'bottom'
        }
    ];

    // Joyride callback
    const handleJoyrideCallback = (data) => {
        const { action, index, status, type } = data;

        console.log('Joyride callback:', { action, index, status, type }); // Debug log

        if (['finished', 'skipped'].includes(status)) {
            setRunTour(false);
            localStorage.setItem('hasSeenTour', 'true');
        } else if (action === 'next' && type === 'step:after') {
            // Handle next button - move to next step
            setTourStepIndex(index + 1);
        } else if (action === 'prev' && type === 'step:after') {
            // Handle back button - move to previous step
            setTourStepIndex(Math.max(0, index - 1));
        }
    };
    const [pdfPreviewOpen, setPdfPreviewOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const _id = useParams().id;
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { token, user } = useSelector((store) => store.AuthReducer);
    const { allMessage, activeSubscription } = useSelector((store) => store.AuthReducer);
    const price = allMessage
        .filter((tool) => tool.tool_name === 'Summarizer')
        .map((tool) => tool.price)[0];
    const amount = useSelector((store) => store.AuthReducer.account);
    const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
    logger.log("amountdd", amount);

    // state
    const [loading, setLoading] = useState(false);
    const [loadingType, setLoadingType] = useState('loading'); // 'loading' or 'generating'
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [summaryData, setSummaryData] = useState('');
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedPromptName, setSelectedPromptName] = useState('Summarize');
    const [tab, setTab] = useState(0); // For tab management
    const [summarizeType, setSummarizeType] = useState('Summarize'); // For menu button
    const [customPrompt, setCustomPrompt] = useState('');
    const [showCustomPromptDialog, setShowCustomPromptDialog] = useState(false);
    const [showCreditConfirmModal, setShowCreditConfirmModal] = useState(false);
    const [showInsufficientModal, setShowInsufficientModal] = useState(false);
    const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
    const [showChatLimitModal, setShowChatLimitModal] = useState(false);
    const [activeKey, setActiveKey] = useState('');
    const sectionRefs = useRef({});
    const containerRef = useRef(null);
    logger.log("summaryData", summaryData);
    const newFolder = useBoolean();
    const summarizeOptions = useSelector((store) => store.AiToolsReducer.summarizerPromptNames || []);
    const isAuth = Boolean(token?.access); // Use actual auth state based on token
    const isMenuOpen = Boolean(anchorEl);
    const pdfLength = summaryData?.pdf_text?.length || 0;
    // Open menu handler
    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    // Close menu handler
    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    // Tab change handler
    const handleChange = (event, newValue) => {
        setTab(newValue);
        // Map tab index to customTabs values for compatibility
        const tabValues = ['summary', 'notes'];
        customTabs.onChange(null, tabValues[newValue]);
    };

    // Menu select handler
    const handleMenuSelect = async (option) => {
        setSummarizeType(option.name);
        setSelectedPromptName(option.name);
        handleMenuClose();
        if (option.prompt_name === 'custom_prompt') {
            setShowCustomPromptDialog(true);
        }
        const cost = pdfLength * price;
        // Check credit availability before proceeding
        // Check if user has active subscription and reward balance is less than cost
        if (!activeSubscription || !activeSubscription.is_active) {
            if (reward_balance < cost) {
                setIsSubscriptionModalOpen(true);
                return false;
            }
        }

        // Check if user has sufficient credits
        if (cost <= amount) {
            setShowCreditConfirmModal(true);
            return false;
        }

        // User has active subscription but insufficient credits
        if (cost > amount && activeSubscription?.is_active) {
            setShowInsufficientModal(true);
            return false;
        }

        // Show credit confirmation modal
        setShowCreditConfirmModal(true);
    };

    // Handle credit confirmation
    const handleSummarize = async () => {
        setLoading(true);
        setLoadingType('generating');

        try {
            // Find the selected option from summarizeOptions
            const selectedOption = summarizeOptions.find(opt => opt.name === selectedPromptName);

            // Prepare formData for summarizer API
            const formData = new FormData();
            formData.append('docs_id', _id);
            formData.append('filetype', 'summarizer');
            formData.append('language', JSON.stringify(['en']));
            formData.append('prompt_type', selectedOption?.prompt_name || 'summary');

            // Add custom prompt if selected
            if (selectedOption?.prompt_name === 'custom_prompt') {
                formData.append('user_prompt', customPrompt);
            }

            // Call the summarizer API
            const result = await dispatch(uploadSummarizerFile({ formData }, token));
            if (result && result.data) {
                // Fetch latest data after successful upload
                const response = await dispatch(
                    getAllPaidToolFiles({
                        toolName: 'summarizer',
                        docs_id: _id,
                        token: token,
                    })
                );
                setSummaryData(response?.data?.data[0]);
                await Promise.all([
                    dispatch(walletBalance(token)),
                    dispatch(walletTransactionHistory(token)),
                ]);
            }
        } catch (error) {
            logger.error('Error updating summary:', error);
        } finally {
            setLoading(false);
        }
    };

    // Handle top up navigation
    const handleTopup = () => {
        newFolder.onTrue();
    };

    // Delete dialog handlers
    const handleDeleteClick = (key) => {
        setDeleteTarget(key);
        setDeleteDialogOpen(true);
    };

    const handleDeleteCancel = () => {
        setDeleteDialogOpen(false);
        setDeleteTarget(null);
    };

    const handleDeleteConfirm = async () => {
        if (!deleteTarget || !_id) return;
        setDeleteLoading(true);
        const keys = Object.keys(summaryData.summary_responses);
        const index = keys.indexOf(deleteTarget);
        try {
            const url = `${API_KEY}delete/summarizer/index?tools_data_id=${_id}&index=${index}`;
            const res = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token.access}`,
                },
            });
            logger.log("Delete response", res);

            if (res.ok) {
                const response = await dispatch(
                    getAllPaidToolFiles({
                        toolName: 'summarizer',
                        docs_id: _id,
                        token: token,
                    })
                );
                setSummaryData(response?.data?.data[0]);
                toast.success('Deleted successfully');
            } else {
                toast.error('Delete failed');
            }
        } catch (e) {
            logger.error('Delete error', e);
            toast.error('Delete error');
        } finally {
            setDeleteLoading(false);
            setDeleteDialogOpen(false);
            setDeleteTarget(null);
        }
    };
    const toolbarPluginInstance = toolbarPlugin();
    const { Toolbar } = toolbarPluginInstance;
    const customTabs = useTabs('summary');
    const pdfObjectUrl = summaryData?.pdf_blob_url || null;

    // Sync tab state with customTabs
    useEffect(() => {
        const tabValues = ['summary', 'notes'];
        const index = tabValues.indexOf(customTabs.value);
        if (index !== -1 && index !== tab) {
            setTab(index);
        }
    }, [customTabs.value, tab]);

    // If summary exists in location.state, use it, else default text
    const [summaryContent, setSummaryContent] = useState('');
    const [shouldAnimate, setShouldAnimate] = useState(true);

    // --- WebSocket Chat State ---
    const [ws, setWs] = useState(null);
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState([]);
    const [isChatLoading, setIsChatLoading] = useState(false);
    const chatMessagesRef = useRef(null);

    // Function to scroll to bottom of chat
    const scrollToBottom = () => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTo({
                top: chatMessagesRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    };

    // Auto-scroll when messages change
    useEffect(() => {
        // Small delay to ensure DOM is updated
        const timeoutId = setTimeout(() => {
            scrollToBottom();
        }, 100);

        return () => clearTimeout(timeoutId);
    }, [chatMessages, isChatLoading]);

    useEffect(() => {
        dispatch(getSummarizerPromptNames(token));
    }, [dispatch, token]);

    // Connect WebSocket when notes tab is active
    useEffect(() => {
        if (customTabs.value === 'notes') {
            const socket = new window.WebSocket(wsUrl);
            setWs(socket);
            socket.onopen = () => {
            };
            socket.onmessage = (event) => {
                if (event.data === 'end_of_response') {
                    setIsChatLoading(false);
                    setChatMessages((prev) => {
                        const updated = [...prev];
                        const last = updated[updated.length - 1];
                        if (last && last.sender === "bot") {
                            updated[updated.length - 1] = {
                                ...last,
                                answer: (last.answer || "").trim(),
                            };
                        }
                        return updated;
                    });

                } else {
                    setChatMessages((prev) => {
                        const updated = [...prev];
                        const last = updated[updated.length - 1];

                        if (!last || last.sender !== "bot") {
                            updated.push({
                                sender: "bot",
                                answer: event.data,
                            });
                        } else {
                            updated[updated.length - 1] = {
                                ...last,
                                answer: (last.answer || "") + event.data,
                            };
                        }

                        return updated;
                    });
                }
            };

            socket.onerror = (err) => {
                logger.error('[WebSocket] Error:', err);
                setIsChatLoading(false);
            };
            socket.onclose = () => {
                logger.log('[WebSocket] Disconnected');
                setIsChatLoading(false);
            };
            return () => {
                socket.close();
            };
        }
    }, [customTabs.value, wsUrl]);
    logger.log("chatMessages", chatMessages);
    // Send message to websocket
    const handleSendMessage = () => {
        // Count only user messages for chat limit
        const userMessageCount = chatMessages.filter(msg => msg.sender === 'user').length;
        if (userMessageCount >= MAX_CHAT_LIMIT) {
            setShowChatLimitModal(true);
            return;
        }

        if (ws && chatInput.trim() && !isChatLoading) {
            setIsChatLoading(true);
            const payload = {
                message: chatInput,
                docs_id: "",
                isSummarizer: true,
                isfree: false,
                chat_data_index: "",
                model_name: "gpt-4.1-mini",
                summarizer_docs_id: _id,
                db_name: "",
                user_id: user.user_id,
            };
            ws.send(JSON.stringify(payload));
            setChatMessages((prev) => [...prev, { sender: 'user', message: chatInput }]);
            setChatInput('');
        }
    };

    // Disable animation after first render of summary tab
    React.useEffect(() => {
        if (customTabs.value != 'summary' && shouldAnimate) {
            setShouldAnimate(false);
        }
    }, [customTabs.value, shouldAnimate]);

    const defaultValues = useMemo(
        () => ({
            content: summaryContent,
        }),
        [summaryContent]
    );
    const methods = useForm({
        mode: 'all',
        defaultValues,
    });


    useEffect(() => {
        if (_id) {
            setLoading(true);
            setLoadingType('loading');
            const fetchData = async () => {
                try {
                    const response = await dispatch(
                        getAllPaidToolFiles({
                            toolName: 'summarizer',
                            docs_id: _id,
                            token: token,
                        })
                    );
                    setSummaryData(response?.data?.data[0]);
                    logger.log("response", response);
                } catch (error) {
                    logger.error('Error fetching summarizer file:', error);
                } finally {
                    setLoading(false);
                }
            };
            fetchData();
        }
    }, [_id]);

    useEffect(() => {
        if (summaryData?.summary_responses) {
            const combined = Object.entries(summaryData.summary_responses)
                .map(([key, value]) => {
                    return `### <span style="color:red">${key}</span>\n\n${value}`;
                })
                .join("\n\n---\n\n"); // separator between sections
            setSummaryContent(combined);
        }
    }, [summaryData]);

    const CustomToolbar = () => (
        <Toolbar>
            {(props) => {
                const { ZoomOut,
                    ZoomIn,
                    ZoomPopover,
                    EnterFullScreen,
                    GoToFirstPage,
                    GoToLastPage,
                    GoToNextPage,
                    GoToPreviousPage,
                    CurrentPageInput,
                    NumberOfPages,
                    Open,
                    Download,
                    Print,
                    Search,
                    SwitchTheme,
                    ShowProperties } = props;

                // Improved styles for toolbar icons in dark mode
                const toolbarIconStyles = {
                    '& button': {
                        color: theme.palette.mode === 'dark' ? '#fff' : '#222',
                        backgroundColor: 'transparent',
                        border: 'none',
                        padding: '8px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease',
                        '&:hover': {
                            backgroundColor: theme.palette.mode === 'dark'
                                ? 'rgba(255,255,255,0.08)'
                                : 'rgba(0,0,0,0.08)',
                        },
                        '&:disabled': {
                            color: theme.palette.mode === 'dark'
                                ? 'rgba(255,255,255,0.3)'
                                : 'rgba(0,0,0,0.3)',
                            cursor: 'not-allowed',
                        }
                    },
                    // Remove global SVG fill, let icons use their own color
                    '& input': {
                        color: theme.palette.mode === 'dark' ? '#fff' : '#222',
                        backgroundColor: theme.palette.mode === 'dark'
                            ? 'rgba(255,255,255,0.08)'
                            : 'rgba(0,0,0,0.04)',
                        border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'}`,
                        borderRadius: '4px',
                        padding: '4px 8px',
                        fontSize: '14px',
                        '&:focus': {
                            outline: 'none',
                            borderColor: theme.palette.mode === 'dark' ? '#44cbb5' : '#1976d2',
                        }
                    },
                    '& span': {
                        color: theme.palette.mode === 'dark' ? '#fff' : '#222',
                        fontSize: '14px',
                    }
                };

                return (
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                            alignItems: 'center',
                            width: '100%',
                            borderBottom: `1px solid ${theme.palette.divider}`,
                            p: 1,
                            backgroundColor: theme.palette.mode === 'dark'
                                ? '#262e38'
                                : theme.palette.grey[200],
                            ...toolbarIconStyles,
                        }}
                    >
                        <IconButton
                            onClick={() => navigate(-1)}
                            sx={{
                                mr: 1,
                                color: theme.palette.mode === 'dark' ? '#fff' : '#222',
                                '&:hover': {
                                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                                }
                            }}
                        >
                            <ArrowBackIcon />
                        </IconButton>
                        {/* Each toolbar component wrapped for spacing, but no forced fill */}
                        <Box>
                            <ShowProperties />
                        </Box>
                        <Box>
                            <ZoomOut />
                        </Box>
                        <Box>
                            <ZoomIn />
                        </Box>
                        <Box>
                            <GoToFirstPage />
                        </Box>
                        <Box>
                            <GoToPreviousPage />
                        </Box>
                        <Box>
                            <CurrentPageInput />
                        </Box>
                        <Box>
                            <NumberOfPages />
                        </Box>
                        <Box>
                            <GoToNextPage />
                        </Box>
                        <Box>
                            <GoToLastPage />
                        </Box>
                        <Box>
                            <Open />
                        </Box>
                        <Box>
                            <Download />
                        </Box>
                        <Box>
                            <Print />
                        </Box>
                        <Box>
                            <EnterFullScreen />
                        </Box>
                    </Box>
                );
            }}
        </Toolbar>
    );

    useEffect(() => {
        if (summaryData?.chat_data?.length) {
            const mapped = summaryData.chat_data.flatMap((obj) => {
                if (!obj || typeof obj !== "object") return [];
                const entries = Object.entries(obj);
                if (entries.length === 0) return [];

                const [key, value] = entries[0];

                return [
                    { sender: "user", message: key },
                    { sender: "bot", answer: value },
                ];
            });

            setChatMessages(mapped);
        }
    }, [summaryData]);

    // Intersection Observer to track which section is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveKey(entry.target.getAttribute('data-key'));
                    }
                });
            },
            {
                root: containerRef.current,
                rootMargin: '0px 0px -60% 0px',
                threshold: 0
            }
        );

        Object.values(sectionRefs.current).forEach(section => {
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, [summaryData]);

    // Download only the active section
    const downloadActiveContent = () => {
        if (activeKey && summaryData?.summary_responses?.[activeKey]) {
            const rawContent = summaryData.summary_responses[activeKey];
            const content = removeMarkdown(rawContent);
            const blob = new Blob([content], { type: 'text/plain' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${activeKey}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    // Download all sections combined
    const downloadAllContent = () => {
        if (summaryData?.summary_responses) {
            const entries = Object.entries(summaryData.summary_responses);
            let allContent = '';
            entries.forEach(([key, value]) => {
                allContent += `--- ${key.replace(/_/g, ' ')} ---\n\n${removeMarkdown(value)}\n\n`;
            });
            const blob = new Blob([allContent], { type: 'text/plain' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `all-summary.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <>
            <Walktour
                steps={joyrideSteps}
                run={runTour}
                stepIndex={tourStepIndex}
                continuous
                showSkipButton
                showBackButton
                showProgress
                locale={{
                    last: "🎉 Done",
                    next: "➡️ Next",
                    skip: "⏭️ Skip",
                    back: "⬅️ Back"
                }}
                callback={handleJoyrideCallback}
                styles={{ options: { zIndex: 9999 } }}
            />
            <Box
                id="summary-section"
                sx={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    p: 1,
                    gap: 1,
                    border: `1px solid ${theme.palette.divider}`,
                    height: '80vh',
                    flexGrow: 1,
                    overflow: 'hidden',
                    backgroundColor: theme.palette.mode === 'dark'
                        ? '#262e38'
                        : theme.palette.grey[200],
                }}
            >
                {/* Loading Overlay - only covers workspace */}
                {loading && (
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            bgcolor: 'rgba(0, 0, 0, 0.05)',
                            zIndex: 1300,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backdropFilter: 'blur(8px)',
                            // borderRadius: 2,
                        }}
                    >
                        <Box
                            sx={{
                                textAlign: 'center',
                                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '20px',
                                padding: '40px 60px',
                                border: theme.palette.mode === 'dark'
                                    ? '1px solid rgba(255, 255, 255, 0.1)'
                                    : '1px solid rgba(0, 0, 0, 0.1)',
                                boxShadow: theme.palette.mode === 'dark'
                                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
                                    : '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                animation: 'fadeIn 0.3s ease-in-out',
                                '@keyframes fadeIn': {
                                    '0%': { opacity: 0, transform: 'scale(0.9)' },
                                    '100%': { opacity: 1, transform: 'scale(1)' },
                                },
                            }}
                        >
                            {/* Animated spinner */}
                            <Box
                                sx={{
                                    width: 60,
                                    height: 60,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(45deg, #44cbb5, #3B82F6, #8B5CF6)',
                                    margin: '0 auto 24px auto',
                                    animation: 'spin 1s linear infinite',
                                    position: 'relative',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: '3px',
                                        left: '3px',
                                        right: '3px',
                                        bottom: '3px',
                                        borderRadius: '50%',
                                        bgcolor: theme.palette.mode === 'dark' ? '#1a1d22' : '#ffffff',
                                    },
                                    '@keyframes spin': {
                                        '0%': { transform: 'rotate(0deg)' },
                                        '100%': { transform: 'rotate(360deg)' },
                                    },
                                }}
                            />

                            <Typography
                                variant="h5"
                                sx={{
                                    color: theme.palette.mode === 'dark' ? '#ffffff' : '#1f2937',
                                    fontWeight: 700,
                                    mb: 1,
                                    background: 'linear-gradient(45deg, #44cbb5, #3B82F6)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                {loadingType === 'generating' ? 'Generating Content' : 'Loading Document'}
                            </Typography>

                            <Typography
                                variant="body1"
                                sx={{
                                    color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : '#6b7280',
                                    fontWeight: 400,
                                    opacity: 0.8,
                                }}
                            >
                                {loadingType === 'generating'
                                    ? 'Please wait while we generate your content...'
                                    : 'Please wait while we load your content...'}
                            </Typography>

                            {/* Progress dots */}
                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
                                {[0, 1, 2].map((i) => (
                                    <Box
                                        key={i}
                                        sx={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: '50%',
                                            bgcolor: '#44cbb5',
                                            animation: `bounce 1.4s ease-in-out ${i * 0.16}s infinite both`,
                                            '@keyframes bounce': {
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
                        </Box>
                    </Box>
                )}

                {/* LEFT SECTION: PDF Viewer always mounted */}
                <Box
                    id="ai-chat-section"
                    sx={{
                        flex: { xs: 'none', md: 1 }, // No flex on mobile, flex: 1 on desktop
                        display: 'flex',
                        flexDirection: 'column',
                        bgcolor: theme.palette.mode === 'dark'
                            ? theme.palette.grey[900]
                            : theme.palette.grey[100],
                        borderRadius: 2,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 0,
                        overflow: 'hidden',
                        border: 1,
                        borderColor: 'divider',
                    }}
                >
                    {!isMobile && <CustomToolbar />}
                    <Box sx={{ flexGrow: 1, overflow: 'hidden' }} className="pdf-container">
                        {isMobile ? (
                            // Mobile view: Show FileThumbnail and file details instead of PDF
                            <Box sx={{
                                p: 1,
                                display: 'flex',
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'flex-start',
                                height: '100%',
                                gap: 2
                            }}>
                                {pdfObjectUrl ? (
                                    <>
                                        <FileThumbnail file={summaryData?.file_name || 'document.pdf'} />
                                        <ListItemText
                                            primary={(summaryData?.file_name || 'document.pdf').slice(0, 20)}
                                            secondary={`${summaryData?.file_size ? (summaryData.file_size / 1024).toFixed(2) : '0.00'} KB`}
                                            secondaryTypographyProps={{
                                                component: 'span',
                                                typography: 'caption',
                                            }}
                                            sx={{ textAlign: 'left' }}
                                        />
                                        <IconButton
                                            aria-label="Preview PDF"
                                            onClick={() => setPdfPreviewOpen(true)}
                                            sx={{ ml: 1 }}
                                        >
                                            <Iconify icon="mdi:eye-outline" width={22} height={22} />
                                        </IconButton>
                                    </>
                                ) : (
                                    <Typography color="text.secondary" sx={{ p: 2 }}>
                                        No PDF uploaded or invalid file type.
                                    </Typography>
                                )}
                            </Box>
                        ) : (
                            // Desktop view: Show full PDF viewer
                            pdfObjectUrl ? (
                                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                                    <Box sx={{ width: '100%', height: '100%', }}>
                                        <Viewer
                                            defaultScale={SpecialZoomLevel.PageWidth}
                                            scrollMode={ScrollMode.Vertical}
                                            viewMode={ViewMode.SinglePageWithCover}
                                            fileUrl={pdfObjectUrl}
                                            plugins={[toolbarPluginInstance]}
                                        />
                                    </Box>
                                </Worker>
                            ) : (
                                <Typography color="text.secondary" sx={{ p: 2 }}>
                                    No PDF uploaded or invalid file type.
                                </Typography>
                            )
                        )}
                    </Box>
                </Box>

                {/* RIGHT SECTION: Only tab content changes */}
                <Box
                    sx={{
                        flex: 1,
                        // bgcolor: theme.palette.mode === 'dark'
                        //     ? theme.palette.grey[800]
                        //     : theme.palette.grey[50],
                        borderRadius: 2,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 0,
                        minHeight: 400,
                        flexDirection: 'column',
                        display: 'flex',
                        alignItems: 'stretch',
                        justifyContent: 'stretch',
                        overflow: 'hidden',
                        // border: 1,
                        borderColor: 'divider',
                    }}
                >
                    <Box>
                        <Box sx={{
                            display: 'flex', alignItems: 'center', p: 0,
                            bgcolor: theme.palette.mode === 'dark'
                                ? '#262e38'
                                : '#f4f6f8',
                        }}>
                            <Tabs
                                value={tab}
                                onChange={handleChange}
                                variant="scrollable"
                                scrollButtons="auto"
                                sx={(theme) => ({
                                    // border: 1,
                                    // borderColor: 'divider',
                                    mb: 1,
                                    pr: 2,
                                    pl: 2,
                                    width: '100%',
                                    borderRadius: 2,
                                    // backgroundColor:
                                    //     theme.palette.mode === 'dark'
                                    //         ? theme.palette.background.paper
                                    //         : theme.palette.grey[200],
                                    '& .MuiTabs-flexContainer': {
                                        justifyContent: { xs: 'flex-start', md: 'center' }, // flex-start on mobile, center on desktop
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
                                            mr: { xs: 1, md: 3 }, // Less margin on mobile
                                            minWidth: { xs: 'auto', md: 'auto' }, // Allow more flexible width on mobile
                                        }}
                                    />
                                ))}
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Button
                                        id="prompt-type-dropdown"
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
                                    {/* All Files Button */}
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',

                                            px: 1,
                                            py: 0.5,
                                            borderRadius: 1,
                                            transition: 'all 0.2s ease-in-out',
                                            '&:hover': {
                                                backgroundColor: theme.palette.action.hover,
                                            }
                                        }}
                                        title="Files"
                                        onClick={() => navigate('/all-files/summarizer')}
                                    >
                                        <Iconify icon="solar:folder-with-files-bold-duotone" color="#42ccb4" width={20} />
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontSize: '9px',
                                                fontWeight: 'bold',
                                                textAlign: 'center',
                                                mt: 0.2,
                                                color: theme.palette.text.secondary,
                                            }}
                                        >
                                            All Files
                                        </Typography>
                                    </Box>
                                    <Tooltip title="Download All Content" placement="top">
                                        <span>
                                            <IconButton
                                                aria-label="download all"
                                                size="small"
                                                onClick={() => downloadAllContent()}
                                                disabled={!summaryData?.summary_responses}
                                                sx={{
                                                    color: theme.palette.info.main,
                                                    '&:hover': {
                                                        bgcolor: theme.palette.info.light,
                                                    }
                                                }}
                                            >
                                                <Iconify icon="mdi:download" width={22} height={22} />
                                            </IconButton>
                                        </span>
                                    </Tooltip>
                                </Box>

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
                                    {summarizeOptions.map((option, index) => {
                                        let isGenerated = false;
                                        if (summaryData?.summary_responses) {
                                            if (option.prompt_name && summaryData.summary_responses[option.prompt_name]) {
                                                isGenerated = true;
                                            } else {
                                                // Only apply fuzzy matching if prompt_name is not found
                                                const normalize = str => str?.toLowerCase().replace(/\s|_/g, '');
                                                const optNameNorm = normalize(option.name);
                                                isGenerated = Object.keys(summaryData.summary_responses).some(key => {
                                                    const normalizedKey = normalize(key);
                                                    return normalizedKey === optNameNorm; // Exact normalized match only
                                                });
                                            }
                                        }

                                        const firstGeneratedIndex = summarizeOptions.findIndex(opt => {
                                            if (!summaryData?.summary_responses) return false;
                                            if (opt.prompt_name && summaryData.summary_responses[opt.prompt_name]) return true;
                                            const normalize = str => str?.toLowerCase().replace(/\s|_/g, '');
                                            const optNameNorm = normalize(opt.name);
                                            return Object.keys(summaryData.summary_responses).some(key => {
                                                const normalizedKey = normalize(key);
                                                return normalizedKey === optNameNorm;
                                            });
                                        });

                                        const shouldSelect = summarizeType === option.name ||
                                            (!summarizeType && index === firstGeneratedIndex);

                                        return (
                                            <MenuItem
                                                key={option._id}
                                                selected={shouldSelect}
                                                onClick={() => handleMenuSelect(option)}
                                            >
                                                {option.name}
                                                {isGenerated && (
                                                    <Iconify icon="mdi:check-circle" color="#44cbb5" style={{ marginLeft: 8 }} width={18} height={18} />
                                                )}
                                            </MenuItem>
                                        );
                                    })}

                                </Menu>
                            </Tabs>


                        </Box>
                        {/* --- Editor Area --- */}
                        <Box
                            sx={{
                                flex: 1,
                                minHeight: 0,
                                height: 'calc(80vh - 56px)',
                                overflow: 'auto',
                                scrollbarWidth: 'thin',
                                '&::-webkit-scrollbar': {
                                    width: '3px',
                                },
                                '&::-webkit-scrollbar-thumb': {
                                    backgroundColor: 'rgba(0,0,0,0.3)',
                                    borderRadius: '3px',
                                },
                                '&::-webkit-scrollbar-track': {
                                    backgroundColor: 'transparent',
                                },
                                '-ms-overflow-style': 'auto',
                            }}
                        >
                            {customTabs.value === 'summary' && (
                                <Box sx={{ height: '70vh', overflow: 'auto', position: 'relative' }} ref={containerRef}>
                                    <Box sx={{
                                        position: 'sticky',
                                        top: 0,
                                        zIndex: 10,
                                        bgcolor: theme.palette.background.paper,
                                        borderBottom: '1px solid #e0e0e0',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        p: 1,
                                        pl: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <Typography
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: 14,
                                                color: theme.palette.text.primary,
                                                letterSpacing: 0.5,
                                            }}
                                        >
                                            {activeKey ? activeKey.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Select a Section'}
                                        </Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>

                                            <IconButton
                                                aria-label="copy"
                                                size="small"
                                                sx={{
                                                    color: theme.palette.primary.main,
                                                    '&:hover': {
                                                        bgcolor: theme.palette.primary.light,
                                                    }
                                                }}
                                                disabled={!activeKey}
                                                onClick={() => {
                                                    if (activeKey && summaryData?.summary_responses?.[activeKey]) {
                                                        const textToCopy = summaryData.summary_responses[activeKey];
                                                        navigator.clipboard.writeText(textToCopy)
                                                            .then(() => {
                                                                toast.success('Copied to clipboard');
                                                            })
                                                            .catch(() => {
                                                                toast.error('Failed to copy');
                                                            });
                                                    }
                                                }}
                                            >
                                                <Iconify icon="mdi:content-copy" width={20} height={20} />
                                            </IconButton>
                                            <IconButton
                                                aria-label="download"
                                                size="small"
                                                sx={{
                                                    color: theme.palette.info.main,
                                                    '&:hover': {
                                                        bgcolor: theme.palette.info.light,
                                                    }
                                                }}
                                                disabled={!activeKey || !summaryData?.summary_responses?.[activeKey]}
                                                onClick={() => downloadActiveContent()}
                                            >
                                                <Iconify icon="mdi:download" width={20} height={20} />
                                            </IconButton>
                                            <IconButton
                                                aria-label="delete"
                                                size="small"
                                                sx={{
                                                    color: theme.palette.error.main,
                                                    '&:hover': {
                                                        bgcolor: theme.palette.error.light,
                                                    }
                                                }}
                                                disabled={!activeKey}
                                                onClick={() => {
                                                    if (activeKey) handleDeleteClick(activeKey);
                                                }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Box>                                    </Box>

                                    <Form methods={methods}>
                                        {summaryData?.summary_responses
                                            ? Object.entries(summaryData.summary_responses).map(([key, value]) => (
                                                <Box key={key} ref={el => sectionRefs.current[key] = el} data-key={key}
                                                    sx={{
                                                        // border: '1px solid #e0e0e0',
                                                        borderRadius: 3,
                                                        // borderTopRightRadius: 0,
                                                        // borderTopLeftRadius: 0,
                                                        // p: 3,
                                                        mb: 3,
                                                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                                                        bgcolor: theme.palette.background.paper,
                                                        transition: 'transform 0.2s',
                                                        '&:hover': {
                                                            transform: 'translateY(-2px)',
                                                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                                                        }
                                                    }}>
                                                    {/* Section Header */}
                                                    <Typography variant="subtitle1" sx={{
                                                        fontWeight: 700,
                                                        color: theme.palette.text.primary,
                                                        // mb: 2,
                                                        borderBottom: '2px solid #f0f0f0',
                                                        textAlign: 'center',
                                                        p: 2,
                                                    }}>
                                                        {key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                                                    </Typography>

                                                    <Box sx={{
                                                        p: 3,
                                                        backgroundColor: theme.palette.mode === 'dark'
                                                            ? '#1a1d22'
                                                            : '#ffffff'
                                                    }}>
                                                        <Markdown>
                                                            {typeof value === 'string' ? value.replace(/\\\\n/g, '\n').replace(/\\n/g, '\n') : value}
                                                        </Markdown>
                                                    </Box>

                                                </Box>
                                            ))
                                            : (
                                                <Box sx={{
                                                    p: 3,
                                                    backgroundColor: theme.palette.mode === 'dark'
                                                        ? '#1a1d22'
                                                        : '#ffffff'
                                                }}>
                                                    <Markdown>
                                                        {typeof summaryContent === 'string' ? summaryContent.replace(/\\\\n/g, '\n').replace(/\\n/g, '\n') : summaryContent}
                                                    </Markdown>
                                                </Box>
                                            )}
                                    </Form>
                                </Box>
                            )}


                            {customTabs.value === 'notes' && (
                                <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

                                    {/* Simple Chat Counter */}
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'center',
                                            py: 1,
                                            borderBottom: `1px solid ${theme.palette.divider}`,
                                        }}
                                    >
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                fontSize: '0.75rem',
                                                color: (chatMessages.filter(msg => msg.sender === 'user').length) >= MAX_CHAT_LIMIT
                                                    ? theme.palette.error.main
                                                    : theme.palette.text.secondary,
                                                fontWeight: 500
                                            }}
                                        >
                                            {chatMessages.filter(msg => msg.sender === 'user').length}/{MAX_CHAT_LIMIT} messages
                                            {(chatMessages.filter(msg => msg.sender === 'user').length) >= MAX_CHAT_LIMIT && " - limit reached"}
                                        </Typography>
                                    </Box>

                                    {/* Chat Messages */}
                                    <Box
                                        ref={chatMessagesRef}
                                        sx={{
                                            flex: 1,
                                            overflowY: 'auto',
                                            px: 2,
                                            py: 2,
                                            bgcolor: theme.palette.mode === 'dark' ? '#111827' : '#ffffff',
                                            scrollbarWidth: 'none',
                                            scrollBehavior: 'smooth',
                                            '&::-webkit-scrollbar': {
                                                display: 'none',
                                            },
                                            '-ms-overflow-style': 'none',
                                        }}
                                    >
                                        {chatMessages.length === 0 ? (
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    height: '100%',
                                                    minHeight: 320,
                                                    pt: 6,
                                                    pb: 2,

                                                    background: theme.palette.mode === 'dark' ? 'linear-gradient(135deg, #23272f 0%, #1a1d22 100%)' : 'none',
                                                }}
                                            >
                                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                                    <span style={{ fontSize: 24, marginRight: 8 }}>👋</span>
                                                    <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.mode === 'dark' ? '#fff' : '#222' }}>Hi</Typography>
                                                </Box>
                                                <Typography variant="body1" sx={{ color: theme.palette.mode === 'dark' ? '#e0e0e0' : '#444', mb: 0.5, fontSize: 16, textAlign: 'center', fontWeight: 500 }}>
                                                    I'm your AI assistant. Feel free to ask me anything about this note!
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: theme.palette.mode === 'dark' ? '#b2ebf2' : '#888', mb: 3, fontSize: 14, textAlign: 'center' }}>
                                                    Experience next-level conversations with SpeedyChat AI.
                                                </Typography>
                                                <Box sx={{ width: '100%', maxWidth: 520, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                                    {[{
                                                        icon: 'mdi:key',
                                                        text: 'List 5 keywords and explain their meanings.'
                                                    }, {
                                                        icon: 'mdi:chart-bar',
                                                        text: 'Extract important data or statistics.'
                                                    }, {
                                                        icon: 'mdi:clipboard-text-outline',
                                                        text: 'Extract the outline.'
                                                    }, {
                                                        icon: 'mdi:sparkles',
                                                        text: 'What are the innovative aspects of this content?'
                                                    }, {
                                                        icon: 'mdi:target',
                                                        text: 'Briefly summarize the core content of the document.'
                                                    }].map((item, idx) => (
                                                        <Box
                                                            key={item.text}
                                                            sx={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'space-between',
                                                                px: 2.5,
                                                                py: 1.5,
                                                                borderRadius: 2,
                                                                boxShadow: theme.palette.mode === 'dark' ? '0 1px 8px rgba(68,203,181,0.13)' : '0 1px 8px rgba(68,203,181,0.07)',
                                                                background: theme.palette.mode === 'dark' ? '#23272f' : '#fff',
                                                                border: theme.palette.mode === 'dark' ? '1px solid #2d323b' : '1px solid #f3f3f3',
                                                                cursor: 'pointer',
                                                                transition: 'box-shadow 0.2s, border-color 0.2s',
                                                                mb: 0.5,
                                                                '&:hover': {
                                                                    boxShadow: theme.palette.mode === 'dark' ? '0 4px 16px rgba(68,203,181,0.23)' : '0 4px 16px rgba(68,203,181,0.13)',
                                                                    borderColor: theme.palette.mode === 'dark' ? '#44cbb5' : '#e0f7fa',
                                                                },
                                                            }}
                                                            onClick={() => {
                                                                setChatInput("");
                                                                if (item.text && !loading && !isChatLoading && ws) {
                                                                    setIsChatLoading(true);
                                                                    const payload = {
                                                                        message: item.text,
                                                                        docs_id: "",
                                                                        isSummarizer: true,
                                                                        isfree: false,
                                                                        chat_data_index: "",
                                                                        model_name: "gpt-4.1-mini",
                                                                        summarizer_docs_id: _id,
                                                                        db_name: "",
                                                                        user_id: user.user_id,
                                                                    };
                                                                    ws.send(JSON.stringify(payload));
                                                                    setChatMessages((prev) => [...prev, { sender: 'user', message: item.text }]);
                                                                }
                                                            }}
                                                        >
                                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                                <Iconify icon={item.icon} width={20} height={20} sx={{ mr: 1, color: theme.palette.mode === 'dark' ? '#44cbb5' : '#444' }} />
                                                                <Typography sx={{ color: theme.palette.mode === 'dark' ? '#e0e0e0' : '#444', fontSize: 14 }}>{item.text}</Typography>
                                                            </Box>
                                                            <Iconify icon="mdi:arrow-right" width={20} height={20} sx={{ color: theme.palette.mode === 'dark' ? '#44cbb5' : '#bbb' }} />
                                                        </Box>
                                                    ))}
                                                </Box>
                                            </Box>
                                        ) : (
                                            chatMessages.map((msg, idx) => {
                                                // Check if bot message contains a question list (array or stringified array)
                                                let questionList = [];
                                                let answerText = msg.answer || "";
                                                if (msg.sender === 'bot' && msg.answer) {
                                                    try {
                                                        // If answer contains 'question_list[...]' at the end, extract it
                                                        const match = msg.answer.match(/question_list\s*\[(.*?)]\s*$/s);
                                                        if (match) {
                                                            // Try to parse as JSON array
                                                            const arrStr = `[${match[1]}]`;
                                                            questionList = JSON.parse(arrStr.replace(/\"/g, '"'));
                                                            // Remove the question_list part from the answer for display
                                                            answerText = msg.answer.replace(/question_list\s*\[.*?]$/s, '').trim();
                                                        }
                                                    } catch (e) {
                                                        // fallback: do nothing
                                                    }
                                                }
                                                return (
                                                    <Box
                                                        key={idx}
                                                        sx={{
                                                            display: 'flex',
                                                            justifyContent:
                                                                msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                                            mb: 2,
                                                        }}
                                                    >
                                                        {msg.sender === 'user' ? (
                                                            <Box
                                                                sx={{
                                                                    maxWidth: '70%',
                                                                    px: 2,
                                                                    py: 1.5,
                                                                    borderRadius: '18px',
                                                                    fontSize: 14,
                                                                    lineHeight: 1.5,
                                                                    bgcolor: theme.palette.primary.main,
                                                                    color: '#fff',
                                                                }}
                                                            >
                                                                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', fontSize: 16 }}>
                                                                    {msg.message}
                                                                </Typography>
                                                            </Box>
                                                        ) : (
                                                            <Box
                                                                sx={{
                                                                    maxWidth: '85%',
                                                                    position: 'relative',
                                                                }}
                                                            >
                                                                <Box
                                                                    sx={{
                                                                        px: 3,
                                                                        py: 2,
                                                                        pr: 6, // Extra padding for copy button
                                                                        borderRadius: '18px',
                                                                        fontSize: 14,
                                                                        lineHeight: 1.5,
                                                                        bgcolor: theme.palette.mode === 'dark' ? '#1e293b' : '#f8f9fa',
                                                                        color: theme.palette.text.primary,
                                                                        border: theme.palette.mode === 'dark' ? '1px solid #374151' : '1px solid #e5e7eb',
                                                                        position: 'relative',
                                                                    }}
                                                                >
                                                                    <Typography
                                                                        variant="body2"
                                                                        sx={{ whiteSpace: 'pre-wrap', fontSize: 16 }}
                                                                        dangerouslySetInnerHTML={{
                                                                            __html: markdownToHtml(answerText),
                                                                        }}
                                                                    />
                                                                    <IconButton
                                                                        size="small"
                                                                        sx={{
                                                                            position: 'absolute',
                                                                            top: 8,
                                                                            right: 8,
                                                                            width: 28,
                                                                            height: 28,
                                                                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                                                                            border: theme.palette.mode === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.08)',
                                                                            '&:hover': {
                                                                                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
                                                                                transform: 'scale(1.05)',
                                                                            },
                                                                            transition: 'all 0.2s ease-in-out',
                                                                        }}
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(msg.answer || msg.message);
                                                                        }}
                                                                    >
                                                                        <Iconify icon="mdi:content-copy" width={14} height={14} />
                                                                    </IconButton>
                                                                </Box>
                                                                {/* Render question list if present */}
                                                                {questionList.length > 0 && (
                                                                    <Box sx={{ mt: 2, p: 2, bgcolor: theme.palette.mode === 'dark' ? '#23272f' : '#e3f2fd', borderRadius: 2, border: '1px solid #90caf9' }}>
                                                                        <Typography variant="subtitle2" sx={{ mb: 1, color: theme.palette.mode === 'dark' ? '#90caf9' : '#1976d2', fontWeight: 600 }}>
                                                                            Related Questions:
                                                                        </Typography>
                                                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                                                            {questionList.map((q, i) => (
                                                                                <Box
                                                                                    key={i}
                                                                                    sx={{
                                                                                        border: '1.5px solid',
                                                                                        borderColor: theme.palette.mode === 'dark' ? '#44cbb5' : '#1976d2',
                                                                                        borderRadius: 2,
                                                                                        p: 1.2,
                                                                                        mb: 0.5,
                                                                                        fontSize: 15,
                                                                                        color: theme.palette.text.primary,
                                                                                        background: theme.palette.mode === 'dark' ? '#1a1d22' : '#fff',
                                                                                        cursor: 'pointer',
                                                                                        transition: 'box-shadow 0.2s, border-color 0.2s',
                                                                                        boxShadow: theme.palette.mode === 'dark' ? '0 1px 8px rgba(68,203,181,0.13)' : '0 1px 8px rgba(68,203,181,0.07)',
                                                                                        '&:hover': {
                                                                                            borderColor: theme.palette.mode === 'dark' ? '#90caf9' : '#44cbb5',
                                                                                            boxShadow: theme.palette.mode === 'dark' ? '0 4px 16px rgba(68,203,181,0.23)' : '0 4px 16px rgba(68,203,181,0.13)',
                                                                                            background: theme.palette.mode === 'dark' ? '#23272f' : '#e3f2fd',
                                                                                        },
                                                                                    }}
                                                                                    onClick={() => {
                                                                                        if (!loading && !isChatLoading && ws) {
                                                                                            setIsChatLoading(true);
                                                                                            const payload = {
                                                                                                message: q,
                                                                                                docs_id: "",
                                                                                                isSummarizer: true,
                                                                                                isfree: false,
                                                                                                chat_data_index: "",
                                                                                                model_name: "gpt-4.1-mini",
                                                                                                summarizer_docs_id: _id,
                                                                                                db_name: "",
                                                                                                user_id: user.user_id,
                                                                                            };
                                                                                            ws.send(JSON.stringify(payload));
                                                                                            setChatMessages((prev) => [...prev, { sender: 'user', message: q }]);
                                                                                        }
                                                                                    }}
                                                                                >
                                                                                    {q}
                                                                                </Box>
                                                                            ))}
                                                                        </Box>
                                                                    </Box>
                                                                )}
                                                            </Box>
                                                        )}
                                                    </Box>
                                                );
                                            })
                                        )}

                                        {/* Typing indicator when chat is loading */}
                                        {isChatLoading && (
                                            <Box
                                                sx={{
                                                    display: 'flex',
                                                    justifyContent: 'flex-start',
                                                    mb: 2,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        maxWidth: '90%',
                                                        px: 2,
                                                        py: 1,
                                                        borderRadius: 2,
                                                        fontSize: 14,
                                                        lineHeight: 1.5,
                                                        bgcolor: theme.palette.mode === 'dark' ? '#1e293b' : '#fff',
                                                        color: theme.palette.text.primary,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 1,
                                                    }}
                                                >
                                                    {/* <Typography variant="body2" sx={{ fontSize: 16 }}>
                                                        AI is typing
                                                    </Typography> */}
                                                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                                                        {[0, 1, 2].map((i) => (
                                                            <Box
                                                                key={i}
                                                                sx={{
                                                                    width: 6,
                                                                    height: 6,
                                                                    borderRadius: '50%',
                                                                    bgcolor: '#44cbb5',
                                                                    animation: `bounce 1.4s ease-in-out ${i * 0.16}s infinite both`,
                                                                    '@keyframes bounce': {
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
                                                </Box>
                                            </Box>
                                        )}

                                    </Box>

                                    {/* Input Area */}
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            p: 1,
                                            pb: 0,
                                            borderColor: theme.palette.divider,
                                            gap: 1,
                                        }}
                                    >

                                        <TextField
                                            required
                                            fullWidth
                                            multiline
                                            minRows={1}
                                            maxRows={7}
                                            value={chatInput}
                                            onChange={(e) => setChatInput(e.target.value)}
                                            placeholder={
                                                chatMessages.filter(msg => msg.sender === 'user').length >= MAX_CHAT_LIMIT
                                                    ? "Chat limit reached - Upload new document"
                                                    : "Type your message..."
                                            }
                                            disabled={isChatLoading || chatMessages.filter(msg => msg.sender === 'user').length >= MAX_CHAT_LIMIT}
                                            onKeyDown={(event) => {
                                                const userMessageCount = chatMessages.filter(msg => msg.sender === 'user').length;
                                                if (event.key === "Enter" && !event.shiftKey) {
                                                    event.preventDefault();
                                                    if (chatInput.trim() !== "" && !loading && !isChatLoading && userMessageCount < MAX_CHAT_LIMIT) {
                                                        handleSendMessage();
                                                    }
                                                }
                                            }}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: 3,
                                                    '&.Mui-disabled': {
                                                        bgcolor: summaryData?.chat_data?.length >= MAX_CHAT_LIMIT
                                                            ? theme.palette.mode === 'dark'
                                                                ? 'rgba(244, 67, 54, 0.06)'
                                                                : 'rgba(244, 67, 54, 0.03)'
                                                            : 'inherit',
                                                    }
                                                },
                                                '& .MuiInputBase-input::placeholder': {
                                                    color: summaryData?.chat_data?.length >= MAX_CHAT_LIMIT
                                                        ? theme.palette.error.main
                                                        : theme.palette.text.secondary,
                                                    opacity: 1,
                                                }
                                            }}
                                            InputProps={{
                                                sx: { display: "flex", alignItems: "flex-end" },
                                                startAdornment: (
                                                    <InputAdornment
                                                        position="start"
                                                        sx={{
                                                            alignItems: "center",
                                                            height: '100%',
                                                            ml: 0.5,
                                                            mt: '0 !important'
                                                        }}
                                                    >
                                                        <Tooltip
                                                            title="Choose from quick prompts"
                                                            placement="top"
                                                            arrow
                                                        >
                                                            <IconButton
                                                                onClick={() => setShowPromptMenu(true)}
                                                                size="small"
                                                                sx={{
                                                                    color: theme.palette.mode === 'dark' ? '#44cbb5' : '#666',
                                                                    p: 1,
                                                                    '&:hover': {
                                                                        bgcolor: theme.palette.mode === 'dark'
                                                                            ? 'rgba(68,203,181,0.1)'
                                                                            : 'rgba(0,0,0,0.05)',
                                                                    },
                                                                }}
                                                            >
                                                                <Iconify
                                                                    icon="material-symbols:magic-button-outline"
                                                                    width={20}
                                                                    sx={{
                                                                        transition: 'transform 0.2s ease-in-out',
                                                                        '&:hover': {
                                                                            transform: 'rotate(10deg)'
                                                                        }
                                                                    }}
                                                                />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </InputAdornment>
                                                ),
                                                endAdornment: (
                                                    <InputAdornment
                                                        position="end"
                                                        sx={{ alignItems: "flex-end", display: "flex", mb: "-7px !important" }}
                                                    >
                                                        <IconButton
                                                            onClick={() => {
                                                                const userMessageCount = chatMessages.filter(msg => msg.sender === 'user').length;
                                                                if (chatInput.trim() !== "" && !isChatLoading && userMessageCount < MAX_CHAT_LIMIT) {
                                                                    handleSendMessage();
                                                                }
                                                            }}
                                                            disabled={chatInput.trim() === "" || loading || isChatLoading || chatMessages.filter(msg => msg.sender === 'user').length >= MAX_CHAT_LIMIT}
                                                            sx={{
                                                                bgcolor: chatMessages.filter(msg => msg.sender === 'user').length >= MAX_CHAT_LIMIT
                                                                    ? theme.palette.error.main
                                                                    : theme.palette.primary.main,
                                                                color: 'white',
                                                                borderRadius: 2,
                                                                p: 1,
                                                                '&:hover': {
                                                                    bgcolor: summaryData?.chat_data?.length >= MAX_CHAT_LIMIT
                                                                        ? theme.palette.error.dark
                                                                        : theme.palette.primary.dark,
                                                                },
                                                                '&.Mui-disabled': {
                                                                    bgcolor: theme.palette.action.disabled,
                                                                    color: theme.palette.action.disabled,
                                                                }
                                                            }}
                                                        >
                                                            <Iconify
                                                                icon={summaryData?.chat_data?.length >= MAX_CHAT_LIMIT ? "material-symbols:block" : "iconamoon:send-fill"}
                                                                width={20}
                                                            />
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />

                                        {/* Hidden file input */}
                                        <input
                                            type="file"
                                            id="file-input"
                                            style={{ display: "none" }}
                                            accept=".jpg,.jpeg,.png,.gif,.pdf"
                                            onChange={(e) => {
                                                logger.log("File selected:", e.target.files[0]);
                                            }}
                                        />
                                    </Box>
                                </Box>
                            )}

                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* Top Up Credits Dialog */}
            <FileManagerNewFolderDialog
                newFolder={newFolder}
                open={newFolder.value}
                onClose={newFolder.onFalse}
                title="Top Up Credits"
                onCreate={() => {
                    newFolder.onFalse();
                }}
                credit
            />
            <SubscriptionModal
                isSubscriptionModalOpen={isSubscriptionModalOpen}
                setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
            />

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
                            {`The amount to be deducted is ${price} credits per ${tab === 0 ? 'page' : '200 words'}. Do you want to proceed?`}
                        </Typography>
                    </Box>

                    <Typography variant="caption" color="text.secondary">
                        Keep exploring! You have more free limits available today.
                    </Typography>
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
                            // Continue with summarization
                            handleSummarize();
                        }}
                        endIcon={<MonetizationOnIcon />}
                        autoFocus
                    >
                        Confirm & Continue
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Insufficient credits modal */}
            <Dialog
                fullWidth
                maxWidth="xs"
                open={showInsufficientModal}
                onClose={() => setShowInsufficientModal(false)}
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
                    Top Up Required
                </DialogTitle>

                <DialogContent>
                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                        <ChatBubbleOutlineIcon color="primary" />
                        <Typography variant="body1" fontWeight={500}>
                            You don't have enough credits to continue. Please top up.
                        </Typography>
                    </Box>

                    <Typography variant="caption" color="text.secondary">
                        Unlock more responses and continue your experience without interruptions.
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setShowInsufficientModal(false)}
                        startIcon={<CancelOutlinedIcon />}
                        sx={{ color: '#888' }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={() => {
                            setShowInsufficientModal(false);
                            handleTopup();
                        }}
                        endIcon={<MonetizationOnIcon />}
                        autoFocus
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Custom Prompt Dialog */}
            <Dialog
                open={showCustomPromptDialog}
                onClose={() => setShowCustomPromptDialog(false)}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>Enter Custom Prompt</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Custom Prompt"
                        type="text"
                        fullWidth
                        multiline
                        rows={4}
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder="Enter your custom prompt here..."
                        variant="outlined"
                        sx={{ mt: 2 }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowCustomPromptDialog(false)}>Cancel</Button>
                    <Button
                        onClick={() => {
                            if (customPrompt.trim()) {
                                setShowCustomPromptDialog(false);
                            }
                        }}
                        variant="contained"
                        disabled={!customPrompt.trim()}
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialogOpen} onClose={handleDeleteCancel}>
                <Box sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Delete this summary?</Typography>
                    <Typography sx={{ mb: 2 }}>Are you sure you want to delete <b>{deleteTarget}</b>?</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button onClick={handleDeleteCancel} color="inherit" disabled={deleteLoading}>Cancel</Button>
                        <Button
                            onClick={handleDeleteConfirm}
                            color="error"
                            variant="contained"
                            disabled={deleteLoading}
                            startIcon={deleteLoading ? <CircularProgress size={16} color="inherit" /> : null}
                        >
                            {deleteLoading ? 'Deleting...' : 'Delete'}
                        </Button>
                    </Box>
                </Box>
            </Dialog>

            {/* Compact Chat Limit Dialog */}
            <Dialog
                fullWidth
                maxWidth="xs"
                open={showChatLimitModal}
                onClose={() => setShowChatLimitModal(false)}
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        background: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                        boxShadow: theme.palette.mode === 'dark'
                            ? '0 20px 40px rgba(0, 0, 0, 0.6)'
                            : '0 20px 40px rgba(0, 0, 0, 0.15)',
                    }
                }}
            >
                <DialogContent sx={{ p: 3, textAlign: 'center' }}>
                    {/* Icon and Count */}
                    <Box sx={{ mb: 2 }}>
                        <Box
                            sx={{
                                width: 60,
                                height: 60,
                                borderRadius: '50%',
                                bgcolor: theme.palette.error.light,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mx: 'auto',
                                mb: 2,
                            }}
                        >
                            <ChatBubbleOutlineIcon
                                sx={{
                                    color: theme.palette.error.main,
                                    fontSize: 28
                                }}
                            />
                        </Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 600,
                                color: theme.palette.text.primary,
                                mb: 1
                            }}
                        >
                            Chat Limit Reached
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                color: theme.palette.text.secondary,
                                mb: 2
                            }}
                        >
                            You've used all {MAX_CHAT_LIMIT} messages for this document.
                        </Typography>
                    </Box>

                    {/* Simple Action Message */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: theme.palette.mode === 'dark'
                                ? 'rgba(255,255,255,0.03)'
                                : 'rgba(0,0,0,0.02)',
                            border: `1px solid ${theme.palette.divider}`,
                            mb: 3
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                color: theme.palette.text.primary,
                                fontWeight: 500
                            }}
                        >
                            📄 Upload a new document to continue chatting
                        </Typography>
                    </Box>
                </DialogContent>

                <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
                    <Button
                        onClick={() => setShowChatLimitModal(false)}
                        sx={{
                            px: 3,
                            color: theme.palette.text.secondary,
                            '&:hover': {
                                bgcolor: theme.palette.mode === 'dark'
                                    ? 'rgba(255,255,255,0.05)'
                                    : 'rgba(0,0,0,0.05)'
                            }
                        }}
                    >
                        Later
                    </Button>
                    <Button
                        variant="contained"
                        onClick={() => {
                            setShowChatLimitModal(false);
                            navigate('/dashboard/ai-tools/summarizer');
                        }}
                        sx={{
                            px: 3,
                            borderRadius: 2,
                            boxShadow: 'none',
                            '&:hover': {
                                boxShadow: 'none',
                                transform: 'translateY(-1px)',
                            },
                            transition: 'all 0.2s ease'
                        }}
                        startIcon={<TextSnippetIcon />}
                    >
                        Upload Document
                    </Button>
                </DialogActions>
            </Dialog>
            {/* PDF Preview Dialog */}
            {/* Prompt Menu Dialog */}
            <Dialog
                open={showPromptMenu}
                onClose={() => setShowPromptMenu(false)}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        backgroundColor: theme.palette.mode === 'dark' ? '#1a1d22' : '#ffffff',
                    }
                }}
            >
                <DialogContent sx={{ p: 3 }}>
                    <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <span style={{ fontSize: 24, marginRight: 8 }}>✨</span>
                            <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.mode === 'dark' ? '#fff' : '#222' }}>
                                Quick Prompts
                            </Typography>
                        </Box>
                        <Typography sx={{ color: theme.palette.mode === 'dark' ? '#b2ebf2' : '#666' }}>
                            Choose from these prompts or type your own question
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {[{
                            icon: 'mdi:key',
                            text: 'List 5 keywords and explain their meanings.'
                        }, {
                            icon: 'mdi:chart-bar',
                            text: 'Extract important data or statistics.'
                        }, {
                            icon: 'mdi:clipboard-text-outline',
                            text: 'Extract the outline.'
                        }, {
                            icon: 'mdi:sparkles',
                            text: 'What are the innovative aspects of this content?'
                        }, {
                            icon: 'mdi:target',
                            text: 'Briefly summarize the core content of the document.'
                        }].map((item) => (
                            <Box
                                key={item.text}
                                onClick={() => {
                                    setChatInput("");
                                    if (item.text && !loading && !isChatLoading && ws) {
                                        setIsChatLoading(true);
                                        const payload = {
                                            message: item.text,
                                            docs_id: "",
                                            isSummarizer: true,
                                            isfree: false,
                                            chat_data_index: "",
                                            model_name: "gpt-4.1-mini",
                                            summarizer_docs_id: _id,
                                            db_name: "",
                                            user_id: user.user_id,
                                        };
                                        ws.send(JSON.stringify(payload));
                                        setChatMessages((prev) => [...prev, { sender: 'user', message: item.text }]);
                                        setShowPromptMenu(false);
                                    }
                                }}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    p: 2,
                                    borderRadius: 2,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    backgroundColor: theme.palette.mode === 'dark' ? '#23272f' : '#fff',
                                    border: `1px solid ${theme.palette.mode === 'dark' ? '#2d323b' : '#f0f0f0'}`,
                                    '&:hover': {
                                        backgroundColor: theme.palette.mode === 'dark' ? '#2d323b' : '#f8f9fa',
                                        transform: 'translateY(-2px)',
                                        boxShadow: theme.palette.mode === 'dark'
                                            ? '0 4px 12px rgba(0,0,0,0.3)'
                                            : '0 4px 12px rgba(0,0,0,0.1)',
                                    }
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Iconify icon={item.icon} width={24} height={24}
                                        sx={{ color: theme.palette.mode === 'dark' ? '#44cbb5' : '#666' }}
                                    />
                                    <Typography sx={{
                                        color: theme.palette.mode === 'dark' ? '#e0e0e0' : '#444',
                                        fontSize: 15
                                    }}>
                                        {item.text}
                                    </Typography>
                                </Box>
                                <Iconify
                                    icon="mdi:arrow-right"
                                    width={20}
                                    height={20}
                                    sx={{ color: theme.palette.mode === 'dark' ? '#44cbb5' : '#666' }}
                                />
                            </Box>
                        ))}
                    </Box>
                </DialogContent>
            </Dialog>

            {/* PDF Preview Dialog */}
            <Dialog
                open={pdfPreviewOpen}
                onClose={() => setPdfPreviewOpen(false)}
                maxWidth="md"
                fullWidth
            >
                <Box sx={{ p: 2, width: '100%', bgcolor: theme.palette.background.paper }}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <IconButton onClick={() => setPdfPreviewOpen(false)}>
                            <Iconify icon="mdi:close" width={22} height={22} />
                        </IconButton>
                    </Box>
                    {pdfObjectUrl && (
                        <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                            <Box sx={{ width: '100%', height: 'calc(80vh - 48px)' }}>
                                <Viewer
                                    defaultScale={SpecialZoomLevel.PageWidth}
                                    scrollMode={ScrollMode.Vertical}
                                    viewMode={ViewMode.SinglePageWithCover}
                                    fileUrl={pdfObjectUrl}
                                    plugins={[toolbarPluginInstance]}
                                />
                            </Box>
                        </Worker>
                    )}
                </Box>
            </Dialog>
        </>

    );
};
