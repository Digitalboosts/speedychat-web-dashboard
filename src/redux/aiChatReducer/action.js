// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';

import * as types from './actionType';
import { logger } from 'src/utils/logger';
import {
  toHeading,
  parseHistory,
  toApiMessage,
  toStoredIndex,
  confirmNewChat,
  findConversationPosition,
} from 'src/utils/chat-history';

import { accessTokenFromRefresh } from '../authReducer/action';

// import config from '../../../../config/index';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
// const token = localStorage.getItem('jwt_access_token');

// -------------------------------------------------------------------------------------------------------------------------------------
// CHAT WINDOW
// -------------------------------------------------------------------------------------------------------------------------------------

// Logout
/* eslint-disable arrow-body-style */
export const removeFileFromStore = () => {
  return (dispatch) => {
    dispatch({ type: types.LOGOUT });
    return 'Logout Successful';
  };
};
// logger.log("API_KEY:",API_KEY)

// UPLOAD FILE
export const uploadFile = (formData, token) => (dispatch) => {
  // logger.log("token:",token)
  dispatch({ type: types.UPLOAD_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}fileupload/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`, // Ensure the token is available
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((response) => {
      // logger.log('Data from file upload:', response.data);
      dispatch({ type: types.UPLOAD_SUCCESS, payload: response.data });
      return response.data;
    })
    .catch((error) => {
      // logger.log('Error from action:', error.response);
      dispatch({ type: types.UPLOAD_FAILURE, payload: error });
      throw error;
    });
};

// Logout
export const clearHistory = () => {
  return (dispatch) => {
    dispatch({ type: types.CLEAR_SINGLE_CHAT_HISTORY });
    return 'history cleared';
  };
};

// GET UPLOADED FILES LIST
export const getUploadedFilesList = (token) => (dispatch) => {
  // logger.log('token', token);
  dispatch({ type: types.GET_UPLOADED_FILES_REQUEST });
  return axios
    .get(`${API_KEY}getallfiles/`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('uploadedFilesList:', res);
      dispatch({
        type: types.GET_UPLOADED_FILES_SUCCESS,
        payload: res.data.data,
      });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadedFilesListError:', err);
      dispatch({ type: types.GET_UPLOADED_FILES_FAILURE, payload: err });
      throw err;
    });
};

// NEW CHAT
export const newChat = (payload, token) => (dispatch) => {
  // logger.log("token:",token)

  // logger.log('Payload:', payload);

  dispatch({ type: types.NEW_CHAT_REQUEST });

  return axios
    .post(`${API_KEY}new/chat/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('newChatRes:', res);
      dispatch({ type: types.NEW_CHAT_SUCCESS, payload: res.data });
      // dispatch(getAllHumanizedContentHistory(token.access));
      return res;
    })
    .catch((err) => {
      // logger.log('newChatError:', err);
      dispatch({ type: types.NEW_CHAT_FAILURE, payload: err });
      throw err;
    });
};

