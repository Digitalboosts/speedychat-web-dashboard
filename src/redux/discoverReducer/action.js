// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';
import * as types from './actionType';
import { logger } from 'src/utils/logger';

// import {Dispatch} from 'redux';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

export const getDiscoverData = (limit,newLimit, token) => (dispatch) => {
//   logger.log('discover token:', token);
  dispatch({ type: types.ALL_DISCOVER_DATA_REQUEST });
  return axios
    .get(`${API_KEY}get/aishorts/news/?limit=${limit}&finallimit=${newLimit}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      logger.log('getDiscoverDataResponse:', res);
      dispatch({ type: types.ALL_DISCOVER_DATA_SUCCESS, payload: res?.data?.data });
      return res;
    })
    .catch((err) => {
    //   logger.log('getDiscoverDataError:', err);
      dispatch({ type: types.ALL_DISCOVER_DATA_FAILURE });
      throw err;
    });
};

export const getDiscoverBookmarkData = (token) => (dispatch) => {
    // logger.log('RABI TOKEN:', token);
  dispatch({ type: types.ALL_DATA_DISCOVER_BOOKMARK_REQUEST });
  return axios
    .get(`${API_KEY}get/likes/favourate/data/?version=16`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
    //   logger.log('getDiscoverBookmarkDataResponse:', res);
      dispatch({ type: types.ALL_DATA_DISCOVER_BOOKMARK_SUCCESS, payload: res?.data?.data });
      return res;
    })
    .catch((err) => {
      logger.log('getDiscoverBookmarkDataError:', err);
      dispatch({ type: types.ALL_DATA_DISCOVER_BOOKMARK_FAILURE });
      throw err;
    });
};

export const resetDiscoverData = () => (dispatch) => {
  dispatch({ type: types.RESET_DISCOVER_DATA });
};

export const addDiscoverBookmark = (article) => ({
  type: types.ADD_DISCOVER_BOOKMARK,
  payload: article,
});
