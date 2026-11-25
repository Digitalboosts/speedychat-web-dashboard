// third party libraries
import { useRef, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import hljs from 'highlight.js';
import { toast } from 'sonner';
import { CONFIG } from 'src/config-global';
import 'highlight.js/styles/github-dark.css';
import Typography from '@mui/material/Typography';
import { useSearchParams } from 'src/routes/hooks';
import { useDispatch, useSelector } from 'react-redux';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Stack,
  Button,
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  ListItemText,
  DialogActions,
  DialogContentText,
  CircularProgress,
  TextField,
  InputAdornment,
  Tooltip,
  Tabs,
  Tab,
  Badge,
  Card,
  CardContent,
  CardMedia,
  Link,
  Grid,
  Paper,
} from '@mui/material';

import * as pdfjsLib from 'pdfjs-dist/build/pdf';
import 'pdfjs-dist/build/pdf.worker.entry';

// Import components and actions related to the chat feature
import { DashboardContent } from 'src/layouts/dashboard';
import { useGetContacts, useGetConversation, useGetConversations } from 'src/actions/chat';
import {
  newChat,
  getUploadedFilesList,
  uploadFile,
  getAllChatHistory,
  getRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';

// Import reusable components from the project
import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';
import { Scrollbar } from 'src/components/scrollbar';

// Import chat-specific components and hooks
import { Layout } from '../layout';
import { ChatNav } from '../chat-nav';
import { ChatHeaderDetail } from '../chat-header-detail';
import { useCollapseNav } from '../hooks/use-collapse-nav';
import AuthModal from 'src/components/authModal/authModal';
import { CarouselProgressBar } from 'src/components/carousel';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { useFileSizeCheck } from 'src/hooks/useFileSizeCheck';
import { useMessagesScroll } from '../hooks/use-messages-scroll';
import { FileManagerShareDialog } from 'src/sections/file-manager/file-manager-share-dialog';

// Import actions related to the chat feature
import { makeHumanizedContent } from 'src/redux/aiToolsReducer/action';
import { getAllAiModels } from 'src/redux/aiAssistantReducer/action';
import { walletBalance, walletTransactionHistory } from 'src/redux/authReducer/action';
import ModelChangeDropdown from 'src/components/modelChangeDropdown/ModelChangeDropdown';

// Import utility functions
import { markdownToHtml, markdownToPlainText, markdownToStructuredData } from 'src/utils/chat-markdown-to-html';
import { detectLanguage, extractCodeData } from 'src/utils/codeHelpers';
import { extractCodeFromAnswer } from 'src/utils/extract-code-from-answer';

// ICONS
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import SideLabel from 'src/components/sideLabel/sideLabel';
import FullScreenIcon from 'src/assets/icons/fullscreen-icon';
import CreditDeductionDialog from 'src/components/CreditDeductionDialog';
import InsufficientCreditsDialog from 'src/components/InsufficientCreditsDialog';
import { SubscriptionModal } from 'src/components/subscriptionModal/subscriptionModal';
import { logger } from 'src/utils/logger';

// Constants
const API_KEY = import.meta.env.VITE_API_BASE_URL;
const wsUrl = import.meta.env.VITE_WEBSOCKET_API;

// TabPanel component for tabbed interface
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

// Tabbed Response Component
function TabbedResponse({ content, onCopy }) {
  const [activeTab, setActiveTab] = useState(0);
  
  // Parse the structured data
  const structuredData = markdownToStructuredData(content);
  const { content: htmlContent, images, links, hasAdditionalContent } = structuredData;
  
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  
  // If no additional content, render normally without tabs
  if (!hasAdditionalContent) {
    return (
      <Box sx={{ position: 'relative' }}>
        <Box
          dangerouslySetInnerHTML={{ __html: htmlContent }}
          sx={{
            '& img': {
              maxWidth: '100%',
              height: 'auto',
              borderRadius: 1,
            },
            '& table': {
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': {
                border: '1px solid #ddd',
                padding: 1,
                textAlign: 'left',
              },
            },
          }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <IconButton
            size="small"
            onClick={() => onCopy(content)}
            sx={{ 
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' }
            }}
          >
            <Iconify icon="solar:copy-bold" width={16} />
          </IconButton>
        </Box>
      </Box>
    );
  }
  
  return (
    <Box sx={{ width: '100%' }}>
      <Tabs 
        value={activeTab} 
        onChange={handleTabChange}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          minHeight: '48px',
          borderBottom: 1,
          borderColor: 'divider',
          mb: 2,
          '& .MuiTab-root': {
            minHeight: '48px',
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '14px',
            color: 'text.secondary',
            '&.Mui-selected': {
              color: 'primary.main',
            },
          },
          '& .MuiTabs-indicator': {
            height: 3,
            borderRadius: '3px 3px 0 0',
          }
        }}
      >
        <Tab 
          icon={<Iconify icon="solar:document-text-bold" width={20} />} 
          label="Answer" 
          iconPosition="start"
          sx={{ gap: 1 }}
        />
        {images && images.length > 0 && (
          <Tab 
            icon={<Iconify icon="solar:gallery-bold" width={20} />} 
            label={`Images`}
            iconPosition="start"
            sx={{ 
              gap: 1,
              '&::after': {
                content: `"${images.length}"`,
                display: 'inline-block',
                backgroundColor: 'primary.main',
                color: 'white',
                borderRadius: '10px',
                padding: '2px 8px',
                fontSize: '12px',
                fontWeight: 600,
                marginLeft: '8px',
                minWidth: '20px',
                textAlign: 'center'
              }
            }}
          />
        )}
        {links && links.length > 0 && (
          <Tab 
            icon={<Iconify icon="solar:link-bold" width={20} />} 
            label={`Links`}
            iconPosition="start"
            sx={{ 
              gap: 1,
              '&::after': {
                content: `"${links.length}"`,
                display: 'inline-block',
                backgroundColor: 'primary.main',
                color: 'white',
                borderRadius: '10px',
                padding: '2px 8px',
                fontSize: '12px',
                fontWeight: 600,
                marginLeft: '8px',
                minWidth: '20px',
                textAlign: 'center'
              }
            }}
          />
        )}
      </Tabs>
      
      <TabPanel value={activeTab} index={0}>
        <Box
          dangerouslySetInnerHTML={{ __html: htmlContent }}
          sx={{
            '& img': {
              maxWidth: '100%',
              height: 'auto',
              borderRadius: 1,
            },
            '& table': {
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': {
                border: '1px solid #ddd',
                padding: 1,
                textAlign: 'left',
              },
            },
          }}
        />
      </TabPanel>
      
      {images && images.length > 0 && (
        <TabPanel value={activeTab} index={1}>
          <Grid container spacing={3}>
            {images.map((image, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'grey.200',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                      transform: 'translateY(-8px)',
                    },
                  }}
                  onClick={() => window.open(image.url, '_blank')}
                >
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <Box
                      component="img"
                      src={image.url}
                      alt={image.alt}
                      sx={{
                        width: '100%',
                        height: 220,
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        },
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <Box
                      sx={{
                        display: 'none',
                        width: '100%',
                        height: 220,
                        backgroundColor: 'grey.100',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        gap: 1,
                      }}
                    >
                      <Iconify icon="solar:image-bold" width={32} color="grey.400" />
                      <Typography variant="caption" color="grey.500">
                        Image unavailable
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ p: 2.5 }}>
                    <Typography 
                      variant="subtitle2" 
                      sx={{ 
                        fontWeight: 600,
                        mb: 1,
                        fontSize: '14px',
                        color: 'text.primary',
                        display: '-webkit-box',
                        '-webkit-line-clamp': 2,
                        '-webkit-box-orient': 'vertical',
                        overflow: 'hidden',
                        lineHeight: 1.4,
                      }}
                    >
                      {image.alt}
                    </Typography>
                    <Typography 
                      variant="caption" 
                      color="text.secondary"
                      sx={{ 
                        fontStyle: 'italic',
                        opacity: 0.8,
                        fontSize: '12px',
                      }}
                    >
                      Source: {image.source}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </TabPanel>
      )}
      
      {links && links.length > 0 && (
        <TabPanel value={activeTab} index={images && images.length > 0 ? 2 : 1}>
          <Grid container spacing={2}>
            {links.map((link, index) => (
              <Grid item xs={12} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: '1px solid',
                    borderColor: 'grey.200',
                    background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
                      transform: 'translateY(-2px)',
                      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    },
                  }}
                  onClick={() => window.open(link.url, '_blank')}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Box
                      sx={{
                        backgroundColor: 'primary.main',
                        borderRadius: 2,
                        p: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minWidth: 40,
                        height: 40,
                      }}
                    >
                      <Iconify icon="solar:link-bold" width={20} color="white" />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          mb: 1,
                          fontSize: '16px',
                          color: 'text.primary',
                          lineHeight: 1.4,
                        }}
                      >
                        {link.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{ 
                          wordBreak: 'break-all',
                          opacity: 0.8,
                          fontSize: '13px',
                        }}
                      >
                        {link.url}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        backgroundColor: 'grey.100',
                        borderRadius: '50%',
                        p: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 32,
                        height: 32,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Iconify icon="solar:arrow-right-bold" width={16} color="text.secondary" />
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </TabPanel>
      )}
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'grey.200' }}>
        <IconButton
          size="medium"
          onClick={() => onCopy(content)}
          sx={{ 
            color: 'text.secondary',
            backgroundColor: 'grey.50',
            borderRadius: 2,
            '&:hover': { 
              color: 'primary.main',
              backgroundColor: 'primary.50'
            }
          }}
        >
          <Iconify icon="solar:copy-bold" width={18} />
        </IconButton>
      </Box>
    </Box>
  );
}

// export const DialogBox = ({ open, onClose, onClick, getDialogContentText, dialogHeading }) => {
//   return (
//     <Dialog open={open} onClose={onClose}>
//       <DialogTitle>{dialogHeading}</DialogTitle>
//       <DialogContent>
//         <DialogContentText>{getDialogContentText}</DialogContentText>
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose} color="primary">
//           Cancel
//         </Button>
//         <Button
//           onClick={() => {
//             onClick();
//             onClose();
//           }}
//           color="primary"
//         >
//           Confirm
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