// GET REMAINING CHAT LIMIT
export const getRemainingChatLimit = (token) => (dispatch) => {
  // logger.log("limitTOken:", token)
  dispatch({ type: types.GET_REMAINING_CHAT_LIMIT_REQUEST });
  const options = {
    method: 'get',
    url: `${API_KEY}get/user/limit/`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return axios
    .request(options)
    .then((res) => {
      logger.log('getRemainingChatLimitResponse:', res);
      dispatch({ type: types.GET_REMAINING_CHAT_LIMIT_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      logger.log('getRemainingChatLimitError:', err);
      dispatch({ type: types.GET_REMAINING_CHAT_LIMIT_FAILURE, error: err });
      return Promise.reject(err);
    });
};

// UPDATE REMAINING CHAT LIMIT
export const updateRemainingChatLimit = (payload, token) => (dispatch) => {
  dispatch({ type: types.UPDATE_REMAINING_CHAT_LIMIT_REQUEST });
  const options = {
    method: 'put',
    url: `${API_KEY}update/user/limit/`,
    data: payload, 
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  return axios
    .request(options)
    .then((res) => {
      // logger.log('updateRemainingChatLimitResponse:', res);
      dispatch({ type: types.UPDATE_REMAINING_CHAT_LIMIT_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('updateRemainingChatLimitError:', err);
      dispatch({ type: types.UPDATE_REMAINING_CHAT_LIMIT_FAILURE, error: err });
      return Promise.reject(err);
    });
};

// Runs a request with the current access token. On a 401 the token is refreshed once; if that
// fails, the original 401 is thrown and the caller sends the user to login.
// Pass accessToken only right after login, when the store may not have the token yet.
const withAccessToken = (send, accessToken) => async (dispatch, getState) => {
  const token = accessToken ? { access: accessToken } : getState().AuthReducer.token;
  if (!token?.access) throw new Error('Not logged in');

  try {
    return await send(token);
  } catch (error) {
    if (error.response?.status !== 401 || !token.refresh) throw error;
    const newToken = await dispatch(accessTokenFromRefresh(token.refresh)).catch(() => null);
    if (!newToken?.access) throw error;
    return send(newToken);
  }
};

const requestHistory = (params, accessToken) =>
  withAccessToken(async (token) => {
    const response = await axios.get(`${API_KEY}get/chat/history_by_id`, {
      params,
      headers: { Authorization: `Bearer ${token.access}` },
    });
    return parseHistory(response.data);
  }, accessToken);

// GET ALL CHAT HISTORY (newest first). Resolves to the list of conversations.
export const getAllChatHistory = (accessToken) => async (dispatch) => {
  dispatch({ type: types.GET_CHAT_HISTORY_REQUEST });

  try {
    const history = await dispatch(requestHistory({}, accessToken));
    dispatch({ type: types.GET_CHAT_HISTORY_SUCCESS, payload: history });
    return history[0]?.chat_data ?? [];
  } catch (err) {
    dispatch({ type: types.GET_CHAT_HISTORY_FAILURE, payload: err });
    throw err;
  }
};

// GET ONE CONVERSATION. Resolves to undefined when it does not exist.
export const getChatByContextId = (contextId) => async (dispatch) => {
  const history = await dispatch(requestHistory({ context_id: contextId }));
  return history[0]?.chat_data[0];
};

const flushConversation = (conversation) => async (dispatch) => {
  if (!conversation.unsaved.length) return;

  // The save index is only valid for the latest full list.
  const chatData = await dispatch(getAllChatHistory());

  if (conversation.unconfirmed) {
    confirmNewChat(chatData, conversation);
    if (!conversation.unsaved.length) return;
  }

  const count = conversation.unsaved.length;
  const isNewChat = !conversation.chat;
  const payload = { chat_response: JSON.stringify(conversation.unsaved.map(toApiMessage)) };

  if (isNewChat) {
    payload.chat_heading = toHeading(conversation.unsaved[0].question);
  } else {
    const position = findConversationPosition(chatData, conversation);
    if (position === -1) throw new Error('Conversation not found');
    payload.chat_data_index = toStoredIndex(chatData, position);
  }

  const { data } = await dispatch(withAccessToken((token) => dispatch(newChat(payload, token))));

  // A successful save returns a 24-character ID, anything else is an error text.
  if (!/^[a-f0-9]{24}$/i.test(data?.msg ?? '')) {
    throw new Error(data?.msg || 'Could not save chat');
  }

  if (isNewChat) {
    conversation.unconfirmed = {
      count,
      heading: payload.chat_heading,
      knownIds: chatData.map((chat) => chat.context_id),
    };
    if (!confirmNewChat(await dispatch(getAllChatHistory()), conversation)) {
      throw new Error('The chat was not saved');
    }
    return;
  }

  conversation.unsaved = conversation.unsaved.slice(count);
  // The message is stored at this point, so a failed refresh is not a failed save.
  await dispatch(getAllChatHistory()).catch(() => {});
};

// SAVE CONVERSATION. Saves run one at a time; messages that fail stay in `unsaved` and are
// sent again with the next save.
let saveQueue = Promise.resolve();
export const saveConversation = (conversation) => (dispatch) => {
  const save = saveQueue.then(() => dispatch(flushConversation(conversation)));
  saveQueue = save.catch(() => {});
  return save;
};

// GET HUMANIZED CONTENT HISTORY
export const getAllHumanizedContentHistory = (token) => (dispatch) => {
  // logger.log("token:",token)
  dispatch({ type: types.GET_HUMANIZED_CONTENT_HISTORY_REQUEST });
  return axios
    .get(`${API_KEY}get/humanized/data/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      // logger.log('getAllHumanizedContentHistory:', res);
      dispatch({
        type: types.GET_HUMANIZED_CONTENT_HISTORY_SUCCESS,
        payload: res?.data?.chat_data,
      });
      return res.data.chat_data;
    })
    .catch((err) => {
      // logger.log('getAllHumanizedContentHistory', err);
      dispatch({
        type: types.GET_HUMANIZED_CONTENT_HISTORY_FAILURE,
        payload: [],
      });
      throw err;
    });
};

// GET SINGLE CHAT ID HISTORY
// eslint-disable-next-line no-shadow
export const getSingleChatHistory = (token, id) => (dispatch) => {
  // logger.log("token:",token)

  dispatch({ type: types.GET_SINGLE_CHAT_HISTORY_REQUEST });

  return axios
    .get(`${API_KEY}get/chat/history_by_id?conversation_id=${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      // logger.log('getSingleChatHistory Response:', res.data);
      const transformedMessages = res.data.msg?.map((item) => {
        const userMessage = { isUser: true, text: item.question };
        const replyMessage = { isUser: false, text: item.answer };

        return [userMessage, replyMessage];
      });
      const formattedMessages = [].concat(...transformedMessages);
      dispatch({
        type: types.GET_SINGLE_CHAT_HISTORY_SUCCESS,
        payload: {
          messages: formattedMessages,
          conversationId: res.data.msg[0].conversation_id,
        },
      });
      return res;
    })
    .catch((err) => {
      // logger.error('getSingleChatHistory Error:', err);

      let errorMessage = 'An error occurred while fetching chat history.';

      if (err.response) {
        // The request was made, but the server responded with a non-2xx status code
        errorMessage = `Server responded with status ${err.response.status}.`;
        // logger.error('Server response data:', err.response.data);
      } else if (err.request) {
        // The request was made but no response was received
        errorMessage = 'No response received from the server.';
        // logger.error('Request details:', err.request);
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMessage = `Error setting up the request: ${err.message}`;
      }

      dispatch({
        type: types.GET_SINGLE_CHAT_HISTORY_FAILURE,
        payload: errorMessage,
      });
      throw err; // Rethrow the error for further handling if needed
    });
};
// eslint-disable-next-line no-shadow
export const deleteSingleChatHistory = (token, chatId) => (dispatch) => {
  dispatch({ type: types.DELETE_CHAT_HISTORY_REQUEST });
  return axios
    .delete(`${API_KEY}delete/chat/heading?chat_data_index=${chatId}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('getdeleteSingleChatHistoryResponse:', res);
      dispatch({ type: types.DELETE_CHAT_HISTORY_SUCCESS });
      // dispatch(getAllHumanizedContentHistory(token.access));
      return res;
    })
    .catch((err) => {
      // logger.log('getAllAIToolsError:', err);
      dispatch({ type: types.DELETE_CHAT_HISTORY_FAILURE });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// AI TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------
// Get all AI Assistant
export const getAllAITools = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { token } = payload;
  // logger.log('AI:checkingTheDataIsComingCorect:', token);
  dispatch({ type: types.GET_ALL_AI_ASSISTANT_REQUEST });
  return axios
    .get(`${API_KEY}ai_assistent/crud/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      // logger.log('getAllAIToolsResponse:', res.data);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('getAllAIToolsError:', err);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_FAILURE });
      return err;
    });
};

// Delete single/multiple AI Tools Files
export const deleteAIToolsRes = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { id, token } = payload;
  // logger.log('checkingTheDataIsComingCorrect:', id, token);

  // Convert id array to a JSON string
  const assistentId = JSON.stringify(id);
  // logger.log("isds:", assistentId)

  dispatch({ type: types.DELETE_AI_TOOLS_REQUEST });

  const options = {
    method: 'delete',
    url: `${API_KEY}ai_assistent/crud/?Assistent_id=${assistentId}`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  return axios
    .request(options)
    .then((res) => {
      // logger.log('deleteAIToolsResResponse:', res);
      dispatch({ type: types.DELETE_AI_TOOLS_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('deleteAIToolsResError:', err);
      dispatch({ type: types.DELETE_AI_TOOLS_FAILURE, error: err });
      return Promise.reject(err);
    });
};

// Reset File Reducer
export const resetFileReducer = () => (dispatch) => {
  dispatch({ type: types.RESET_FILE_REDUCER_REQUEST });
  return 'Logout Successful';
};
