import { paths } from 'src/routes/paths';

import axios from 'src/utils/axios';

import { STORAGE_KEY } from './constant';
import { store } from 'src/redux/store';
import { accessTokenFromRefresh, logoutAction } from 'src/redux/authReducer/action';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function jwtDecode(token) {
  try {
    if (!token) return null;
    // logger.log('check token:', token);
    const parts = token.split('.');
    if (parts.length < 2) {
      throw new Error('Invalid token!');
    }

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(base64));
    // logger.log('decoded:', decoded);
    return decoded;
  } catch (error) {
    // logger.error('Error decoding token:', error);
    throw error;
  }
}

// ----------------------------------------------------------------------

export function isValidToken(accessToken) {
  if (!accessToken) {
    return false;
  }

  try {
    const decoded = jwtDecode(accessToken);

    if (!decoded || !('exp' in decoded)) {
      return false;
    }

    const currentTime = Date.now() / 1000;

    return decoded.exp > currentTime;
  } catch (error) {
    // logger.error('Error during token validation:', error);
    return false;
  }
}

// ----------------------------------------------------------------------

export function tokenExpired(exp) {
  const currentTime = Date.now();
  const timeLeft = exp * 1000 - currentTime;
  setTimeout(async () => {
    try {
      // Get the current state and refresh token
      const state = store.getState();
      const refreshToken = state.AuthReducer.token?.refresh;
      // logger.log('refreshToken:', refreshToken);
      if (refreshToken) {
        // Get new access token using the refresh token
        try {
          const newAccessToken = await store.dispatch(accessTokenFromRefresh(refreshToken));
          // Update the access token in local storage
          setLocal(newAccessToken.access);
        } catch (error) {
          logger.error('Error refreshing token:', error);
          dispatch(logoutAction());
        }
        // logger.log('New access token obtained:', newAccessToken);
      } else {
        // logger.error('Refresh token is not available.');
        // Handle the case where the refresh token is not available, if needed
      }
    } catch (error) {
      // logger.error('Error while refreshing token:', error);
      // Optional: Add logic here if you want to handle the case when refreshing fails
    }
  }, timeLeft);
}

// ----------------------------------------------------------------------

export async function setLocal(accessToken) {
  try {
    if (accessToken) {
      localStorage.setItem(STORAGE_KEY, accessToken);

      axios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      const decodedToken = jwtDecode(accessToken); // ~3 days by minimals server
      // logger.log('decodedToken:', decodedToken);

      if (decodedToken && 'exp' in decodedToken) {
        tokenExpired(decodedToken.exp);
      } else {
        throw new Error('Invalid access token!');
      }
    } else {
      localStorage.removeItem(STORAGE_KEY);
      delete axios.defaults.headers.common.Authorization;
    }
  } catch (error) {
    // logger.error('Error during set session:', error);
    throw error;
  }
}