export function ChatView() {
  // Fullscreen state
  const [isFullScreen, setIsFullScreen] = useState(false);
  const handleFullScreenToggle = () => {
    setIsFullScreen((prev) => !prev);
    // Optionally, use browser fullscreen API for true fullscreen
    // if (!document.fullscreenElement) {
    //   document.documentElement.requestFullscreen();
    // } else {
    //   document.exitFullscreen();
    // }
  };

  // Refs and hooks
  const currentMessageRef = useRef('');
  const latestMessagesRef = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { id, shareId, chatId } = useParams();
  const lastIdRef = useRef(null);
  const previousId = useRef(null);
  const [isSharedChat, setIsSharedChat] = useState(false);
  const [sharedChatData, setSharedChatData] = useState(null);
  // Utility hooks
  const roomNav = useCollapseNav();
  const conversationsNav = useCollapseNav();

  // Redux state selectors
  const { contacts } = useGetContacts();
  const searchParams = useSearchParams();
  const { conversationsLoading } = useGetConversations();
  const selectedConversationId = searchParams.get('id') || '';

  // Redux dispatch and state
  const { allChatUploadedFiles } = useSelector((store) => store.AiChatReducer);
  const { allChatHistory, remainingChatLimit } = useSelector((store) => store.AiChatReducer);
  const { user, allMessage, token, isAuth, freeToken, activeSubscription } = useSelector((store) => store.AuthReducer);
  const amount = useSelector((store) => store.AuthReducer.account);
  const reward_balance = useSelector((store) => store.AuthReducer.reward_balance);
  logger.log('remainingChatLimit:', remainingChatLimit);
  // Local state
  const [open, setOpen] = useState(false);
  const [recipients, setRecipients] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [newMessages, setNewMessages] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editQuestionText, setEditQuestionText] = useState('');
  console.log("messages:",messages);
  // Handler to open edit modal
  const handleEditQuestion = (question, index) => {
    setSelectedQuestion({ question, index });
    setEditQuestionText(question);
    setEditModalOpen(true);
  };

  // Handler to send edited question using sendMessage (normal chat flow)
  const handleSendEditedQuestion = () => {
    if (editQuestionText.trim() === '') return;
    sendMessage(editQuestionText);
    setEditModalOpen(false);
    setSelectedQuestion(null);
    setEditQuestionText('');
  };
  const { messagesEndRef } = useMessagesScroll(messages);
  const { conversation, conversationLoading } = useGetConversation(`${selectedConversationId}`);
  const [fileBarOpen, setFileBarOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [shareModal, setShareModal] = useState(false);
  const [newChatButton, setNewChatButton] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogContentText, setDialogContentText] = useState('');
  const [file, setFile] = useState(null);
  const [performFunction, setPerformFunction] = useState();
  const [loading, setLoading] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [chatFreeLimitModal, setChatFreeModal] = useState(false);
  const [loadingIndex, setLoadingIndex] = useState(null);
  const [selectedModelObject, setSlectedModelObject] = useState({});
  const [switchToPaid, setSwitchToPaid] = useState(false);
  const [speechStates, setSpeechStates] = useState({});
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isWebSearching, setIsWebSearching] = useState(false);
  const [webSearchTimer, setWebSearchTimer] = useState(null);
  // inside your map
  const { lang: langFromBlock, code } = extractCodeData(message?.answer);
  const lang = langFromBlock ?? detectLanguage(code);

  const price = allMessage
    .filter((tool) => tool.tool_name === 'Chat File Upload')
    .map((tool) => tool.price)[0];

  const chatPrice = allMessage
    .filter((tool) => tool.tool_name === 'Chat')
    .map((tool) => tool.price)[0];

  const humanizePrice = allMessage
    .filter((tool) => tool.tool_name === 'Humanize Content')
    .map((tool) => tool.price)[0];

  const DAILY_FREE_MESSAGES = allMessage
    .filter((tool) => tool.tool_name === 'DAILY_FREE_MESSAGES')
    .map((tool) => tool.price)[0];

  const PAID_MESSAGES_LIMIT = allMessage
    .filter((tool) => tool.tool_name === 'PAID_MESSAGES_LIMIT')
    .map((tool) => tool.price)[0];

  const isFreeChatOfferActive = allMessage.some(
    (tool) => tool.tool_name === 'DAILY_FREE_MESSAGES' && tool.status === 'active'
  );

  const [dailyMessagesLeft, setDailyMessagesLeft] = useState();
  const [paidMessagesLeft, setPaidMessagesLeft] = useState(0);

  useEffect(() => {
    dispatch(getAllAiModels(isAuth ? token?.access : freeToken));
    isAuth && dispatch(getRemainingChatLimit(token?.access));
  }, [isAuth]);

  useEffect(() => {
    isAuth && setPaidMessagesLeft(remainingChatLimit?.user_limit?.used_paid_limit);
  }, [remainingChatLimit]);

  useEffect(() => {
    const loadState = () => {
      try {
        const savedDailyMessagesLeft = localStorage.getItem('dailyMessagesLeft');
        const savedLastResetDate = localStorage.getItem('lastResetDate');
        const now = new Date();
        const today = now.toDateString();

        if (savedLastResetDate === today) {
          if (savedDailyMessagesLeft !== null) {
            setDailyMessagesLeft(parseInt(savedDailyMessagesLeft));
          } else {
            setDailyMessagesLeft(DAILY_FREE_MESSAGES);
            localStorage.setItem('dailyMessagesLeft', DAILY_FREE_MESSAGES);
          }
        } else {
          // If it's a new day, reset the limit and update the reset date
          setDailyMessagesLeft(DAILY_FREE_MESSAGES);
          localStorage.setItem('lastResetDate', today);
        }
      } catch (error) {
        // logger.error('Failed to load state', error);
      }
    };
    loadState();
  }, [DAILY_FREE_MESSAGES, PAID_MESSAGES_LIMIT, allMessage]);

  useEffect(() => {
    if (!remainingChatLimit || !remainingChatLimit.user_limit) return;

    const usedFree = remainingChatLimit.user_limit.used_free_limit ?? '0';
    const usedPaid = remainingChatLimit.user_limit.used_paid_limit ?? '0';

    localStorage.setItem(
      'dailyMessagesLeft',
      isAuth ? usedFree : localStorage.getItem('dailyMessagesLeft')
    );
    localStorage.setItem('paidMessagesLeft', usedPaid);
  }, [isAuth, remainingChatLimit]);

  useEffect(() => {
    const saveState = async () => {
      try {
        localStorage.setItem('dailyMessagesLeft', dailyMessagesLeft.toString());
        localStorage.setItem('paidMessagesLeft', paidMessagesLeft.toString());
      } catch (error) { }
    };

    saveState();
  }, [dailyMessagesLeft, paidMessagesLeft, allMessage]);

  // Function to set up IDs
  const idsetupfunction = (id_data) => {
    if (lastIdRef.current === null) {
      previousId.current = null;
      lastIdRef.current = id_data;
    } else {
      previousId.current = lastIdRef.current;
      lastIdRef.current = id_data;
    }
    // logger.log('ID Setup - Previous ID:', previousId.current, 'Current ID:', lastIdRef.current);
  };

  // Function to fetch shared chat history
  const fetchSharedChatHistory = async (chatDataIndex, chatIdParam) => {
    try {
      const url = `${API_KEY}get/chat/history_by_id?chat_id=${chatIdParam}&context_id=${chatDataIndex}`;
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${isAuth ? token?.access : freeToken}` },
      });
      logger.log('Shared Chat History Response:', response.data);
      if (response.data && response.data.msg && response.data.msg.length > 0) {
        const sharedData = response.data.msg[0];
        setSharedChatData(sharedData);

        // Extract chat responses from the shared data
        if (sharedData.chat_data && sharedData.chat_data.length > 0) {
          const chatData = sharedData.chat_data[0];
          if (chatData.chat_response) {
            setMessages(chatData.chat_response);
            setNewMessages(chatData.chat_response);
            latestMessagesRef.current = [];
          }
        }
      }
    } catch (error) {
      logger.error('Error fetching shared chat history:', error);
      // Handle error - maybe show a toast or redirect
    }
  };

  // Detect route change and call the POST API
  useEffect(() => {
    idsetupfunction(id);
    if (previousId.current !== id) {
      postApiCall();
      setMessages([]);
      setNewMessages([]);
      latestMessagesRef.current = [];
    }
  }, [id, location]);

  // Handle shared chat routes
  useEffect(() => {
    const isSharedRoute = location.pathname.includes('/share/');
    setIsSharedChat(isSharedRoute);

    if (isSharedRoute && shareId && chatId) {
      // Extract chat_data_index from shareId and use chatId
      const chatDataIndex = shareId;
      fetchSharedChatHistory(chatDataIndex, chatId);
    }
  }, [location.pathname, shareId, chatId]);

  useEffect(() => {
    if (messages.length > 0) {
      setNewChatButton(false);
    }
  }, [messages]);

  // Filter participants from conversation
  const participants = conversation
    ? conversation.participants.filter((participant) => participant.id !== `${user?.id}`)
    : [];

  const flattenedResponses = allChatHistory[0]?.chat_data.flatMap((item, originalIndex) =>
    item?.chat_response
      .map((response, subIndex) => ({
        ...response,
        chat_heading: response?.question,
        created_at: item.created_at.$date,
        originalIndex,
        subIndex,
      }))
      .filter((response) => response?.humanize_data && response?.humanize_data?.length > 0)
  );

  // Dispatch function
  const dispatch = useDispatch();

  // Get all the messages(all required state from backend)
  useEffect(() => {
    const fetchMessages = async () => {
      if (isAuth) {
        await dispatch(getAllChatHistory(token?.access));
      }
    };
    fetchMessages();
  }, [dispatch, isAuth]);

  // Effect to load chat history on mount or id change
  useEffect(() => {
    // Don't load regular chat history if we're in shared chat mode
    // if (isSharedChat) return;

    if (allChatHistory.length > 0) {
      const matchedItem = allChatHistory[0]?.chat_data?.find(
        (item, index) => index === parseInt(id, 10)
      );
      if (matchedItem) {
        // logger.log('chatitem', matchedItem.chat_response);
        setMessages(matchedItem.chat_response);
      } else {
        // logger.log('No matching item found');
      }
    }
  }, [allChatHistory, id, isSharedChat]);

  // WebSocket connection setup and message handling
  useEffect(() => {
    // Don't setup WebSocket connection if in shared chat mode
    // if (isSharedChat) return;

    const newSocket = new WebSocket(wsUrl);

    newSocket.onmessage = (event) => {
      const word = event.data;
      // logger.log('word:', word);
      setIsTyping(true);
      
      // Clear web search timer and state as soon as we start receiving data
      if (webSearchTimer) {
        clearTimeout(webSearchTimer);
        setWebSearchTimer(null);
      }
      // Always clear web search state when data starts arriving
      setIsWebSearching(false);

      if (word !== 'end_of_response') {
        currentMessageRef.current += word;
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          const lastMessageIndex = updatedMessages.length - 1;
          updatedMessages[lastMessageIndex] = {
            ...updatedMessages[lastMessageIndex],
            answer: currentMessageRef.current,
          };

          return updatedMessages;
        });
        setNewMessages((prevNewMessages) => {
          const updatedNewMessages = [...prevNewMessages];
          const lastMessageIndex = updatedNewMessages.length - 1;
          updatedNewMessages[lastMessageIndex].answer = currentMessageRef.current;
          return updatedNewMessages;
        });
      } else if (word === 'end_of_response') {
        setIsTyping(false);
        setIsWebSearching(false);
        if (webSearchTimer) {
          clearTimeout(webSearchTimer);
          setWebSearchTimer(null);
        }
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          const lastMessageIndex = updatedMessages.length - 1;
          updatedMessages[lastMessageIndex].answer = currentMessageRef.current;
          return updatedMessages;
        });
        setNewMessages((prevNewMessages) => {
          const updatedNewMessages = [...prevNewMessages];
          const lastMessageIndex = updatedNewMessages.length - 1;
          updatedNewMessages[lastMessageIndex].answer = currentMessageRef.current;
          return updatedNewMessages;
        });
      }
    };

    setSocket(newSocket);
    return () => {
      newSocket.close();
      // Clean up web search timer
      if (webSearchTimer) {
        clearTimeout(webSearchTimer);
        setWebSearchTimer(null);
      }
      setIsWebSearching(false);
      idsetupfunction(id);
      if (chatId && chatId === user?.user_id) {
        return;
      }
      postApiCall();
    };
  }, [wsUrl, isSharedChat]);

  // Update latestMessagesRef on newMessages change
  useEffect(() => {
    latestMessagesRef.current = newMessages;
    // logger.log('payloadee22:', newMessages);
  }, [newMessages]);

  useEffect(() => {
    if (isAuth) {
      // dispatch(getAllHumanizedContentHistory(token?.access));
    }
  }, [dispatch, isAuth]);

  const performChatDeduct = async () => {
    setChatFreeModal(false);
    const url = `${API_KEY}deductcredit/`;
    const payload = {
      amount: chatPrice,
      reason: 'deduct money for chat',
      transaction_type: 'Debited from',
    };

    const requestOptions = {
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token.access}` },
    };

    try {
      const response = await axios.post(url, payload, requestOptions);
      const data = response.data;
      // logger.log('chat limit reached payment:', response);
      if (response && dailyMessagesLeft <= 0) {
        setSwitchToPaid(true);
      }

      if (response.status === 200) {
        toast.success('Paid limit renewed successfully!');
        dispatch(getRemainingChatLimit(token?.access));
        setPaidMessagesLeft(remainingChatLimit.user_limit.used_paid_limit);
        localStorage.setItem('paidMessagesLeft', remainingChatLimit.user_limit.used_paid_limit);
      }
      dispatch(walletBalance(token));
      dispatch(walletTransactionHistory(token));
    } catch (error) {
      // logger.error('Error:', error);
    }
  };

  // Function to send message via WebSocket
  const sendMessage = (messageToRegenerate) => {
    // Debug logging
    console.log('sendMessage called with:', { 
      messageToRegenerate, 
      userInput, 
      selectedModelObject, 
      dailyMessagesLeft, 
      paidMessagesLeft 
    });

    // Check if model is selected
    if (!selectedModelObject || Object.keys(selectedModelObject).length === 0) {
      toast.warning('Please select a model first');
      return;
    }

    if (dailyMessagesLeft <= 0 && selectedModelObject.isFree && paidMessagesLeft != 0) {
      setSwitchToPaid(true);
      return;
    }
    // if (dailyMessagesLeft <= 0 && selectedModelObject.isFree && paidMessagesLeft == 0) {
    //   setSwitchToPaid(true);
    //   return;
    // }
    // Prevent new requests if a response is still being generated
    if (isTyping) {
      toast.warning('Please wait until the previous response is complete.');
      return;
    }

    // If the conversation has reached the 30-message limit, show modal to start a new one
    if (messages.length >= 30) {
      setChatModal(true);
      return;
    }

    // If the user has exhausted their paid message limit and the selected model is not free, show the renew paid limit modal
    if (paidMessagesLeft == 0 && selectedModelObject.isFree === false) {
      setChatFreeModal(true);
      // logger.log('ppQQRR:');
      return;
    }

    // If the user is not signed in and has reached the 10-message limit, show the authentication modal on the 11th request
    if (!isAuth && dailyMessagesLeft <= 20) {
      setAuthModalVisible(true);
      return;
    }

    currentMessageRef.current = '';

    // Proceed only if there are remaining free or paid chat limits available
    if (dailyMessagesLeft > 0 || paidMessagesLeft > 0) {
      // Store user request promopt or regenrate request prompt
      const user_input = userInput || messageToRegenerate;

      // Handle empty input chat request
      if (!user_input) {
        toast.warning('Please write something');
        return;
      }

      // If file chat is not active
      if (selectedFile?._id === undefined) {
        // If the selected model is free, deduct 1 from the remaining daily free chat limit
        if (selectedModelObject?.isFree) {
          setDailyMessagesLeft(Math.max(0, dailyMessagesLeft - 1));
          localStorage.setItem('dailyMessagesLeft', Math.max(0, dailyMessagesLeft - 1));
        } else {
          // If the selected model is paid, deduct 1 from the remaining paid chat limit
          setPaidMessagesLeft(Math.max(0, paidMessagesLeft - 1));
          localStorage.setItem('paidMessagesLeft', Math.max(0, paidMessagesLeft - 1));
        }
      }

      // Open WebSocket connection if it's ready
      if (socket && socket.readyState === WebSocket.OPEN) {
        const userInput = {
          message: user_input,
          docs_id: selectedFile?._id,
          model_name: selectedModelObject?.model_name,
          isfree: selectedModelObject?.isFree,
          user_id: isAuth ? user.user_id : '',
          shared_user_id: null,
        };
        if (id) {
          const chatHistoryIndex = allChatHistory[0]?.chat_data?.length - id - 1;
          userInput.chat_data_index = chatHistoryIndex;
          userInput.user_id = user?.user_id;
          logger.log('chatHistoryIndex', chatHistoryIndex);
        }
        if (shareId) {
          const chatHistoryIndex = shareId;
          userInput.context_id = chatHistoryIndex;
          userInput.user_id = user?.user_id;
          userInput.shared_user_id = chatId;
          logger.log('chatHistoryIndexshareId', chatHistoryIndex);
        }
        const newMessage = { question: user_input, answer: '' };
        // If the total number of messages is below 30, append the new message
        if (messages.length < 30) {
          // Store the prompts into an array
          setMessages((prevMessages) => [...prevMessages, newMessage]);
          setNewMessages((prevNewMessages) => [...prevNewMessages, newMessage]);
        }
        if (messages.length < 30) {
          // Start web search timer - if no response in 5 seconds, show web search indicator
          const timer = setTimeout(() => {
            setIsWebSearching(true);
          }, 5000);
          setWebSearchTimer(timer);
          
          socket.send(JSON.stringify(userInput));
        }

        setIsTyping(true); // Prevent further input while waiting for a response
        setUserInput(''); // Clear the input field after sending
      }
      // Proceed only if there are no free or paid chat limits available
    } else {
      // logger.log('Sourav1:', dailyMessagesLeft == 0);
      // logger.log('Sourav2:', paidMessagesLeft == 0);
      // logger.log('Sourav3:', selectedModelObject);
      // Proceed only if Free Chat Offer is active
      if (isFreeChatOfferActive) {
        // Handle scenario where daily free chat limit is exhausted but paid chat limit is still available

        if (dailyMessagesLeft == 0 && paidMessagesLeft == 0 && selectedModelObject.isFree) {
          // Show the "Buy Paid Chat Limit" modal if the user is authenticated, otherwise show the "Auth" modal
          isAuth ? setChatFreeModal(true) : setAuthModalVisible(true);
          return;
        } else {
          // If the selected model is free, deduct 1 from the remaining daily free chat limit
          if (selectedModelObject?.isFree) {
            setDailyMessagesLeft(Math.max(0, dailyMessagesLeft - 1));
          } else {
            // If the selected model is paid, deduct 1 from the remaining paid chat limit
            setPaidMessagesLeft(Math.max(0, paidMessagesLeft - 1));
          }
        }
      }
    }
  };

  // Handle message input change
  const handleChangeMessage = useCallback((event) => {
    const newMessage = event.target.value;
    setMessage(newMessage);
    if (newMessage === '#') {
      setOpen(true);
      setUserInput('');
    }
    setUserInput(event.target.value);
    // setUserInput("");
  }, []);

  useEffect(() => {
    if (open) {
      dispatch(getUploadedFilesList(token));
    }
  }, [open, dispatch]);
  const handleSelectedFileClick = (file) => {
    setSelectedFile(file);
    setOpen(false);
    setFileBarOpen(true);
    setMessage('');
  };

  // Hovered File Bar when File Chat Initiated
  const selectedFileBar = () => (
    <Box
      key={selectedFile._id}
      border="0.5px solid #ccc"
      borderRadius={1}
      mb={1}
      width="95%"
      margin="auto"
    >
      <Box
        sx={{
          py: 0.5,
          pr: 1,
          pl: 1.5,
          gap: 1.5,
          display: 'flex',
          borderRadius: 1,
          alignItems: 'center',
          border: (theme) => `solid 1px ${theme.palette.grey['500Channel']}`,
        }}
      >
        <FileThumbnail file={selectedFile.filename} sx={{ width: 25, height: 25 }} />
        <ListItemText
          primary={selectedFile.filename}
          secondaryTypographyProps={{ component: 'span', typography: 'caption' }}
        />
        <IconButton
          onClick={() => {
            const blobUrl = selectedFile?.blob_url;
            window.open(blobUrl, '_blank');
          }}
        >
          <Iconify icon="solar:eye-bold" />
        </IconButton>
        <IconButton
          onClick={() => {
            handleCopy(selectedFile?.result);
          }}
          title="Copy Extracted Text"
        >
          <Iconify icon="solar:copy-bold" />
        </IconButton>
        <IconButton
          onClick={() => {
            setFileBarOpen(false);
            setSelectedFile({});
          }}
          title="Close File Chat"
        >
          <Iconify icon="eva:close-fill" />
        </IconButton>
      </Box>
    </Box>
  );

  const handleClose = () => {
    setOpen(false);
    setFileBarOpen(false);
    setMessage('');
  };

  // Handle copying message to clipboard
  const handleCopy = (message) => {
    const plainText = markdownToPlainText(message);
    navigator.clipboard.writeText(plainText).then(
      () => {
        toast.success('Text copied to clipboard!');
      },
      (err) => {
        toast.success('Failed to copy text.');
      }
    );
  };

  // Handle regenerating a question
  const handleRegenerate = (question) => {
    if (question) {
      setSelectedQuestion(question); // Sets selectedQuestion to the provided question
      sendMessage(question); // Sends the provided question immediately
    } else if (messages.length > 0) {
      const lastMessageQuestion = messages[messages.length - 1].question;
      setSelectedQuestion(lastMessageQuestion); // Sets selectedQuestion to the last message's question
      sendMessage(lastMessageQuestion); // Sends the last message's question immediately
    }
  };

  const checkChatIndexes = (history_data, chatDataIndex, chatResponseIndex) => {
    if (chatDataIndex <= history_data?.chat_data.length - 1) {
      if (chatResponseIndex <= history_data?.chat_data[chatDataIndex]?.chat_response.length - 1) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  };

  const performHumanizeContent = async (message, index_id) => {
    // logger.log('hello');
    // logger.log('message:', message);
    // logger.log('index_id:', index_id);
    // logger.log('allChatHistory:', allChatHistory);
    setLoadingIndex(index_id); // Show loader on the clicked button

    const params = {
      tools_type: 'chatting',
      content: message,
      total_word: message.trim().split(/\s+/).length,
      chat_id: user.user_id,
      chat_response_id: index_id,
    };
    const chat_data_index = allChatHistory[0].chat_data.length - 1 - id;
    if (id !== undefined) {
      params.chat_data_id = chat_data_index;
    } else {
      params.chat_data_id = '';
    }

    // logger.log('params:', params);
    try {
      const response = await dispatch(makeHumanizedContent(params, token));
      // logger.log('Humanized content successfully created:', response);
      if (response.status) {
        await Promise.all([
          dispatch(walletBalance(token)),
          dispatch(walletTransactionHistory(token)),
        ]);
      }
      const chat_persent = checkChatIndexes(allChatHistory[0], id, index_id);
      if (chat_persent) {
        const humanize_data = {
          humanized_answer: response?.data.humanized_answer,
          humanized_status: response?.data.humanized_status,
        };
        const payload = {
          chat_data_index: chat_data_index,
          chat_response_index: index_id,
          key_name: 'humanize_data',
          humanize_data: humanize_data,
        };
        // logger.log('index_idbefore rr:', payload, index_id);
        // logger.log('index_idbefore rr:', chat_data_index, index_id);
        // const humanize_response = await dispatch(newChat(payload, token));
        dispatch(getAllChatHistory(token.access));
        // dispatch(getAllHumanizedContentHistory(token.access));
        // setMessages([]);
        // setNewMessages([]);
        // latestMessagesRef.current = [];
        // logger.log('index_idbefore:', humanize_response);
      } else {
        // logger.log('index_idbefore tt:', chat_persent);
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];

          const updatedMessage = {
            ...updatedMessages[index_id],
            humanize_data: [
              ...(updatedMessages[index_id]?.humanize_data || []),
              {
                humanized_answer: response.data.humanized_answer,
                humanized_status: response.data.humanized_status,
              },
            ],
          };

          updatedMessages[index_id] = updatedMessage; // Use index_id here
          return updatedMessages;
        });
        setNewMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];

          const updatedMessage = {
            ...updatedMessages[index_id],
            humanize_data: [
              ...(updatedMessages[index_id]?.humanize_data || []),
              {
                humanized_answer: response.data.humanized_answer,
                humanized_status: response.data.humanized_status,
              },
            ],
          };

          updatedMessages[index_id] = updatedMessage;
          return updatedMessages;
        });
        dispatch(getAllChatHistory(token.access));
      }
      // setHumanizeProcessing(true);
      // ToastAndroid.showWithGravityAndOffset(
      //   "Content Humanized Successfully",
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   25,
      //   50,
      // );
      setLoadingIndex(null);
    } catch (error) {
      setLoadingIndex(null);
      // logger.error('Error in handleHumanizeContent:', error);
    }
  };

  // Function to handle the POST API call
  const postApiCall = useCallback(async () => {
    // logger.log('helloss');
    if (latestMessagesRef.current && latestMessagesRef.current.length > 0) {
      let allHistoryId = allChatHistory[0]?.chat_data || [];
      let lengthOfHistory = 0;

      if (Array.isArray(allHistoryId) && allHistoryId.length > 0) {
        lengthOfHistory = allHistoryId.length - 1;
      }

      const payload = {
        chat_response: JSON.stringify(latestMessagesRef.current),
        chat_id: user.user_id,
      };
      // logger.log('payloadeee:', payload, latestMessagesRef.current);
      // logger.log('previousId:', previousId.current);

      if (previousId.current === undefined) {
        payload.chat_heading = latestMessagesRef.current[0]?.question || '';
      } else {
        payload.chat_data_index = lengthOfHistory - previousId.current;
      }

      // logger.log('payload:', payload);

      try {
        const response = await dispatch(newChat(payload, token));
        // logger.log('response:', response);
        if (response.status === 201) {
          // logger.log('responsewww:', response);
          latestMessagesRef.current = [];
          setMessages([]);
          dispatch(getAllChatHistory(token.access));
        }
        // logger.log('response:', response);
      } catch (error) {
        // logger.error('Error in API call:', error);
      }
    } else {
      // logger.log('nothing:', location);
    }
  }, [user, id, allChatHistory, dispatch, token]);

  // Navigate to base URL on button click
  const handleViewFilesClick = () => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    setOpen(true);
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];

    // Check if user is authenticated
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    if (file && file.type === 'application/pdf') {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const numPages = pdf.numPages;
        logger.log('Number of pages:', numPages);
        if (numPages > 50) {
          toast.warning(
            'PDF page count exceeds the maximum limit of 50 pages. Please upload a smaller PDF.'
          );
          return;
        }

        const totalCost = price * numPages;

        // Check subscription and reward balance
        if (!activeSubscription || !activeSubscription.is_active) {
          if (reward_balance < totalCost) {
            setIsSubscriptionModalOpen(true);
            return;
          }
        }

        // Check if user has sufficient credits
        if (amount < totalCost) {
          setLoading(false);
          setShowInsufficientModal(true);
          return;
        }

        // Show credit deduction dialog before upload
        setDialogContentText(
          `This PDF has ${numPages} ${numPages > 1 ? 'pages' : 'page'}. Uploading will deduct ${totalCost} credits. Do you want to proceed?`
        );
        setPerformFunction(() => async () => {
          setShowDialog(false);
          await uploadSelectedFile(file);
        });
        setPendingFile(file);
        setShowDialog(true);
        return;
      } catch (err) {
        if (err && err.message && err.message.toLowerCase().includes('password')) {
          toast.error('This PDF is password protected and cannot be processed.');
        } else {
          toast.error('This PDF is corrupt or unreadable.');
        }
        logger.error('Failed to read PDF:', err);
      }
    } else if (file) {
      // For image files, treat as 1 page for credit deduction
      const isImage = /image\/(jpeg|jpg|png|gif|webp|bmp|svg\+xml)/.test(file.type);
      const fileTypeText = isImage ? 'image' : 'file';
      const creditCost = price; // always 1x price for image or other non-pdf

      // Check subscription and reward balance
      if (!activeSubscription || !activeSubscription.is_active) {
        if (reward_balance < creditCost) {
          setIsSubscriptionModalOpen(true);
          return;
        }
      }

      // Check if user has sufficient credits
      if (amount < creditCost) {
        setLoading(false);
        setShowInsufficientModal(true);
        return;
      }

      setDialogContentText(
        `Uploading this ${fileTypeText} will deduct ${creditCost} credits. Do you want to proceed?`
      );
      setPerformFunction(() => async () => {
        setShowDialog(false);
        await uploadSelectedFile(file);
      });
      setPendingFile(file);
      setShowDialog(true);
      return;
    }
  };

  // Helper to actually upload after confirmation
  const uploadSelectedFile = async (selectedFile) => {
    setLoading(true);
    setFile(selectedFile);
    if (selectedFile) {
      const isValidSize = await useFileSizeCheck(selectedFile);
      if (!isValidSize) {
        setLoading(false);
        return;
      }
      try {
        const formData = new FormData();
        formData.append('files', selectedFile);
        <CarouselProgressBar />;
        const res = await dispatch(uploadFile(formData, token));
        if (res) {
          setLoading(false);
          setFile(null);
          toast.success('File uploaded successfully');
          dispatch(walletBalance(token));
          dispatch(walletTransactionHistory(token));
          setOpen(true);
        } else {
          toast.error('File upload failed');
          setLoading(false);
        }
      } catch (error) {
        toast.error(error?.response?.data?.msg);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  };

  const handleButtonClick = () => {
    document.getElementById('file-input').click();
  };

  const handleAttachClick = () => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // setPerformFunction(() => () => {
    //   setShowDialog(false);
    // });
    handleButtonClick();
    // setShowDialog(true); // Show the dialog
  };

  useEffect(() => {
    const fetchData = async () => {
      if (isAuth) {
        // const res = await dispatch(getAllHumanizedContentHistory(token?.access));
      }
    };

    fetchData();
  }, [isAuth]);

  useEffect(() => {
    setUserInput('');
  }, [location]);

  // Cleanup web search timer on unmount
  useEffect(() => {
    return () => {
      if (webSearchTimer) {
        clearTimeout(webSearchTimer);
      }
    };
  }, [webSearchTimer]);

  const handleChatModal = () => {
    setChatModal(false);
  };
  const handleFreeChatModal = () => {
    setChatFreeModal(false);
  };

  const handleNewChat = () => {
    if (messages.length > 0) {
      setChatModal(false);
      setUserInput('');
      // logger.log('callfunction', 'call from the new chat chT ', newMessages);
      idsetupfunction(id);
      postApiCall();
      setMessages([]);
      setNewMessages([]);
      latestMessagesRef.current = [];
      navigate('/');
    } else {
      return;
    }
  };
  const handleShareChat = async () => {
    if (messages.length === 0) {
      toast.error('No messages to share');
      return;
    }

    setShareDialogOpen(true);
    setShareLoading(true);

    try {
      idsetupfunction(id);
      postApiCall();
      setMessages([]);
      setNewMessages([]);
      latestMessagesRef.current = [];
      // Simulate API call to create share link
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate loading
      const response = await dispatch(getAllChatHistory(token.access));
      const chatHistory = response.data.msg;
      logger.log('Share response:', response);
      logger.log('chatHistory:', chatHistory[0].chat_data);
      const chatData = chatHistory[0].chat_data[0]?.context_id;
      const parmsChatData = chatHistory[0]?.chat_data[id]?.context_id;
      logger.log('chatData:', chatData);
      logger.log('parmsChatData:', parmsChatData);
      if (id === undefined) {
        const shareUrl = `${window.location.origin}/share/${chatData}/${user.user_id}`;
        setShareUrl(shareUrl);
        setShareLoading(false);
        logger.log('shareUrl:', shareUrl);
      } else {
        const shareUrl = `${window.location.origin}/share/${parmsChatData}/${user.user_id}`;
        setShareUrl(shareUrl);
        setShareLoading(false);
        logger.log('shareUrl1:', shareUrl);
      }
    } catch (error) {
      logger.error('Failed to create share link:', error);
      toast.error('Failed to create share link');
      setShareLoading(false);
      setShareDialogOpen(false);
    }
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied to clipboard');
  };

  const handleCloseShareDialog = () => {
    setShareDialogOpen(false);
    setShareUrl('');
    setShareLoading(false);
  };

  // close the dialoge box
  const handleDialogCancel = () => {
    setShowDialog(false);
  };

  const handleHumanizeContent = (message, index) => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    const wordCount = Math.ceil(message.trim().split(/\s+/).length);
    const totalCost = humanizePrice * Math.ceil(wordCount / 100);

    if (totalCost > amount) {
      setShowInsufficientModal(true);
      setShowDialog(false);
      return;
    }
    setDialogContentText(
      `Your message comprises ${wordCount} words. Deductions are calculated at ${humanizePrice} credits per 100 words. Confirm to proceed with deductions as necessary.`
    );
    setPerformFunction(() => () => {
      setShowDialog(false);
      performHumanizeContent(message, index);
    });
    setShowDialog(true);
  };

  // Like Chat-------------------------------------------------------------------------------------------------------
  const handleLike = async (chatId) => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    try {
      // logger.log('index:', chatId);
      // logger.log('messages:', messages);
      const chat_data_index = allChatHistory[0].chat_data.length - 1 - id;
      const chat_persent = checkChatIndexes(allChatHistory[0], id, chatId);
      if (chat_persent) {
        const payload = {
          chat_data_index: chat_data_index,
          chat_response_index: chatId,
          key_name: 'like_dislike',
        };
        const response = await dispatch(newChat(payload, token));
        // logger.log('response:', response);
        dispatch(getAllChatHistory(token.access));
      } else {
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          if (updatedMessages[chatId]) {
            updatedMessages[chatId] = { ...updatedMessages[chatId], like_dislike: true };
          }
          return updatedMessages;
        });

        setNewMessages((prevNewMessages) => {
          const updatedNewMessages = [...prevNewMessages];
          if (updatedNewMessages[chatId]) {
            updatedNewMessages[chatId] = { ...updatedNewMessages[chatId], like_dislike: true };
          }
          return updatedNewMessages;
        });

        setNewMessages(updatedNewMessages);
        setMessages(updatedMessages);
        // logger.log('callfunctiondd:', updatedMessages);
        // logger.log('callfunctiondd:', newMessages);
      }
    } catch (error) {
      // logger.error('Error in handleLike:', error);
    }
  };

  const handleTextToSpeech = (text, index) => {
    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    // Get the list of available voices
    const voices = window.speechSynthesis.getVoices();

    // Find a female voice based on name or other characteristics
    const femaleVoice = voices.find(
      // (voice) => voice.name.toLowerCase().includes('heera') // Example: Microsoft Zira is female
      (voice) => voice.name.toLowerCase().includes('zira') // Example: Microsoft Zira is female
    );

    // Create a SpeechSynthesisUtterance instance
    const speech = new SpeechSynthesisUtterance(text);

    // Set the selected female voice, if found
    if (femaleVoice) {
      speech.voice = femaleVoice;
    }

    // Update state to playing for the specific index
    setSpeechStates((prev) => ({ ...prev, [index]: 'playing' }));

    // Trigger text-to-speech
    speech.onend = () => {
      setSpeechStates((prev) => ({ ...prev, [index]: 'stopped' })); // Reset to stopped
    };
    window.speechSynthesis.speak(speech);
  };

  const handleStopSpeech = (index) => {
    window.speechSynthesis.cancel();
    setSpeechStates((prev) => ({ ...prev, [index]: 'stopped' })); // Update state to stopped
  };

  const handleResumeSpeech = (index) => {
    window.speechSynthesis.resume();
    setSpeechStates((prev) => ({ ...prev, [index]: 'playing' })); // Update state to playing
  };

  const renderIcon = (index) => {
    const state = speechStates[index] || 'stopped'; // Default to stopped
    if (state === 'stopped') {
      return <Iconify icon="mdi:volume" width={16} />;
    }
    if (state === 'playing') {
      return <Iconify icon="mdi:stop" width={16} />;
    }
    if (state === 'paused') {
      return <Iconify icon="mdi:volume" width={16} />;
    }
  };

  const handleClick = (message, index) => {
    const state = speechStates[index] || 'stopped';
    if (state === 'stopped') {
      const plainText = markdownToPlainText(message?.answer);
      handleTextToSpeech(plainText, index);
    } else if (state === 'playing') {
      handleStopSpeech(index);
    } else if (state === 'paused') {
      handleResumeSpeech(index);
    }
  };

  // Function to detect language dynamically
  const detectLanguages = (code) => {
    if (!code) return 'text';
    const result = hljs.highlightAuto(code);
    return result.language || 'text';
  };

  return (
    <DashboardContent
      maxWidth={false}
      sx={{
        display: 'flex',
        flex: '1 1 auto',
        flexDirection: 'column',
        paddingBottom: '30px',
        position: 'relative',
        ...(isFullScreen && {
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1300,
          background: (theme) => theme.palette.background.default || '#181F2A',
        }),
      }}
    >
      {/* Fullscreen icon will be placed next to Share button below */}
      {/* Header section with title and new chat button */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        mb={3}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" gap={2}>
          {/* <Typography variant="h4">Chat</Typography> */}
          {/* {!isSharedChat && (
            <> */}
          <ModelChangeDropdown
            setSlectedModelObject={setSlectedModelObject}
            data={{
              toolName: 'Chat',
              freeLimitLeft: dailyMessagesLeft,
              dailyFreeLimit: DAILY_FREE_MESSAGES,
              paidLimitLeft: paidMessagesLeft,
              paidMessagesLimit: PAID_MESSAGES_LIMIT,
              switchToPaid: switchToPaid,
              setSwitchToPaid: setSwitchToPaid,
            }}
          />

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
                {!selectedModelObject?.isFree ? 'Paid usage limit' : 'Daily free limit '}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: !selectedModelObject?.isFree ? '#f87171' : '#42ccb4',
                  fontWeight: 600,
                }}
              >
                {!selectedModelObject?.isFree
                  ? `${paidMessagesLeft} / ${PAID_MESSAGES_LIMIT}`
                  : `${dailyMessagesLeft} / ${DAILY_FREE_MESSAGES}`}
              </Typography>
            </Box>
            <Box
              sx={{ height: 8, backgroundColor: '#2d2d2d', borderRadius: 4, overflow: 'hidden' }}
            >
              <Box
                sx={{
                  width: !selectedModelObject?.isFree
                    ? `${(paidMessagesLeft / PAID_MESSAGES_LIMIT) * 100}%`
                    : `${(dailyMessagesLeft / DAILY_FREE_MESSAGES) * 100}%`,
                  backgroundColor: !selectedModelObject?.isFree ? '#f87171' : '#42ccb4',
                  height: '100%',
                  transition: 'width 0.3s ease-in-out',
                }}
              />
            </Box>
          </Box>
          {/* </>
          )} */}
          {/* {isSharedChat && sharedChatData && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Shared Chat
              </Typography>
              {sharedChatData.chat_data?.[0]?.chat_heading && (
                <Typography variant="body2" color="text.secondary">
                  {sharedChatData.chat_data[0].chat_heading}
                </Typography>
              )}
            </Box>
          )} */}
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          flexWrap="wrap"
          marginTop={{ xs: 2, sm: 0 }}
          gap={1}
        >
          {/* {!isSharedChat && (
            <> */}
          {/* 3 */}
          <Box display="flex" gap={1} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <IconButton
              onClick={handleFullScreenToggle}
              color={isFullScreen ? 'primary' : 'default'}
              sx={(theme) => ({
                width: 40,
                height: 40,
                borderRadius: '50%',
                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                background:
                  theme.palette.mode === 'dark' ? 'rgba(36,41,51,0.95)' : 'rgba(255,255,255,0.95)',
                color:
                  theme.palette.mode === 'dark'
                    ? theme.palette.grey[100]
                    : theme.palette.text.primary,
                mr: 1,
                '&:hover': {
                  background:
                    theme.palette.mode === 'dark'
                      ? 'rgba(99,118,255,0.12)'
                      : 'rgba(99,118,255,0.08)',
                },
              })}
              title={isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
            >
              <FullScreenIcon style={{ fontSize: 28 }} />
            </IconButton>
            <Button
              variant="outlined"
              startIcon={<Iconify icon="eva:share-fill" />}
              onClick={handleShareChat}
              sx={{
                borderColor: '#6376ff',
                color: '#6376ff',
                width: { xs: '30%', sm: 'auto' },
                '&:hover': { backgroundColor: '#6376ff10', borderColor: '#6376ff' },
              }}
              disabled={isTyping || messages.length === 0 || isSharedChat}
            >
              Share
            </Button>
            <Button
              variant="contained"
              startIcon={<Iconify icon="eva:plus-fill" />}
              onClick={handleNewChat}
              sx={{ backgroundColor: '#6376ff', width: { xs: '65%', sm: 'auto' } }}
              disabled={isTyping}
            >
              New Chat
            </Button>
          </Box>

          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:file-fill" />}
            onClick={handleViewFilesClick}
            sx={{ width: { xs: '100%', sm: 'auto' }, marginTop: { xs: 1, sm: 0 } }}
          >
            Uploaded Files
          </Button>
          {/* </>
          )} */}
          {/* {isSharedChat && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                padding: '8px',
                backgroundColor: 'primary.lighter',
                borderRadius: '8px',
              }}
            >
              <Typography variant="h6" color="primary.main" sx={{ fontWeight: 600 }}>
                Shared Conversation
              </Typography>
            </Box>
          )} */}
        </Box>
      </Stack>

      <SideLabel price={chatPrice} unit="30 chat limit" />
      {/* Layout container for the chat interface */}
      <Layout
        sx={{
          minHeight: 0,
          flex: '1 1 0',
          borderRadius: 2,
          position: 'relative',
          bgcolor: 'background.paper',
          boxShadow: (theme) => theme.customShadows.card,
          overflowX: 'auto',
          ...(isFullScreen && { height: 'calc(100vh - 32px)', borderRadius: 0, boxShadow: 'none' }),
        }}
        slots={{
          header: selectedConversationId ? (
            // Chat header with details if a conversation is selected
            <ChatHeaderDetail
              collapseNav={roomNav}
              participants={participants}
              loading={conversationLoading}
            />
          ) : null,
          nav: (
            // Navigation section with contacts and conversations
            <ChatNav
              contacts={contacts}
              // conversations={conversations}
              loading={conversationsLoading}
              selectedConversationId={selectedConversationId}
              collapseNav={conversationsNav}
              flattenedResponses={flattenedResponses}
              handleShare={handleShareChat}
            />
          ),
          main: (
            // Main content section for chat messages
            <>
              {messages.length > 0 ? (
                <Scrollbar ref={messagesEndRef} sx={{ px: 3, pt: 5, pb: 3, flex: '1 1 auto' }}>
                  {messages.map((message, index) => {
                    const isCode = /```(\w*)\n([\s\S]*)$/.test(message?.answer || '');
                    logger.log('isCodeisCode:', isCode);
                    return (
                      <Stack key={message?.id || index} sx={{ mb: 5 }}>
                        {/* User message */}
                        <Stack
                          direction="row"
                          justifyContent="flex-end"
                          sx={{ position: 'relative', '&:hover .question-actions': { opacity: 1 } }}
                        >
                          <Stack sx={{ alignItems: 'flex-end', maxWidth: 700 }}>
                            <Box
                              sx={{
                                p: 1.5,
                                minWidth: 48,
                                width: '100%',
                                marginTop: 1,
                                maxWidth: 700,
                                borderRadius: 3,
                                borderTopRightRadius: 0,
                                typography: 'body2',
                                bgcolor: '#42cbb4',
                                color: '#fff',
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                                marginBottom: 0,
                              }}
                            >
                              {message?.question}
                            </Box>
                            {/* Action icons below question bubble, right-aligned */}
                            <Stack
                              direction="row"
                              spacing={1}
                              sx={{ mt: 0.5, mb: 1, justifyContent: 'flex-end', width: '100%' }}
                            >
                              <Tooltip title="Copy question">
                                <IconButton
                                  size="small"
                                  onClick={() => handleCopy(message?.question)}
                                  sx={{ borderRadius: 1 }}
                                >
                                  <Iconify icon="eva:copy-outline" width={16} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit question">
                                <IconButton
                                  size="small"
                                  onClick={() => handleEditQuestion(message?.question, index)}
                                  sx={{ borderRadius: 1 }}
                                >
                                  <Iconify icon="eva:edit-outline" width={16} />
                                </IconButton>
                              </Tooltip>
                              {/* Edit Modal for screenshot/chatGPT style editing */}
                              <Dialog
                                open={editModalOpen}
                                onClose={() => setEditModalOpen(false)}
                                maxWidth="sm"
                                fullWidth
                              >
                                <DialogTitle>Edit Question</DialogTitle>
                                <DialogContent>
                                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Typography variant="body2" color="text.secondary">
                                      You’re editing this message. Press <strong>Send</strong> to
                                      save changes.
                                    </Typography>
                                    <TextField
                                      multiline
                                      minRows={2}
                                      value={editQuestionText}
                                      onChange={(e) => setEditQuestionText(e.target.value)}
                                      fullWidth
                                      variant="outlined"
                                      label="Edit your question"
                                    />
                                  </Box>
                                </DialogContent>
                                <DialogActions>
                                  <Button onClick={() => setEditModalOpen(false)} color="primary">
                                    Cancel
                                  </Button>
                                  <Button
                                    onClick={handleSendEditedQuestion}
                                    color="primary"
                                    variant="contained"
                                  >
                                    Send
                                  </Button>
                                </DialogActions>
                              </Dialog>
                            </Stack>
                          </Stack>
                          {/* </Stack> */}
                          {/* </Stack>s */}
                        </Stack>

                        {/* Answer message */}
                        <Stack
                          direction="row"
                          justifyContent="flex-start"
                          sx={{ position: 'relative', mt: 2 }}
                        >
                          <Stack
                            sx={{
                              p: 1.5,
                              maxWidth: 700,
                              borderRadius: 3,
                              borderTopLeftRadius: 0,
                              typography: 'body2',
                              bgcolor: isCode ? 'none' : 'background.neutral',
                              overflowX: 'hidden',
                            }}
                          >
                            <>
                              {/* Message content */}
                              {extractCodeFromAnswer(message.answer).map((part, partIndex) =>
                                part.type === 'code' ? (
                                  <Box
                                    key={partIndex}
                                    // sx={{ position: 'relative', overflowX: 'auto', mb: 2 }}
                                    sx={{
                                      position: 'relative',
                                      overflowX: 'auto',
                                      '&::-webkit-scrollbar': { height: '6px' },
                                      '&::-webkit-scrollbar-track': { backgroundColor: '#1e1e1e' },
                                      '&::-webkit-scrollbar-thumb': {
                                        backgroundColor: '#555',
                                        borderRadius: '3px',
                                      },
                                      '&::-webkit-scrollbar-thumb:hover': {
                                        backgroundColor: '#777',
                                      },
                                      scrollbarWidth: 'thin', // Firefox
                                      scrollbarColor: '#555 #1e1e1e', // Firefox
                                    }}
                                  >
                                    <SyntaxHighlighter
                                      language={detectLanguages(part.content)}
                                      style={vscDarkPlus}
                                      customStyle={{
                                        borderRadius: 10,
                                        padding: '16px',
                                        background: '#1e1e1e',
                                        fontSize: '0.875rem',
                                        overflowX: 'auto',
                                      }}
                                    >
                                      {part.content}
                                    </SyntaxHighlighter>
                                    <IconButton
                                      size="small"
                                      onClick={() => handleCopy(part.content)}
                                      sx={{
                                        position: 'absolute',
                                        top: 8,
                                        right: 8,
                                        backgroundColor: '#2f2f2f',
                                        color: '#fff',
                                        padding: '8px',
                                        borderRadius: '50%',
                                        '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.8)' },
                                      }}
                                    >
                                      <Iconify icon="eva:copy-outline" width={16} />
                                    </IconButton>
                                  </Box>
                                ) : (
                                  <TabbedResponse
                                    key={partIndex}
                                    content={part.content}
                                    onCopy={handleCopy}
                                  />
                                )
                              )}

                              {/* Humanized content */}
                              {message?.humanize_data && (
                                <Box
                                  sx={{
                                    mt: 4,
                                    p: 3,
                                    borderRadius: 2,
                                    boxShadow: 2,
                                    backgroundColor: 'background.paper',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    position: 'relative',
                                  }}
                                >
                                  {/* Title and Copy Icon Row */}
                                  <Box
                                    sx={{
                                      display: 'flex',
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                      mb: 2,
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        fontWeight: 'bold',
                                        fontSize: '1.25rem',
                                        color: 'text.primary',
                                      }}
                                    >
                                      Humanized Content
                                    </Box>

                                    <Tooltip title="Copy to clipboard">
                                      <IconButton
                                        size="small"
                                        onClick={() => {
                                          navigator.clipboard.writeText(
                                            markdownToPlainText(message.humanize_data[message.humanize_data.length - 1].humanized_answer)
                                          );
                                        }}
                                      >
                                        <ContentCopyIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  </Box>

                                  {/* Content */}
                                  <Box
                                    sx={{
                                      color: 'text.secondary',
                                      fontSize: '1rem',
                                      lineHeight: 1.7,
                                    }}
                                  >
                                    <TabbedResponse
                                      key={`${message.id || index}-humanize`}
                                      content={message.humanize_data[message.humanize_data.length - 1].humanized_answer}
                                      onCopy={handleCopy}
                                    />
                                  </Box>
                                </Box>
                              )}

                              {/* Web Search Indicator */}
                              {isWebSearching && index === messages.length - 1 && (
                                <Box
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    mt: 2,
                                    p: 2,
                                    borderRadius: 2,
                                    bgcolor: 'rgba(99, 118, 255, 0.1)',
                                    border: '1px solid rgba(99, 118, 255, 0.2)',
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 20,
                                      height: 20,
                                      borderRadius: '50%',
                                      border: '2px solid #6376ff',
                                      borderTop: '2px solid transparent',
                                      animation: 'spin 1s linear infinite',
                                      '@keyframes spin': {
                                        '0%': { transform: 'rotate(0deg)' },
                                        '100%': { transform: 'rotate(360deg)' },
                                      },
                                    }}
                                  />
                                  <Box>
                                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#6376ff' }}>
                                      Searching the web...
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      Finding the most up-to-date information for you
                                    </Typography>
                                  </Box>
                                </Box>
                              )}

                              {/* Typing Indicator */}
                              {isTyping && !isWebSearching && index === messages.length - 1 && message.answer === '' && (
                                <Box
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    mt: 1,
                                    p: 1.5,
                                  }}
                                >
                                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                                    {[0, 1, 2].map((dot) => (
                                      <Box
                                        key={dot}
                                        sx={{
                                          width: 8,
                                          height: 8,
                                          borderRadius: '50%',
                                          bgcolor: 'text.secondary',
                                          animation: `bounce 1.4s ease-in-out infinite both`,
                                          animationDelay: `${dot * 0.16}s`,
                                          '@keyframes bounce': {
                                            '0%, 80%, 100%': {
                                              transform: 'scale(0)',
                                            },
                                            '40%': {
                                              transform: 'scale(1)',
                                            },
                                          },
                                        }}
                                      />
                                    ))}
                                  </Box>
                                  <Typography variant="caption" color="text.secondary">
                                    AI is thinking...
                                  </Typography>
                                </Box>
                              )}

                              {/* Action buttons */}
                              <Stack
                                direction="row"
                                className="message-actions"
                                sx={{
                                  pt: 0.5,
                                  position: 'absolute',
                                  top: '100%',
                                  transition: (theme) =>
                                    theme.transitions.create(['opacity'], {
                                      duration: theme.transitions.duration.shorter,
                                    }),
                                }}
                              >
                                <Box
                                  sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    mr: 1,
                                  }}
                                >
                                  <Box
                                    sx={{
                                      mt: 1.5,
                                      mb: 1,
                                      fontSize: '0.8rem',
                                      background: '#43ccb4',
                                      padding: '4px',
                                      borderRadius: '50%',
                                    }}
                                  ></Box>
                                </Box>
                                <Box sx={{ mt: 1.5, mb: 1, mr: 2, fontSize: '0.8rem' }}>
                                  {index + 1} of 30
                                </Box>
                                {!isSharedChat && (
                                  <>
                                    <Tooltip title="Like">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleLike(index)}
                                        sx={{ borderRadius: 1 }}
                                      >
                                        {message?.like_dislike === true ? (
                                          <Iconify
                                            icon="iconamoon:like-fill"
                                            width={16}
                                            color="#004cff"
                                          />
                                        ) : (
                                          <Iconify icon="mdi:like-outline" width={16} />
                                        )}
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Regenerate">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleRegenerate(message.question)}
                                        sx={{ borderRadius: 1 }}
                                      >
                                        <Iconify icon="eva:refresh-outline" width={16} />
                                      </IconButton>
                                    </Tooltip>
                                    {/* {!isCode && ( */}
                                    <Tooltip title="Copy">
                                      <IconButton
                                        size="small"
                                        onClick={() => handleCopy(message.answer)}
                                        position="fixed"
                                        sx={{ borderRadius: 1 }}
                                      >
                                        <Iconify icon="eva:copy-outline" width={16} />
                                      </IconButton>
                                    </Tooltip>
                                    {/* )} */}
                                    <Tooltip title="Share">
                                      <IconButton
                                        size="small"
                                        onClick={() => setShareModal(true)}
                                        sx={{ borderRadius: 1 }}
                                      >
                                        <Iconify icon="eva:share-outline" width={16} />
                                      </IconButton>
                                    </Tooltip>
                                  </>
                                )}
                                {isSharedChat && (
                                  <Tooltip title="Copy">
                                    <IconButton
                                      size="small"
                                      onClick={() => handleCopy(message.answer)}
                                      position="fixed"
                                      sx={{ borderRadius: 1 }}
                                    >
                                      <Iconify icon="eva:copy-outline" width={16} />
                                    </IconButton>
                                  </Tooltip>
                                )}
                                <FileManagerShareDialog
                                  message={message?.answer}
                                  link={message?.answer}
                                  open={shareModal}
                                  shared={false}
                                  isChatShare
                                  onCopyLink={handleCopy}
                                  onClose={() => setShareModal(false)}
                                />
                                <Tooltip title="Read aloud">
                                  <IconButton
                                    key={index}
                                    size="small"
                                    onClick={() => handleClick(message, index)}
                                    sx={{ borderRadius: 1 }}
                                  >
                                    {renderIcon(index)}
                                  </IconButton>
                                </Tooltip>
                                {!isSharedChat && (
                                  <Tooltip title="Humanize">
                                    <IconButton
                                      size="small"
                                      disabled={loadingIndex === index}
                                      onClick={async () => {
                                        if (isAuth) {
                                          await handleHumanizeContent(message?.answer, index);
                                        } else {
                                          setAuthModalVisible(true);
                                        }
                                      }}
                                      sx={{ color: '#43ccb4', borderRadius: 1 }}
                                    >
                                      {loadingIndex === index ? (
                                        <CircularProgress size={16} sx={{ color: '#43ccb4' }} />
                                      ) : (
                                        <Iconify icon="material-symbols:auto-awesome" width={16} />
                                      )}
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </Stack>
                            </>
                          </Stack>
                        </Stack>
                      </Stack>
                    );
                  })}
                </Scrollbar>
              ) : (
                <>
                  <EmptyContent
                    imgUrl={`${CONFIG.site.basePath}/assets/icons/empty/chat_bot.svg`}
                    title="SpeedyChat"
                    description="How Can I Help You Today ?"
                  />
                  <Box
                    sx={{
                      padding: '10px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <Box style={{ display: 'flex', gap: '10px' }}>
                      <Box
                        onClick={() => {
                          const predefinedPrompt =
                            'Write Python script to automate sending daily email reports';
                          setUserInput(predefinedPrompt);
                          sendMessage(predefinedPrompt); // Pass the predefined prompt directly
                        }}
                        style={{
                          cursor: 'pointer',
                          borderRadius: '10px',
                          padding: '11px 15px',
                          width: '100%',
                          backgroundColor: '#42ccb414',
                        }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                          Write Python script
                        </Typography>
                        <Typography sx={{ color: 'grey', fontSize: '12px' }}>
                          to automate sending daily email reports
                        </Typography>
                      </Box>

                      <Box
                        onClick={() => {
                          const predefinedPrompt =
                            'Make up a Story about sharky, a tooth-brushing shark superhero';
                          setUserInput(predefinedPrompt);
                          sendMessage(predefinedPrompt); // Pass the predefined prompt directly
                        }}
                        style={{
                          cursor: 'pointer',
                          borderRadius: '10px',
                          padding: '11px 15px',
                          width: '100%',
                          backgroundColor: '#42ccb414',
                        }}
                      >
                        <Typography variant="body1" sx={{ fontSize: '14px', fontWeight: '600' }}>
                          Make up a Story
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'grey', fontSize: '12px' }}>
                          about sharky, a tooth-brushing shark superhero
                        </Typography>
                      </Box>
                    </Box>

                    <Box style={{ display: 'flex', gap: '10px' }}>
                      <Box
                        onClick={() => {
                          const predefinedPrompt =
                            'Brainstorm content ideas for my new podcast on urban design';
                          setUserInput(predefinedPrompt);
                          sendMessage(predefinedPrompt); // Pass the predefined prompt directly
                        }}
                        style={{
                          cursor: 'pointer',
                          borderRadius: '10px',
                          padding: '11px 15px',
                          width: '100%',
                          backgroundColor: '#42ccb414',
                        }}
                      >
                        <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                          Brainstorm content ideas
                        </Typography>
                        <Typography sx={{ color: 'grey', fontSize: '12px' }}>
                          for my new podcast on urban design
                        </Typography>
                      </Box>
                      <Box
                        onClick={() => {
                          const predefinedPrompt =
                            'Recommend activities for a team-building day with remote employees';
                          setUserInput(predefinedPrompt);
                          sendMessage(predefinedPrompt); // Pass the predefined prompt directly
                        }}
                        style={{
                          cursor: 'pointer',
                          borderRadius: '10px',
                          padding: '11px 15px',
                          width: '100%',
                          backgroundColor: '#42ccb414',
                        }}
                      >
                        <Typography variant="body1" sx={{ fontSize: '14px', fontWeight: '600' }}>
                          Recommend activities
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'grey', fontSize: '12px' }}>
                          for a team-building day with remote employees
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </>
              )}
              <Dialog fullWidth maxWidth="sm" open={open} onClose={handleClose}>
                <DialogTitle sx={{ p: (themes) => themes.spacing(3, 3, 2, 3) }}>
                  Uploaded Files
                </DialogTitle>
                <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                  {allChatUploadedFiles.length === 0 ? (
                    <Box sx={{ py: 2, textAlign: 'center', color: 'text.secondary' }}>
                      No Files Available
                    </Box>
                  ) : (
                    allChatUploadedFiles.map((file) => (
                      <Box
                        key={file._id}
                        border="0.5px solid #ccc"
                        borderRadius={1}
                        mb={1}
                        onClick={() => handleSelectedFileClick(file)}
                      >
                        <Box
                          sx={{
                            py: 1,
                            pr: 1,
                            pl: 1.5,
                            gap: 1.5,
                            display: 'flex',
                            borderRadius: 1,
                            alignItems: 'center',
                            cursor: 'pointer',
                            border: (theme) => `solid 1px ${theme.palette.grey['500Channel']}`,
                          }}
                        >
                          <FileThumbnail file={file.filename} />
                          <ListItemText
                            primary={
                              file.filename.length > 30
                                ? `${file.filename.slice(0, 30)}...`
                                : file.filename
                            }
                            // secondary={fData(file.size)}
                            secondaryTypographyProps={{ component: 'span', typography: 'caption' }}
                          />

                          <IconButton
                            onClick={() => {
                              const blobUrl = file?.blob_url;
                              window.open(blobUrl, '_blank');
                            }}
                          >
                            <Iconify icon="solar:eye-bold" />
                          </IconButton>
                          <IconButton onClick={() => handleSelectedFileClick(file)}>
                            <Iconify icon="iconamoon:send-fill" />
                          </IconButton>
                        </Box>
                      </Box>
                    ))
                  )}

                  {loading && (
                    <Box display={'flex'} justifyContent={'center'} minHeight={40}>
                      <Box
                        sx={{
                          width: 27,
                          height: 27,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          animation: loading ? 'spin 1s linear infinite' : 'none',
                          '@keyframes spin': {
                            '0%': { transform: 'rotate(0deg)' },
                            '100%': { transform: 'rotate(360deg)' },
                          },
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="27"
                          height="27"
                          viewBox="0 0 27 27"
                        >
                          <path d="M18.696,10.5c-0.275-0.479-0.113-1.09,0.365-1.367l4.759-2.751c0.482-0.273,1.095-0.11,1.37,0.368 c0.276,0.479,0.115,1.092-0.364,1.364l-4.764,2.751C19.583,11.141,18.973,10.977,18.696,10.5z" />
                          <path d="M16.133,6.938l2.75-4.765c0.276-0.478,0.889-0.643,1.367-0.366c0.479,0.276,0.641,0.886,0.365,1.366l-2.748,4.762 C17.591,8.415,16.979,8.58,16.5,8.303C16.021,8.027,15.856,7.414,16.133,6.938z" />
                          <path d="M13.499,7.5c-0.552,0-1-0.448-1-1.001V1c0-0.554,0.448-1,1-1c0.554,0,1.003,0.447,1.003,1v5.499 C14.5,7.053,14.053,7.5,13.499,7.5z" />
                          <path d="M8.303,10.5c-0.277,0.477-0.888,0.641-1.365,0.365L2.175,8.114C1.697,7.842,1.532,7.229,1.808,6.75 c0.277-0.479,0.89-0.642,1.367-0.368l4.762,2.751C8.416,9.41,8.58,10.021,8.303,10.5z" />
                          <path d="M9.133,7.937l-2.75-4.763c-0.276-0.48-0.111-1.09,0.365-1.366c0.479-0.277,1.09-0.114,1.367,0.366l2.75,4.765 c0.274,0.476,0.112,1.088-0.367,1.364C10.021,8.581,9.409,8.415,9.133,7.937z" />
                          <path d="M6.499,14.5H1c-0.554,0-1-0.448-1-1c0-0.554,0.447-1.001,1-1.001h5.499c0.552,0,1.001,0.448,1.001,1.001 C7.5,14.052,7.052,14.5,6.499,14.5z" />
                          <path d="M8.303,16.502c0.277,0.478,0.113,1.088-0.365,1.366l-4.762,2.749c-0.478,0.273-1.091,0.112-1.368-0.366 c-0.276-0.479-0.111-1.089,0.367-1.368l4.762-2.748C7.415,15.856,8.026,16.021,8.303,16.502z" />
                          <path d="M10.866,20.062l-2.75,4.767c-0.277,0.475-0.89,0.639-1.367,0.362c-0.477-0.277-0.642-0.886-0.365-1.365l2.75-4.764 c0.277-0.477,0.888-0.638,1.366-0.365C10.978,18.974,11.141,19.585,10.866,20.062z" />
                          <path d="M13.499,19.502c0.554,0,1.003,0.448,1.003,1.002v5.498c0,0.55-0.448,0.999-1.003,0.999c-0.552,0-1-0.447-1-0.999v-5.498 C12.499,19.95,12.946,19.502,13.499,19.502z" />
                          <path d="M17.867,19.062l2.748,4.764c0.275,0.479,0.113,1.088-0.365,1.365c-0.479,0.276-1.091,0.112-1.367-0.362l-2.75-4.767 c-0.276-0.477-0.111-1.088,0.367-1.365C16.979,18.424,17.591,18.585,17.867,19.062z" />
                          <path d="M18.696,16.502c0.276-0.48,0.887-0.646,1.365-0.367l4.765,2.748c0.479,0.279,0.64,0.889,0.364,1.368 c-0.275,0.479-0.888,0.64-1.37,0.366l-4.759-2.749C18.583,17.59,18.421,16.979,18.696,16.502z" />
                          <path d="M25.998,12.499h-5.501c-0.552,0-1.001,0.448-1.001,1.001c0,0.552,0.447,1,1.001,1h5.501c0.554,0,1.002-0.448,1.002-1 C27,12.946,26.552,12.499,25.998,12.499z" />
                        </svg>
                      </Box>
                    </Box>
                  )}
                </DialogContent>

                <DialogActions>
                  <Stack direction="row" justifyContent="flex-end" flexGrow={1}>
                    <Button variant="outlined" color="inherit" onClick={handleClose}>
                      Close
                    </Button>
                  </Stack>
                </DialogActions>
              </Dialog>

              {/* Input field for typing new messages */}
              {/* {!isSharedChat && (
                <> */}
              {fileBarOpen && selectedFileBar()}
              <Box
                style={{
                  borderRadius: '10px',
                  padding: '2px 20px',
                  marginTop: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '10px',
                }}
              >
                <TextField
                  required
                  name="chat-message"
                  id="chat-message-input"
                  value={userInput}
                  onChange={handleChangeMessage}
                  multiline
                  minRows={1}
                  maxRows={7}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      if (loading) {
                        toast.warning('File is uploading, please wait...');
                        event.preventDefault(); // Prevents the line break
                        return;
                      }
                      event.preventDefault(); // Prevents the line break
                      if (userInput.trim() !== '') {
                        sendMessage(); // Submit the message
                      }
                    }
                  }}
                  placeholder="Type a message"
                  sx={{
                    flexShrink: 0,
                    borderTop: (theme) => `solid 0px ${theme.vars.palette.divider}`,
                    cursor: 'pointer',
                    width: '100%',
                  }}
                  InputProps={{
                    sx: { display: 'flex', alignItems: 'flex-end' }, // Align text & icons at bottom
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{ alignItems: 'flex-end', display: 'flex' }}
                      >
                        {loading ? (
                          <Box
                            sx={{
                              width: 27,
                              height: 27,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              animation: loading ? 'spin 1s linear infinite' : 'none',
                              '@keyframes spin': {
                                '0%': { transform: 'rotate(0deg)' },
                                '100%': { transform: 'rotate(360deg)' },
                              },
                            }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="27"
                              height="27"
                              viewBox="0 0 27 27"
                            >
                              <path d="M18.696,10.5c-0.275-0.479-0.113-1.09,0.365-1.367l4.759-2.751c0.482-0.273,1.095-0.11,1.37,0.368 c0.276,0.479,0.115,1.092-0.364,1.364l-4.764,2.751C19.583,11.141,18.973,10.977,18.696,10.5z" />
                              <path d="M16.133,6.938l2.75-4.765c0.276-0.478,0.889-0.643,1.367-0.366c0.479,0.276,0.641,0.886,0.365,1.366l-2.748,4.762 C17.591,8.415,16.979,8.58,16.5,8.303C16.021,8.027,15.856,7.414,16.133,6.938z" />
                              <path d="M13.499,7.5c-0.552,0-1-0.448-1-1.001V1c0-0.554,0.448-1,1-1c0.554,0,1.003,0.447,1.003,1v5.499 C14.5,7.053,14.053,7.5,13.499,7.5z" />
                              <path d="M8.303,10.5c-0.277,0.477-0.888,0.641-1.365,0.365L2.175,8.114C1.697,7.842,1.532,7.229,1.808,6.75 c0.277-0.479,0.89-0.642,1.367-0.368l4.762,2.751C8.416,9.41,8.58,10.021,8.303,10.5z" />
                              <path d="M9.133,7.937l-2.75-4.763c-0.276-0.48-0.111-1.09,0.365-1.366c0.479-0.277,1.09-0.114,1.367,0.366l2.75,4.765 c0.274,0.476,0.112,1.088-0.367,1.364C10.021,8.581,9.409,8.415,9.133,7.937z" />
                              <path d="M6.499,14.5H1c-0.554,0-1-0.448-1-1c0-0.554,0.447-1.001,1-1.001h5.499c0.552,0,1.001,0.448,1.001,1.001 C7.5,14.052,7.052,14.5,6.499,14.5z" />
                              <path d="M8.303,16.502c0.277,0.478,0.113,1.088-0.365,1.366l-4.762,2.749c-0.478,0.273-1.091,0.112-1.368-0.366 c-0.276-0.479-0.111-1.089,0.367-1.368l4.762-2.748C7.415,15.856,8.026,16.021,8.303,16.502z" />
                              <path d="M10.866,20.062l-2.75,4.767c-0.277,0.475-0.89,0.639-1.367,0.362c-0.477-0.277-0.642-0.886-0.365-1.365l2.75-4.764 c0.277-0.477,0.888-0.638,1.366-0.365C10.978,18.974,11.141,19.585,10.866,20.062z" />
                              <path d="M13.499,19.502c0.554,0,1.003,0.448,1.003,1.002v5.498c0,0.55-0.448,0.999-1.003,0.999c-0.552,0-1-0.447-1-0.999v-5.498 C12.499,19.95,12.946,19.502,13.499,19.502z" />
                              <path d="M17.867,19.062l2.748,4.764c0.275,0.479,0.113,1.088-0.365,1.365c-0.479,0.276-1.091,0.112-1.367-0.362l-2.75-4.767 c-0.276-0.477-0.111-1.088,0.367-1.365C16.979,18.424,17.591,18.585,17.867,19.062z" />
                              <path d="M18.696,16.502c0.276-0.48,0.887-0.646,1.365-0.367l4.765,2.748c0.479,0.279,0.64,0.889,0.364,1.368 c-0.275,0.479-0.888,0.64-1.37,0.366l-4.759-2.749C18.583,17.59,18.421,16.979,18.696,16.502z" />
                              <path d="M25.998,12.499h-5.501c-0.552,0-1.001,0.448-1.001,1.001c0,0.552,0.447,1,1.001,1h5.501c0.554,0,1.002-0.448,1.002-1 C27,12.946,26.552,12.499,25.998,12.499z" />
                            </svg>
                          </Box>
                        ) : (
                          <Tooltip title={`Attach file ${price} credits/page`} placement="top">
                            <IconButton
                              onClick={handleAttachClick}
                              sx={{ marginBottom: '-7px !important' }}
                            >
                              <Iconify icon="eva:attach-2-fill" />
                            </IconButton>
                          </Tooltip>
                        )}
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment
                        position="end"
                        sx={{
                          alignItems: 'flex-end',
                          display: 'flex',
                          marginBottom: '-7px !important',
                        }}
                      >
                        <IconButton
                          onClick={() => sendMessage()}
                          disabled={userInput.trim() === '' || loading}
                        >
                          <Iconify icon="iconamoon:send-fill" />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              <input
                type="file"
                id="file-input"
                style={{ display: 'none' }}
                onChange={handleFileSelect}
                accept=".jpg,.jpeg,.png,.gif,.pdf"
              />
              {/* </>
              )} */}

              {/* Shared chat indicator */}
              {/* {isSharedChat && (
                <Box
                  sx={{
                    padding: '16px 20px',
                    textAlign: 'center',
                    backgroundColor: 'background.neutral',
                    borderRadius: '8px',
                    margin: '10px 20px',
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    You are viewing a shared conversation
                  </Typography>
                </Box>
              )} */}
            </>
          ),
        }}
      />

      {/* <DialogBox
        open={showDialog}
        onClose={handleDialogCancel}
        onClick={performFunction}
        getDialogContentText={dialogContentText}
        dialogHeading="Confirm Deduction"
      /> */}
      {/* 30 chat limit per session dialog */}
      <Dialog fullWidth maxWidth="xs" open={chatModal} onClose={handleChatModal}>
        <DialogTitle id="alert-dialog-title">Chat Limit Exceeded</DialogTitle>

        <DialogContent>Please Start new Chat to continue</DialogContent>

        <DialogActions>
          <Button onClick={handleChatModal}>Cancel</Button>
          <Button variant="contained" onClick={handleNewChat} autoFocus>
            Start New Chat
          </Button>
        </DialogActions>
      </Dialog>

      {/* daily 30 free chat limit dialog */}
      <Dialog fullWidth maxWidth="xs" open={chatFreeLimitModal} onClose={handleFreeChatModal}>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
          <MonetizationOnIcon color="warning" />
          {paidMessagesLeft == 0 && !selectedModelObject.isFree
            ? 'Renew Paid Limit'
            : 'Daily Free Limit Over'}
        </DialogTitle>

        <DialogContent>
          <Box display="flex5" alignItems="center" gap={1} mb={1}>
            <ChatBubbleOutlineIcon color="primary" />
            <Typography variant="body1" fontWeight={500}>
              {paidMessagesLeft === 0 && !selectedModelObject.isFree
                ? `You've reached your paid chat limit – get ${PAID_MESSAGES_LIMIT} paid model responses for ${chatPrice} credits.`
                : `You've reached your daily free chat limit – get ${DAILY_FREE_MESSAGES} paid model responses for ${chatPrice} credits.`}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            Unlock more chats and keep the conversation going without interruption.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleFreeChatModal}
            startIcon={<CancelOutlinedIcon />}
            sx={{ color: '#888' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={performChatDeduct}
            endIcon={<MonetizationOnIcon />}
            autoFocus
          >
            Confirm & Pay
          </Button>
        </DialogActions>
      </Dialog>
      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
      {/* 4 */}
      {/* Share Dialog */}
      <Dialog
        fullWidth
        maxWidth="sm"
        open={shareDialogOpen}
        onClose={handleCloseShareDialog}
        PaperProps={{ sx: { borderRadius: 3, bgcolor: '#1a1a1a', color: 'white' } }}
      >
        <DialogTitle
          sx={{
            p: 3,
            pb: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: 'white',
            fontSize: '1.25rem',
            fontWeight: 600,
          }}
        >
          Share public link to chat
          <IconButton
            onClick={handleCloseShareDialog}
            sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
          >
            <Iconify icon="eva:close-fill" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3, pt: 1 }}>
          <Typography variant="body2" sx={{ color: '#9ca3af', mb: 3, lineHeight: 1.6 }}>
            Your name, custom instructions, and any messages you add after sharing stay private.{' '}
            <Typography
              component="span"
              sx={{ color: 'white', textDecoration: 'underline', cursor: 'pointer' }}
            >
              Learn more
            </Typography>
          </Typography>

          <Box
            sx={{
              border: '1px solid #374151',
              borderRadius: 2,
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              bgcolor: '#111827',
            }}
          >
            {shareLoading ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                <CircularProgress size={20} sx={{ color: '#6b7280' }} />
                <Typography color="#6b7280">Creating link...</Typography>
              </Box>
            ) : (
              <>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#6b7280',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    flex: 1,
                    mr: 2,
                  }}
                >
                  {shareUrl || `${window.location.origin}/share/...`}
                </Typography>
                <Button
                  variant="contained"
                  onClick={shareUrl ? handleCopyShareLink : undefined}
                  disabled={!shareUrl}
                  startIcon={<Iconify icon="eva:link-2-fill" />}
                  sx={{
                    bgcolor: 'white',
                    color: 'black',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: 2,
                    px: 3,
                    '&:hover': { bgcolor: '#f3f4f6' },
                    '&:disabled': { bgcolor: '#374151', color: '#6b7280' },
                  }}
                >
                  {shareUrl ? 'Copy link' : 'Create link'}
                </Button>
              </>
            )}
          </Box>
        </DialogContent>
      </Dialog>

      <CreditDeductionDialog
        open={showDialog}
        onClose={handleDialogCancel}
        onConfirm={performFunction}
        price={null}
        description={dialogContentText}
        confirmText="Confirm"
      />
      {/* Insufficient credits modal */}
      <InsufficientCreditsDialog
        open={showInsufficientModal}
        onClose={() => {
          setShowInsufficientModal(false);
          setChatModal(false);
          setChatFreeModal(false);
        }}
      />
      {/* Subscription modal */}
      <SubscriptionModal
        isSubscriptionModalOpen={isSubscriptionModalOpen}
        setIsSubscriptionModalOpen={setIsSubscriptionModalOpen}
      />
    </DashboardContent>
  );
}
