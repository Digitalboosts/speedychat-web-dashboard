// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';

import * as types from './actionType';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

// -------------------------------------------------------------------------------------------------------------------------------------
// AI TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------
// Get all AI Assistant

export const createAiContent = (payload, apiEndPoint, token) => (dispatch) => {
  // logger.log('checkingTHeDataIsComingCorect:', payload, apiEndPoint);
  dispatch({ type: types.CREATE_AI_CONTENT_REQUEST });
  return axios
    .post(`${API_KEY}${apiEndPoint}`, payload, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('createAiContentRes:', res);
      dispatch({ type: types.CREATE_AI_CONTENT_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch((err) => {
      // logger.log('createAiContentError:', err);
      dispatch({ type: types.CREATE_AI_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// Save AI Assistant
export const saveAiContent = (payload, token) => (dispatch) => {
  // logger.log('checkingTHeDataIsComingCorect:', payload);
  dispatch({ type: types.SAVE_AI_CONTENT_REQUEST });
  return axios
    .put(`${API_KEY}update/ai/response/`, payload, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('saveAiContentRes:', res);
      dispatch({ type: types.SAVE_AI_CONTENT_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('saveAiContentError:', err);
      dispatch({ type: types.SAVE_AI_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// Get all AI Assistant
export const getAllAITools = (token) => (dispatch) => {
  dispatch({ type: types.GET_ALL_AI_ASSISTANT_REQUEST });
  return axios
    .get(`${API_KEY}ai_assistent/crud/`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('getAllAIToolsResponse:', res.data.data);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_SUCCESS, payload: res.data.data });
      return res.data.data;
    })
    .catch((err) => {
      // logger.log('getAllAIToolsError:', err);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_FAILURE });
      return err;
    });
};

// Delete single/multiple AI Tools Files
export const deletePaidToolsRes = (payload, token) => (dispatch) => {
  const { finaldata, name } = payload;
  logger.log('checkingTheDataIsComingCorrect:', finaldata, name);
  const ids = Array.isArray(finaldata) ? finaldata.join(',') : finaldata;
  logger.log("ids:", ids);
  dispatch({ type: types.DELETE_PAID_TOOLS_REQUEST });
  const urls =
    name === 'ai-assistant'
      ? `${API_KEY}ai_assistent/crud/?Assistent_id=${ids}`
      : `${API_KEY}delete/tools/data/?tools_data_id=${ids}&filetype=${name}`;
  logger.log("Delete URL:", urls);
  const options = {
    method: 'delete',
    url: urls,
    headers: {
      Authorization: `Bearer ${token.access}`,
    },
  };

  return axios
    .request(options)
    .then((res) => {
      logger.log('deleteAIToolsResResponse:', res);
      dispatch({ type: types.DELETE_PAID_TOOLS_SUCCESS });
      return res;
    })
    .catch((err) => {
      logger.log('deleteAIToolsResError:', err);
      dispatch({ type: types.DELETE_PAID_TOOLS_FAILURE, error: err });
      return err;
    });
};
// Reset File Reducer
export const resetFileReducer = () => (dispatch) => {
  dispatch({ type: types.RESET_FILE_REDUCER_REQUEST });
  return 'Logout Successful';
};

// GET ALL AI MODELS
export const getAllAiModels = (token) => (dispatch) => {
  dispatch({ type: types.GET_ALL_AI_MODELS_REQUEST });
  return axios
    .get(`${API_KEY}get/ai/models/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      logger.log('getAllAiModelsResponse:', res.data);
      dispatch({ type: types.GET_ALL_AI_MODELS_SUCCESS, payload: res.data.modelList });
      return res.data;
    })
    .catch((err) => {
      logger.log('getAllAiModelsError:', err);
      dispatch({ type: types.GET_ALL_AI_MODELS_FAILURE });
      return err;
    });
};
