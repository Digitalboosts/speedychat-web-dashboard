import axios, { endpoints } from 'src/utils/axios';

import { setLocal } from './utils';
import { STORAGE_KEY } from './constant';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

/** **************************************
 * Sign in
 *************************************** */
export const signInWithPassword = async ({ email, password }) => {
  try {
    const params = { email, password };

    const res = await axios.post(`${API_KEY}${endpoints.auth.signIn}`,
      params,
      {
        headers: {
              'Content-Type': 'application/json',
            },
      }
    );

    // logger.log("res", res.data.token.access)

    const accessToken  = res.data.token.access;
    // logger.log("accessToken", accessToken)
    if (!accessToken) {
      throw new Error('Access token not found in response');
    }

    setLocal(accessToken);
  } catch (error) {
    // logger.error('Error during sign in:', error);
    throw error;
  }
};

/** **************************************
 * Sign up
 *************************************** */
export const signUp = async (formData) => {
  try {
    const res = await axios.post(`${API_KEY}${endpoints.auth.signUp}`,
      formData
    );
    // logger.log("emailsignUp",res)
    const accessToken = res.data.token.access;

    if (!accessToken) {
      throw new Error('Access token not found in response');
    }

    localStorage.setItem(STORAGE_KEY, accessToken);
    return res
  } catch (error) {
    // logger.error('Error during sign up:', error);
    throw error;
  }
};
 
/** **************************************
 * Sign out
 *************************************** */
export const signOut = async () => {
  try {
    await setLocal(null);
  } catch (error) {
    // logger.error('Error during sign out:', error);
    throw error;
  }
};

export const sendOtp = async ({email}) => {
  try {
    const params = { email };
    // logger.log("email_sendOtp", email)

    const response = await axios.post(`${API_KEY}${endpoints.auth.sendOtp}`,
    params,
    {
      headers: {
            'Content-Type': 'application/json',
          },
    }
    );
    // logger.log("sendOtpres", response)
    return response
  }
  catch (error) {
    // logger.error('Error during send otp:', error);
    throw error;
  }
} 


export const verifyOtp = async ({email, otp}) => {
  try {
    const params = { email, otp};
    // logger.log("email_sendOtp", params)

    const response = await axios.post(`${API_KEY}${endpoints.auth.verifyOtp}`,
    params,
    {
      headers: {
            'Content-Type': 'application/json',
          },
    }
    );
    // logger.log("sendOtpres", response)
    return response
  }
  catch (error) {
    // logger.error('Error during send otp:', error);
    throw error;
  }
} 

      
