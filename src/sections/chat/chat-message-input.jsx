/* eslint-disable perfectionist/sort-imports */
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import {
  Dialog,
  Button,
  DialogTitle,
  ListItemText,
  DialogActions,
  DialogContent,
} from '@mui/material';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';

import { uploadFile, getUploadedFilesList } from 'src/redux/aiChatReducer/action';

import { Iconify } from 'src/components/iconify';
import { FileThumbnail } from 'src/components/file-thumbnail';
import { fData } from 'src/utils/format-number';
import { logger } from 'src/utils/logger';

const wsUrl = import.meta.env.VITE_WEBSOCKET_API;
// logger.log('wsUrl:', wsUrl);

export function ChatMessageInput({
  messages,
  setMessages,
  recipients,
  onAddRecipients,
  selectedConversationId,
  disabled,
}) {
  const currentMessageRef = useRef('');
  const fileRef = useRef(null);
  const dispatch = useDispatch();

  const [open, setOpen] = useState(false);
  const [fileBarOpen, setFileBarOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState('');
  const [chatId, setChatId] = useState('');
  const [docsId, setDocsId] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [socket, setSocket] = useState(null);

  // logger.log('conversationId:', conversationId);
  // logger.log('chatId:', chatId);

  const { allChatUploadedFiles } = useSelector((store) => store.AiChatReducer);

  // Get Chat Messages----------------------------------------------------
  useEffect(() => {
    const newSocket = new WebSocket(wsUrl);

    newSocket.onmessage = (event) => {
      const word = event.data;
      // logger.log('word:', word);
      setIsTyping(true);

      if (!word.includes('conversation_id') && !word.includes('chat_id')) {
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          // if (updatedMessages.length > 0) {
          const lastMessageIndex = updatedMessages.length - 1;
          updatedMessages[lastMessageIndex].answere =
            (updatedMessages[lastMessageIndex].answere || '') + word;
          // }
          return updatedMessages;
        });
      }

      if (word === 'end_of_response') {
        setIsTyping(false);
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          const lastMessageIndex = updatedMessages.length - 1;
          updatedMessages[lastMessageIndex].answere = currentMessageRef.current;
          return updatedMessages;
        });
      } else {
        // logger.log('word: ' + word);
        currentMessageRef.current += word;
      }
    };

    setSocket(newSocket);
    return () => {
      newSocket.close();
    };
  }, [wsUrl]);
  // Get Chat Messages----------------------------------------------------

  // Send Chat Question----------------------------------------------------
  const sendMessage = () => {
    currentMessageRef.current = '';
    if (isTyping) {
      alert('Please wait until the previous response is complete.');
      return;
    }

    if (socket && socket.readyState === WebSocket.OPEN) {
      const user_input = {
        message: userInput,
        answere: '',
      };

      const newMessage = {
        question: userInput,
        answere: '',
      };
      if (messages.length < 30) {
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      }

      socket.send(JSON.stringify(user_input));
      setUserInput('');
    }
  };
  // Send Chat Question----------------------------------------------------

  const resetFileInput = () => {
    if (fileRef.current) {
      fileRef.current.value = '';
    }
  };

  const handleAttach = useCallback(() => {
    if (fileRef.current) {
      fileRef.current.click();
    }
  }, []);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('files', file);
      try {
        const uploadFileRes = await dispatch(uploadFile(formData));
        toast.success(uploadFileRes.msg);
        resetFileInput();
      } catch (error) {
        // logger.error('File upload error:', error);
      }
    }
  };

  const handleChangeMessage = useCallback((event) => {
    const newMessage = event.target.value;
    setMessage(newMessage);
    if (newMessage === '#') {
      setOpen(true);
    }
    setUserInput(event.target.value);
  }, []);

  useEffect(() => {
    if (open) {
      dispatch(getUploadedFilesList());
    }
  }, [open, dispatch]);

  const handleSelectedFileClick = (file) => {
    setSelectedFile(file);
    setOpen(false);
    setFileBarOpen(true);
    setMessage('');
  };
  const selectedFileBar = () => (
    <Box
      key={selectedFile._id}
      border="0.5px solid #ccc"
      borderRadius={1}
      mb={1}
      width="90%"
      margin="auto"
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
          border: (theme) => `solid 1px ${theme.palette.grey['500Channel']}`,
        }}
      >
        <FileThumbnail file={selectedFile.filename} />
        <ListItemText
          primary={selectedFile.filename}
          secondary={fData(selectedFile.size)}
          secondaryTypographyProps={{ component: 'span', typography: 'caption' }}
        />
        <IconButton>
          <Iconify icon="solar:copy-bold" />
        </IconButton>
        <IconButton
          onClick={() => {
            setFileBarOpen(false);
            setSelectedFile({});
          }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
        </IconButton>
        <IconButton
          onClick={() => {
            setFileBarOpen(false);
            setSelectedFile({});
          }}
        >
          <Iconify icon="solar:eye-bold" />
        </IconButton>
      </Box>
    </Box>
  );

  const handleClose = () => {
    setOpen(false);
    setFileBarOpen(false);
    setMessage('');
  };
  const handleuploadfile = () => {
    setOpen(true);
    // logger.log('handleuploadfile');
    // setFileBarOpen(true);
  };

  return (
    <>
      {fileBarOpen && selectedFileBar()}
      <InputBase
        name="chat-message"
        id="chat-message-input"
        value={userInput}
        onKeyUp={(event) => {
          if (event.key === 'Enter') sendMessage();
        }}
        style={{ marginTop: '0.5rem' }}
        onChange={handleChangeMessage}
        placeholder="Type a message"
        disabled={disabled}
        startAdornment={
          <IconButton onClick={handleAttach}>
            <Iconify icon="eva:attach-2-fill" />
          </IconButton>
        }
        endAdornment={
          <Stack direction="row" sx={{ flexShrink: 0 }}>
            <IconButton onClick={sendMessage}>
              <Iconify icon="eva:paper-plane-fill" />
            </IconButton>
          </Stack>
        }
        sx={{
          px: 1,
          height: 56,
          flexShrink: 0,
          borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}`,
          cursor: 'pointer',
        }}
      />
      <Dialog fullWidth maxWidth="sm" open={open} onClose={handleClose}>
        <DialogTitle sx={{ p: (themes) => themes.spacing(3, 3, 2, 3) }}>Uploaded Files</DialogTitle>
        <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
          {allChatUploadedFiles.map((file) => (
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
                  primary={file.filename}
                  secondary={fData(file.size)}
                  secondaryTypographyProps={{ component: 'span', typography: 'caption' }}
                />
                <IconButton onClick={() => handleSelectedFileClick(file)}>
                  <Iconify icon="iconamoon:send-fill" />
                </IconButton>
              </Box>
            </Box>
          ))}
        </DialogContent>
        <DialogActions>
          <Stack direction="row" justifyContent="flex-end" flexGrow={1}>
            <Button variant="outlined" color="inherit" onClick={handleClose}>
              Close
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
      <input type="file" ref={fileRef} style={{ display: 'none' }} onChange={handleFileChange} />
    </>
  );
}
