import { useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { useResponsive } from 'src/hooks/use-responsive';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { ToggleButton } from './styles';
import { ChatNavAccount } from './chat-nav-account';
import { ChatNavItemSkeleton } from './chat-skeleton';
import { Alert, Menu, MenuItem, Tab, Tabs, Typography, Dialog, DialogTitle, DialogContent, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import randomColor from 'randomcolor';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllChatHistory } from 'src/redux/aiChatReducer/action';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';
import { isSameChat, toStoredIndex, getChatRouteId, SYSTEM_QUESTION } from 'src/utils/chat-history';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

const NAV_WIDTH = 320;
const NAV_COLLAPSE_WIDTH = 96;

export function ChatNav({
  loading,
  contacts,
  collapseNav,
  selectedConversationId,
  flattenedResponses,
  handleShare
}) {
  const theme = useTheme();
  const router = useRouter();
  const mdUp = useResponsive('up', 'md');
  const { openMobile, onOpenMobile, onCloseMobile, onCloseDesktop, onCollapseDesktop } =
    collapseNav;
  const [collapseDesktop, setCollapseDesktop] = useState(false);
  const [searchContacts, setSearchContacts] = useState({ query: '', results: [] });
  const [value, setValue] = useState(0);
  const { allChatHistory } = useSelector((store) => store.AiChatReducer);
  const { isAuth, token, user } = useSelector((store) => store.AuthReducer);
  const [activeTab, setActiveTab] = useState('Chat History');
  const [isInput, setIsInput] = useState(false);
  const [chatToDelete, setChatToDelete] = useState(null);
  // logger.log('AllChatHis:', allChatHistory[0].chat_data.length);
  const dispatch = useDispatch();
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setActiveTab(newValue === 0 ? 'Chat History' : 'Humanize History');
  };

  // logger.log('activeTab:', activeTab);

  const navigate = useNavigate();
  useEffect(() => {
    if (!mdUp) {
      onCloseDesktop();
    }
  }, [onCloseDesktop, mdUp]);

  const handleToggleNav = useCallback(() => {
    if (mdUp) {
      setCollapseDesktop((prev) => !prev);
    } else {
      onCloseMobile();
    }
  }, [mdUp, onCloseMobile]);

  const handleClickCompose = useCallback(() => {
    if (!mdUp) {
      onCloseMobile();
    }
    router.push(paths.dashboard.chat);
  }, [mdUp, onCloseMobile, router]);

  // logger.log("flattenedResponses1:", allChatHistory[0]?.chat_data);
  // logger.log("flattenedResponses2:", flattenedResponses);

  const handleSearchConversations = useCallback(
    (inputValue) => {
      setIsInput(true);
      setSearchContacts((prevState) => ({ ...prevState, query: inputValue }));

      if (!inputValue) {
        setIsInput(false);
        setSearchContacts((prevState) => ({ ...prevState, results: [] }));
        return;
      }

      const searchInHistory = (data) =>
        data?.filter((conversation) =>
          (conversation.chat_heading || '').toLowerCase().includes(inputValue.toLowerCase())
        );

      const results =
        activeTab === 'Chat History'
          ? searchInHistory(allChatHistory[0]?.chat_data || [])
          : searchInHistory(flattenedResponses);

      setSearchContacts((prevState) => ({ ...prevState, results }));
    },
    [flattenedResponses]
  );

  // logger.log("searchContacts:", searchContacts);

  // const handleClickAwaySearch = useCallback(() => {
  //   setSearchContacts({ query: '', results: [] });
  // }, []);

  // const handleClickResult = useCallback(
  //   (result, index) => {
  //     handleClickAwaySearch();
  //     // logger.log('result:', allChatHistory);
  //     const calcualtedId = allChatHistory[0]?.chat_data.length - 1 - result.originalIndex;
  //     // logger.log("calcualtedId:", calcualtedId);
      // logger.log('calcualtedId:', calcualtedId, result);
  //     navigate(`/${result.originalIndex}`);
  //   },
  //   [handleClickAwaySearch, router]
  // );

  const renderLoading = <ChatNavItemSkeleton />;

  const conversations = {
    allIds: flattenedResponses?.map((item, index) => index.toString()),
    byId: flattenedResponses?.reduce((acc, item, index) => {
      acc[index] = item;
      return acc;
    }, {}),
  };

  // const getRandomColor = () => {
  //   const letters = '0123456789ABCDEF';
  //   let color = '#';
  //   for (let i = 0; i < 6; i++) {
  //     color += letters[Math.floor(Math.random() * 16)];
  //   }
  //   return color;
  // };

  // Function to generate a consistent color for each conversation based on an identifier
  const generateColorFromId = (id) => {
    const color = randomColor({
      seed: id, // Use the id or index as the seed for deterministic results
      luminosity: activeTab == 'Chat History' ? 'random' : 'bright',
    });
    return color;
  };
  // const handleDelete = async () => {
  //     handleMenuClose();
  //     const urlParam = window.location.pathname.split('/').pop();
  //     const chatLength = allChatHistory[0].chat_data.length;
  //     const chatFinalIndex = chatLength - 1 - chatIndex;
  //     const url = `${API_KEY}delete/chat/heading?chat_data_index=${chatFinalIndex}`;

  //     const headers = {
  //       Authorization: `Bearer ${token?.access}`,
  //     };
  //     try {
  //       const response = await fetch(url, {
  //         method: 'DELETE',
  //         headers,
  //       });
  //       logger.log("response", response);
  //       if (response.ok) {
  //         dispatch(getAllChatHistory(token?.access));
  //         alert('Chat deleted successfully.');
  //         // Optionally refresh or update UI here
  //       } else {
  //         alert('Failed to delete chat.');
  //       }
  //     } catch (error) {
  //       alert('Error deleting chatsss.', error);
  //       logger.log('Error deleting chat:', error);
  //     }
  //   };
  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);
    // Look the chat up again: a save may have moved it while the dialog was open
    const chatData = allChatHistory[0]?.chat_data ?? [];
    const position = chatData.findIndex((chat) => isSameChat(chat, chatToDelete));
    if (position === -1) {
      toast.error('Failed to delete chat.');
      setDeleteLoading(false);
      return;
    }
    const chatFinalIndex = toStoredIndex(chatData, position);
    const url = `${API_KEY}delete/chat/heading?chat_data_index=${chatFinalIndex}`;
    const headers = {
      Authorization: `Bearer ${token?.access}`,
    };
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers,
      });
      if (response.ok) {
        const openRouteId = window.location.pathname.split('/').pop();
        if (openRouteId === getChatRouteId(chatToDelete, position)) navigate('/');
        dispatch(getAllChatHistory()).catch(() => {});
        toast.success('Chat deleted successfully.');
        setDeleteDialogOpen(false);
      } else {
        toast.error('Failed to delete chat.');
      }
    } catch (error) {
      toast.error('Error deleting chat.');
    }
    setDeleteLoading(false);
  };
  const ChatNavItem = ({ collapse, conversation, selected, index }) => {
    const firstHumanizeLetter =
      activeTab == 'Humanize History'
        ? conversation.chat_heading
          ? (conversation.chat_heading || '').charAt(0).toUpperCase()
          : conversation.humanize_data[0].humanized_answer.charAt(0).toUpperCase()
        : null;

    const firstChatLetter =
      activeTab === 'Chat History'
        ? (
          conversation.heading?.charAt(0) ||
          conversation.responses?.[0]?.answer?.charAt(0) ||
          ''
        ).toUpperCase()
        : null;

    // Memoize the color based on the conversation ID or index
    const listItemColor = useMemo(
      () => generateColorFromId(conversation.id || index),
      [conversation.id, index]
    );

    // Local hover state for showing icon
    const [isHovered, setIsHovered] = useState(false);
    // State for menu
    const [menuAnchorEl, setMenuAnchorEl] = useState(null);
    const isMenuOpen = Boolean(menuAnchorEl);

    // Prevent navigation when menu is open
    const handleListClick = (event) => {
      if (isMenuOpen) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const handleMenuOpen = (event) => {
      event.preventDefault();
      setMenuAnchorEl(event.currentTarget);
    };
    const handleMenuClose = (event) => {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      setMenuAnchorEl(null);
      setIsHovered(false);
    };

    // Option handlers (implement actions as needed)
    // Use custom event to trigger share in chat-view (recommended for decoupling)
    // const handleShare = () => {
    //   handleMenuClose();
    //   // Dispatch a custom event for chat-view to listen and open share popup
    //   const event = new CustomEvent('openShareChat', { detail: { conversation } });
    //   window.dispatchEvent(event);
    // };
    const handleDelete = () => {
      handleMenuClose();
      setChatToDelete(conversation.chat);
      setDeleteDialogOpen(true);
    };



    const handleShareChat = async () => {
      if (!allChatHistory || !allChatHistory[0] || !allChatHistory[0].chat_data || allChatHistory[0].chat_data.length === 0) {
        alert('No messages to share');
        return;
      }
      setShareDialogOpen(true);
      setShareLoading(true);
      try {
        const parmsChatData = conversation.chat?.context_id;
        if (parmsChatData) {
          const url = `${window.location.origin}/share/${parmsChatData}/${user.user_id}`;
          setShareUrl(url);
          setShareLoading(false);
        } else {
          setShareUrl(`${window.location.origin}/share/...`);
          setShareLoading(false);
        }
      } catch (error) {
        alert('Failed to create share link');
        setShareLoading(false);
        setShareDialogOpen(false);
      }
    };

    function timeAgo(inputDate) {
      const now = new Date(); // Current local time
      const past = new Date(inputDate); // Parse input date

      // Adjust for time zone differences (force UTC to local time)
      const utcOffset = now.getTimezoneOffset() * 60 * 1000; // Offset in milliseconds
      const localPast = new Date(past.getTime() - utcOffset);

      // Calculate the time difference
      const diffInSeconds = Math.floor((now - localPast) / 1000);

      if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
      const diffInMinutes = Math.floor(diffInSeconds / 60);
      if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
      const diffInHours = Math.floor(diffInMinutes / 60);
      if (diffInHours < 24) return `${diffInHours} hours ago`;
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) return `${diffInDays} days ago`;
      const diffInWeeks = Math.floor(diffInDays / 7);
      if (diffInWeeks < 4) return `${diffInWeeks} weeks ago`;
      const diffInMonths = Math.floor(diffInDays / 30);
      if (diffInMonths < 12) return `${diffInMonths} months ago`;
      const diffInYears = Math.floor(diffInDays / 365);
      return `${diffInYears} years ago`;
    }

    const urlParam = window.location.pathname.split('/').pop();
    const isSelected = urlParam === conversation.routeId;
    return (
      <>
        {activeTab == 'Chat History' ? (
          <Link
            to={`/${conversation.routeId}`}
            style={{ textDecoration: 'none' }}
          >
            <li
              style={{
                background: selected ? 'lightblue' : null,
                margin: '5px',
                listStyle: 'none',
                cursor: 'pointer',
              }}
              onClick={handleListClick}
            >
              {collapse ? (
                <Box sx={{ padding: '7px 0' }}>
                  <Box
                    sx={{
                      background: listItemColor,
                      height: '40px',
                      width: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    {firstChatLetter}
                  </Box>
                </Box>
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '7px',
                    borderRadius: '8px',
                    backgroundColor: isSelected ? theme.palette.action.selected : undefined,
                    '&:hover': {
                      backgroundColor: theme.palette.action.hover,
                    },

                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <Box
                    sx={{
                      background: listItemColor,
                      height: '40px',
                      width: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    {firstChatLetter}
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      component="span"
                      sx={{ fontSize: 14, color: 'text.primary' }}
                    >
                      {(conversation.heading || '').slice(0, 20)}
                    </Typography>
                    <Typography
                      variant="body2"
                      component="span"
                      sx={{ fontSize: 12, color: 'text.disabled' }}
                    >
                      {timeAgo(conversation.createdAt)}
                    </Typography>
                  </Box>
                  {isHovered && (
                    <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                      <IconButton
                        size="small"
                        onClick={handleMenuOpen}
                      >
                        <Iconify icon="eva:more-vertical-fill" />
                      </IconButton>
                    </Box>
                  )}
                  {/* Options menu */}
                  <Menu
                    anchorEl={menuAnchorEl}
                    open={isMenuOpen}
                    onClose={handleMenuClose}
                    PaperProps={{ sx: { minWidth: 180, borderRadius: 1.5, boxShadow: 6, p: 1 } }}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  >
                    <MenuItem onClick={handleShareChat}>
                      <Iconify icon="eva:share-outline" sx={{ mr: 1 }} /> Share
                    </MenuItem>
                    <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
                      <Iconify icon="eva:trash-2-outline" sx={{ mr: 1, color: 'error.main' }} /> Delete
                    </MenuItem>
                  </Menu>
                </Box>
              )}
            </li>
          </Link>
        ) : (
          <Link
            to={`/${conversation.routeId}`}
            style={{ textDecoration: 'none' }} // Optional: Removes the underline
          >
            <li
              style={{
                background: selected ? 'lightblue' : null,
                margin: '5px',
                listStyle: 'none',
              }}
              title={conversation.humanize_data[0].humanized_answer}
              onClick={handleListClick}
            >
              {collapse ? (
                <Box sx={{ padding: '7px 0' }}>
                  <Box
                    sx={{
                      background: listItemColor,
                      height: '40px',
                      width: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    {firstHumanizeLetter}
                  </Box>
                </Box>
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '7px 0',
                  }}
                >
                  <Box
                    sx={{
                      background: listItemColor,
                      height: '40px',
                      width: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '16px',
                    }}
                  >
                    {firstHumanizeLetter}
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      component="span"
                      sx={{ fontSize: 14, color: 'text.primary' }}
                    >
                      {(conversation.chat_heading
                        ? conversation.chat_heading
                        : 'No title' || ''
                      ).slice(0, 20)}
                    </Typography>
                    <Typography
                      variant="body2"
                      component="span"
                      sx={{ fontSize: 12, color: 'text.disabled' }}
                    >
                      {(conversation.humanize_data[0].humanized_answer || 'No Title').slice(0, 20)}
                    </Typography>
                  </Box>
                </Box>
              )}
            </li>
          </Link>
        )}
      </>
    );
  };

  logger.log('allChatHistory:', allChatHistory);

  // Get the route ID before filtering, because old chats fall back to their list position
  const visibleChats = (allChatHistory?.[0]?.chat_data ?? [])
    .map((chat, position) => ({ chat, routeId: getChatRouteId(chat, position) }))
    .filter(({ chat }) => chat.chat_response?.[0]?.question !== SYSTEM_QUESTION);

  const renderChatHistoryList = (
    <nav>
      <Box sx={{ p: 2.5, pt: 0 }} component="ul">
        {visibleChats.length === 0 && (
          <Typography variant="body2" sx={{ py: 3, textAlign: 'center', color: 'text.disabled' }}>
            No conversations yet
          </Typography>
        )}
        {visibleChats.map(({ chat, routeId }, index) => (
          <ChatNavItem
            key={routeId}
            collapse={collapseDesktop}
            conversation={{
              id: routeId,
              routeId,
              chat,
              heading: chat.chat_heading,
              createdAt: chat.created_at,
              responses: chat.chat_response,
            }}
            selected={selectedConversationId === routeId}
            index={index}
          />
        ))}
      </Box>
    </nav>
  );

  const renderHumanizeHistoryList = (
    <nav>
      <Box sx={{ p: 2.5, pt: 0 }} component="ul">
        {conversations.allIds?.map((conversationId, index) => (
          <ChatNavItem
            key={conversationId}
            collapse={collapseDesktop}
            conversation={conversations.byId[conversationId]}
            selected={conversationId === selectedConversationId}
            index={index}
          />
        ))}
      </Box>
    </nav>
  );

  // logger.log("resssL:", searchContacts)

  const renderListResults = (
    <nav>
      <Box sx={{ p: 2.5, pt: 0 }} component="ul">
        {searchContacts.results.map((result) => (
          <ChatNavItem
            key={result.id}
            collapse={collapseDesktop}
            conversation={result}
            selected={result.id === selectedConversationId}
          />
        ))}
      </Box>
    </nav>
  );

  const renderSearchInput = (
    <ClickAwayListener>
      <TextField
        fullWidth
        value={searchContacts.query}
        onChange={(event) => handleSearchConversations(event.target.value)}
        placeholder={`Search ${activeTab}...`}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ mt: 2.5 }}
      />
    </ClickAwayListener>
  );

  const renderContent = (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{ pt: 2.5, pb: 0, pr: 0 }}
      >
        {!collapseDesktop && (
          <>
            <ChatNavAccount />
            {!collapseDesktop ? (
              <Box
                sx={{
                  width: '100%',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  justifyContent: 'center',
                  border: '1px solid grey',
                  borderRadius: '5px',
                }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label="beautified tabs example"
                  textColor="primary"
                  indicatorColor="none"
                  sx={{
                    width: '100%',
                    '& .MuiTab-root': {
                      flex: 1, // Equal width for tabs
                      textAlign: 'center',
                      padding: '10px 0',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      color: 'text.primary',
                      borderBottom: '2px solid transparent',
                      transition: 'all 0.3s',
                    },
                    '& .Mui-selected': {
                      backgroundColor: '#42ccb4', // Active tab background color
                      borderBottom: '2px solid', // Optional border for the active tab
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <Tab
                    label="Chat History"
                    style={{ padding: '0px 5px', fontSize: '14px', borderTopLeftRadius: '5px' }}
                  />
                  <Tab
                    label="Humanize History"
                    style={{ padding: '0px 5px', fontSize: '14px', borderTopRightRadius: '5px' }}
                  />
                </Tabs>
              </Box>
            ) : null}
            <Box sx={{ flexGrow: 1 }} />
          </>
        )}
        <Box>
          <IconButton onClick={handleToggleNav} sx={{ ml: -1 }}>
            <Iconify icon={collapseDesktop ? 'uil:history' : 'eva:arrow-ios-back-fill'} />
          </IconButton>
        </Box>
      </Stack>

      {/* <Box sx={{ p: 2.5, pt: 0 }}>{!collapseDesktop && renderSearchInput}</Box> */}

      {loading
        ? renderLoading
        : isAuth && (
          <Scrollbar sx={{ pb: 1 }}>
            {/* Render search results or the full list */}
            {searchContacts.query && searchContacts.results.length > 0
              ? renderListResults
              : activeTab == 'Chat History'
                ? renderChatHistoryList
                : renderHumanizeHistoryList}
          </Scrollbar>
        )}
    </>
  );

  // Share chat dialog state
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  // Share chat logic (same as ChatView)
  // const handleShareChat = async () => {
  //   if (!allChatHistory || !allChatHistory[0] || !allChatHistory[0].chat_data || allChatHistory[0].chat_data.length === 0) {
  //     alert('No messages to share');
  //     return;
  //   }
  //   setShareDialogOpen(true);
  //   setShareLoading(true);
  //   try {
  //     // Find the correct chatData index
  //     const chatData = allChatHistory[0].chat_data[0]?.context_id;
  //     const parmsChatData = allChatHistory[0]?.chat_data[chatIndexId]?.context_id;
  //     if (chatIndexId === undefined || chatIndexId === null) {
  //       const url = `${window.location.origin}/share/${chatData}/${user.user_id}`;
  //       setShareUrl(url);
  //       setShareLoading(false);
  //     } else {
  //       const url = `${window.location.origin}/share/${parmsChatData}/${user.user_id}`;
  //       setShareUrl(url);
  //       setShareLoading(false);
  //     }
  //   } catch (error) {
  //     alert('Failed to create share link');
  //     setShareLoading(false);
  //     setShareDialogOpen(false);
  //   }
  // };

  const handleCloseShareDialog = () => {
    setShareDialogOpen(false);
    setShareUrl('');
    setShareLoading(false);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(shareUrl);
    // alert('Link copied to clipboard');
    toast.success('Link copied to clipboard');
  };

  // Delete confirmation dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
  };

  return (
    <>
      <ToggleButton onClick={onOpenMobile} sx={{ display: { md: 'none' } }}>
        <Iconify width={16} icon="solar:users-group-rounded-bold" />
      </ToggleButton>

      <Stack
        sx={{
          minHeight: 0,
          flex: '1 1 auto',
          width: NAV_WIDTH,
          display: { xs: 'none', md: 'flex' },
          borderRight: `solid 1px ${theme.vars.palette.divider}`,
          transition: theme.transitions.create(['width'], {
            duration: theme.transitions.duration.shorter,
          }),
          ...(collapseDesktop && { width: NAV_COLLAPSE_WIDTH }),
        }}
      >
        {renderContent}
      </Stack>

      <Drawer
        open={openMobile}
        onClose={onCloseMobile}
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: NAV_WIDTH } }}
      >
        {renderContent}
      </Drawer>

      {/* Share Chat Dialog */}
      <Dialog
        fullWidth
        maxWidth="sm"
        open={shareDialogOpen}
        onClose={handleCloseShareDialog}
        PaperProps={{
          sx: {
            borderRadius: 3,
            bgcolor: '#1a1a1a',
            color: 'white',
          }
        }}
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
            sx={{
              color: 'white',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <Iconify icon="eva:close-fill" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3, pt: 1 }}>
          <Typography
            variant="body2"
            sx={{
              color: '#9ca3af',
              mb: 3,
              lineHeight: 1.6
            }}
          >
            Your name, custom instructions, and any messages you add after sharing stay private.{' '}
            <Typography
              component="span"
              sx={{
                color: 'white',
                textDecoration: 'underline',
                cursor: 'pointer'
              }}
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
                    '&:hover': {
                      bgcolor: '#f3f4f6',
                    },
                    '&:disabled': {
                      bgcolor: '#374151',
                      color: '#6b7280',
                    }
                  }}
                >
                  {shareUrl ? 'Copy link' : 'Create link'}
                </Button>
              </>
            )}
          </Box>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        fullWidth
        maxWidth="xs"
        open={deleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        PaperProps={{
          sx: {
            borderRadius: 3,
            bgcolor: '#1a1a1a',
            color: 'white',
          }
        }}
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
          Confirm Delete
          <IconButton
            onClick={handleCloseDeleteDialog}
            sx={{
              color: 'white',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
            }}
          >
            <Iconify icon="eva:close-fill" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3, pt: 1 }}>
          <Typography variant="body2" sx={{ color: '#9ca3af', mb: 3, lineHeight: 1.6 }}>
            Are you sure you want to delete this chat? This action cannot be undone.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button onClick={handleCloseDeleteDialog} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteConfirm}
              disabled={deleteLoading}
            >
              {deleteLoading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : 'Delete'}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}
