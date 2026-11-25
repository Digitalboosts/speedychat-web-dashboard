// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';

import * as types from './actionType';
import { logger } from 'src/utils/logger';

// import {Dispatch} from 'redux';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
const token = localStorage.getItem('jwt_access_token');

// logger.log("TOken:",token)
// logger.log("API_KEY:",API_KEY)

export const setAuthToken = (token) => (dispatch) => {
  dispatch({ type: types.GOOGLE_LOGIN_REQUEST });

  return new Promise((resolve, reject) => {
    try {
      dispatch({
        type: types.GOOGLE_LOGIN_SUCCESS,
        payload: token,
      });
    } catch (error) {
      dispatch({ type: types.GOOGLE_LOGIN_FAILURE });
      reject(error);
    }
  });
};

//   GET PRIVACY POLICY CONTENT DETAILS
export const gtPrivacyPolicyContent = () => (dispatch) => {
  dispatch({ type: types.PRIVACY_CONTENT_REQUEST });

  return axios
    .get(`${API_KEY}get/pagecontent/?page_name=privacyPolicy`)
    .then((res) => {
      // logger.log("gtPrivacyPolicyContent:",res.data.data[0].content.items)
      dispatch({
        type: types.PRIVACY_CONTENT_SUCCESS,
        payload: res?.data.data[0].content.items,
      });
      return res;
    })
    .catch((err) => {
      dispatch({ type: types.PRIVACY_CONTENT_FAILURE });
      throw err;
    });
};

// getFreeToken
export const getFreeToken = (ENV_TYPE) => (dispatch) => {
  // logger.log("getFreeTokenENV_TYPE:", ENV_TYPE)

  dispatch({ type: types.GET_FREE_TOKEN_REQUEST });
  return axios
    .get(`${API_KEY}word/count/?source=${ENV_TYPE}`)
    .then((res) => {
      logger.log('getFreeTokenResponse:', res.data.data[0]);
      dispatch({ type: types.GET_FREE_TOKEN_SUCCESS, payload: res.data.data[0] });
      return res;
    })
    .catch((err) => {
      logger.log('getFreeTokenError:', err.response.data.error);
      dispatch({ type: types.GET_FREE_TOKEN_FAILURE });
      throw err;
    });
};

// emailVerificationRequest
export const emailVerificationRequest = (payload) => (dispatch) => {
  dispatch({ type: types.EMAIL_VERIFICATION_REQUEST });
  return axios
    .post(`${API_KEY}email/authentication/send/otp/`, payload)
    .then((res) => {
      // logger.log('emailVerificationRequestResponse:', res);
      if (res.status === 202) {
        dispatch({ type: types.REGISTER_SUCCESS, payload: res.data.token });
      } else {
        dispatch({ type: types.EMAIL_VERIFICATION_SUCCESS });
      }
      return res;
    })
    .catch((err) => {
      // logger.log('emailVerificationRequestError:', err.response.data.error);
      dispatch({ type: types.EMAIL_VERIFICATION_FAILURE, payload: err });
      throw err.response.data.error;
    });
};

// emailVerificationOtp
export const emailVerificationOtp = (payload) => (dispatch) => {
  dispatch({ type: types.EMAIL_VERIFICATION_OTP_REQUEST });
  return axios
    .post(`${API_KEY}email/authentication/with/otp/`, payload)
    .then((res) => {
      // logger.log('emailVerificationOtpResponse:', res.data);
      dispatch({ type: types.EMAIL_VERIFICATION_OTP_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('emailVerificationOtpError:', err.response.data.error);
      dispatch({ type: types.EMAIL_VERIFICATION_OTP_FAILURE });
      throw err;
    });
};

// updateReferralCode

export const updateReferralCode = (payload, token) => (dispatch) => {
  // logger.log('updateReferralCodePayload:', payload, token);
  dispatch({ type: types.UPDATE_REFERRAL_CODE_REQUEST });
  return axios
    .post(`${API_KEY}update/referralby/validate/`, payload, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('updateReferralCode:', res);
      dispatch({ type: types.UPDATE_REFERRAL_CODE_SUCCESS, payload: res.data });
      return res.data;
    })
    .catch((err) => {
      // logger.log('updateReferralCodeError:', err);
      dispatch({ type: types.UPDATE_REFERRAL_CODE_FAILURE, payload: err });
      throw err;
    });
};

// Register function
export const register = (payload) => (dispatch) => {
  // logger.log('regPayload:', payload);
  dispatch({ type: types.REGISTER_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}register/`,
    data: payload,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('register:', res);
      dispatch({ type: types.REGISTER_SUCCESS, payload: res.data.token });
      return res;
    })
    .catch((err) => {
      // logger.log('register error:', err);
      dispatch({ type: types.REGISTER_FAILURE, payload: err });
      throw err.response.data.error;
    });
};

// Login function
export const login = (payload) => (dispatch) => {
  // logger.log("login clicked", payload)
  dispatch({ type: types.LOGIN_REQUEST });
  return axios
    .post(`${API_KEY}login/`, payload)
    .then((res) => {
      // logger.log('userLoggedin:', res);
      dispatch({ type: types.LOGIN_SUCCESS, payload: res.data.token });
      return res;
    })
    .catch((err) => {
      // logger.log('loginError:', err.response.data.error);
      dispatch({ type: types.LOGIN_FAILURE, payload: err });
      throw err;
    });
};

// Access token from refresh token function
export const accessTokenFromRefresh = (payload) => (dispatch) => {
  // logger.log("inside the function:", payload)
  const refreshToken = {
    refresh_token: payload,
  };
  dispatch({ type: types.GET_ACCESS_TOKEN_REQUEST });
  return axios
    .post(`${API_KEY}refresh/to/access_token/`, refreshToken)
    .then((res) => {
      // logger.log('accessFromRefreshSuccess:', res.data);
      dispatch({ type: types.GET_ACCESS_TOKEN_SUCCESS, payload: res.data.token });
      return res.data.token;
    })
    .catch((err) => {
      // logger.log('accessFromRefreshError:', err.response);
      dispatch({ type: types.GET_ACCESS_TOKEN_FAILURE, payload: err });
      throw err;
    });
};

// Get User
export const getUser = (payload) => (dispatch) => {
  dispatch({ type: types.GET_PROFILE_REQUEST });
  return axios
    .get(`${API_KEY}profile/`, {
      headers: {
        Authorization: `Bearer ${payload}`,
      },
    })
    .then((res) => {
      // logger.log('userProfileDetails:', res);
      dispatch({ type: types.GET_PROFILE_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('getUsererror:', err);
      dispatch({ type: types.GET_PROFILE_FAILURE, payload: err });
      throw err;
    });
};

// Update profilepri
export const updateProfile = (payload) => (dispatch) => {
  const { formData, id, token } = payload;
  dispatch({ type: types.UPDATE_PROFILE_REQUEST });
  const options = {
    method: 'PUT',
    url: `${API_KEY}update/profile/${id}/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('update profile response:', res);
      dispatch({ type: types.UPDATE_PROFILE_SUCCESS, payload: res.data });
      return res.data;
    })
    .catch((err) => {
      // logger.log('update profile error:', err);
      dispatch({ type: types.UPDATE_PROFILE_FAILURE, payload: err });
      throw err;
    });
};

// Reset Password function
export const resetPassword = (payload) => (dispatch) => {
  dispatch({ type: types.RESET_PASSWORD_REQUEST });
  return axios
    .post(`${API_KEY}send_otp_for_reset_password/`, payload)
    .then((res) => {
      // logger.log('resetPassResponse:', res);
      dispatch({ type: types.RESET_PASSWORD_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('resetPassError:', err);
      dispatch({ type: types.RESET_PASSWORD_FAILURE });
      throw err;
    });
};

// Change Password
export const changePassword = (payload, token) => (dispatch) => {
  dispatch({ type: types.CHANGE_PASSWORD_REQUEST });
  return (
    axios
      .post(`${API_KEY}changepassword/`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      // .post(`${API_KEY}changepassword/`, payload)
      .then((res) => {
        // logger.log('ChangePassResponse:', res);
        dispatch({ type: types.CHANGE_PASSWORD_SUCCESS });
        return res;
      })
      .catch((err) => {
        // logger.log('ChangePassError:', err);
        dispatch({ type: types.CHANGE_PASSWORD_FAILURE });
        throw err;
      })
  );
};

// OTP code verification function
export const otpCodeVerification = (payload) => (dispatch) => {
  dispatch({ type: types.OTP_VERIFICATION_REQUEST });
  return axios
    .post(`${API_KEY}verify_otp/`, payload)
    .then((res) => {
      // logger.log('otpCodeVerificationResponse:', res);
      dispatch({ type: types.OTP_VERIFICATION_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('otpCodeVerificationError:', err);
      dispatch({ type: types.OTP_VERIFICATION_FAILURE });
      throw err;
    });
};

// Create new password
export const createNewPassword = (payload) => (dispatch) => {
  dispatch({ type: types.CREATE_NEW_PASSWORD_REQUEST });
  return axios
    .post(`${API_KEY}reset_password/`, payload)
    .then((res) => {
      // logger.log('createNewPasswordResponse:', res);
      dispatch({ type: types.CREATE_NEW_PASSWORD_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('createNewPasswordError:', err);
      dispatch({ type: types.CREATE_NEW_PASSWORD_FAILURE });
      throw err;
    });
};

// Logout
export const logoutAction = () => {
  return (dispatch) => {
    dispatch({ type: types.LOGOUT });
    return 'Logout Successful';
  };
};
// eslint-disable-next-line arrow-body-style
// export const logoutAction = (token) => {
//   return async dispatch => {
//     try {
//       // API call
//       const response = await axios.post(`${API_KEY}logout/`, {
//         refresh_token: token,
//       });

//       if (response.status <= 201) {
//         dispatch({type: types.LOGOUT});
//         return 'Logout Successful';
//         // eslint-disable-next-line no-else-return
//       } else {
//         // Handle unsuccessful logout
//         logger.error('Logout failed:', response.statusText);
//         return 'Logout Failed';
//       }
//     } catch (error) {
//       logger.error('Logout failed:', error);
//       return 'Logout Failed';
//     }
//   };
// };

//   WALLET TOPUP
export const topUpWallet = (topUpData, token) => (dispatch) => {
  dispatch({ type: types.TOP_UP_WALLET_REQUEST });
  return axios
    .post(`${API_KEY}wallettopup/`, topUpData, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('topup Wallet success:', res); // Fix payload here
      dispatch({ type: types.TOP_UP_WALLET_SUCCESS }); // Fix payload here
      return res; // Fix payload here
    })
    .catch((err) => {
      // logger.log('topup Wallet error:', err);
      dispatch({ type: types.TOP_UP_WALLET_FAILURE });
      throw err;
    });
};
//   GET WALLET BALANCE
export const walletBalance = (token) => (dispatch) => {
  dispatch({ type: types.GET_WALLET_BALANCE_REQUEST });

  return axios
    .get(`${API_KEY}currentbalance/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then((res) => {
      // logger.log('get wallet balance success:', res.data.amount);
      dispatch({
        type: types.GET_WALLET_BALANCE_SUCCESS,
        payload: res.data,
      }); // Assuming the balance is present in the response
      return res.data;
    })
    .catch((err) => {
      // logger.log('get wallet balance error:', err.response);
      dispatch({ type: types.GET_WALLET_BALANCE_FAILURE });
      throw err;
    });
};
//   GET FREE CREDIT BALANCE
export const freeCreditBalance = (token) => (dispatch) => {
  dispatch({ type: types.GET_FREE_WALLET_BALANCE_REQUEST });

  return axios
    .get(`${API_KEY}get/daily/credits/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then((res) => {
      // logger.log('get wallet balance success:', res.data.amount);
      dispatch({
        type: types.GET_FREE_WALLET_BALANCE_SUCCESS,
        payload: res.data.amount,
      }); // Assuming the balance is present in the response
      return res.data.balance;
    })
    .catch((err) => {
      // logger.log('get wallet balance error:', err);
      dispatch({ type: types.GET_FREE_WALLET_BALANCE_FAILURE });
      throw err;
    });
};

//   GET TRANSACTION HISTORY
export const walletTransactionHistory = (token) => (dispatch) => {
  dispatch({ type: types.GET_TOP_UP_TRANSACTIONS_REQUEST });

  return axios
    .get(`${API_KEY}wallet/transaction/history/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then((res) => {
      // logger.log('get wallet balance transaction success:', res);
      dispatch({
        type: types.GET_TOP_UP_TRANSACTIONS_SUCCESS,
        payload: res.data.transaction_history,
      }); // Assuming the balance is present in the response
      return res.data.balance;
    })
    .catch((err) => {
      // logger.log('get wallet balance transaction error:', err);
      dispatch({ type: types.GET_TOP_UP_TRANSACTIONS_FAILURE });
      throw err;
    });
};

//   GET AD DETAILS
export const adDetails =
  (
    token,
    country,
    ads_placement
    // latitude: any,
    // longitude: any,
  ) =>
  (dispatch) => {
    dispatch({ type: types.GET_AD_DETAILS_REQUEST });

    return axios
      .get(`${API_KEY}get/ads/template/?country=${country}&ads_placement=${ads_placement}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        // logger.log('get ad details:', res);
        dispatch({
          type: types.GET_AD_DETAILS_SUCCESS,
          payload: {
            data: res.data.data,
            key: res.data.data[0].ads_placement,
          },
        });
        return res.data;
      })
      .catch((err) => {
        // logger.error('get ad details error:', err);
        dispatch({ type: types.GET_AD_DETAILS_FAILURE });
        throw err;
      });
  };

//  GET SCRATCH CARD
export const getScratchCard = (token) => (dispatch) => {
  dispatch({ type: types.GET_SCRATCH_CARD_REQUEST });

  return axios
    .get(`${API_KEY}get/scratch/card/`, {
      headers: {
        Authorization: `Bearer ${token?.access}`,
      },
    })
    .then((res) => {
      // logger.log('getScratchCardResponse:', res);
      // logger.log('getScratchCardResponse:', typeof res.data.data);
      dispatch({
        type: types.GET_SCRATCH_CARD_SUCCESS,
        payload: res?.data?.data,
      });
      return res?.data;
    })
    .catch((err) => {
      // logger.log('getScratchCardError:', err);
      dispatch({ type: types.GET_SCRATCH_CARD_FAILURE });
      throw err;
    });
};

// POST SCRATCH CARD SCRATCHED
export const postScratchCardScratched = (payload) => (dispatch) => {
  dispatch({ type: types.POST_SCRATCH_CARD_SCRATCHED_REQUEST });
  const options = {
    method: 'PUT',
    url: `${API_KEY}update/scratch/card/status/?card_id=${payload}`,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('postScratchCardScratchedResponse:', res);
      dispatch({ type: types.POST_SCRATCH_CARD_SCRATCHED_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('postScratchCardScratchedError:', err);
      dispatch({ type: types.POST_SCRATCH_CARD_SCRATCHED_FAILURE });
      throw err;
    });
};

// POST SCRATCH CARD REDEEM
export const postScratchCardRedeem = (payload) => (dispatch) => {
  dispatch({ type: types.POST_SCRATCH_CARD_REDEEM_REQUEST });
  const options = {
    method: 'PUT',
    url: `${API_KEY}redeem/scratch/card/?card_id=${payload}`,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('reedemResponse:', res);
      dispatch({ type: types.POST_SCRATCH_CARD_REDEEM_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('redeemError :', err);
      dispatch({ type: types.POST_SCRATCH_CARD_REDEEM_FAILURE });
      throw err;
    });
};

//   GET ALL MESSAGE
export const getAllMessage = (token) => (dispatch) => {
  // logger.log("token",token)
  dispatch({ type: types.GET_ALL_MESSAGE_REQUEST });

  return axios
    .get(`${API_KEY}get/all/message/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      // logger.log('getAllMessage', res);
      dispatch({
        type: types.GET_ALL_MESSAGE_SUCCESS,
        payload: res.data.data,
      });
      return res;
    })
    .catch((err) => {
      // logger.error('getAllMessage error:', err);
      dispatch({ type: types.GET_ALL_MESSAGE_FAILURE });
      throw err;
    });
};

export const gtAboutUsContent = (token) => (dispatch) => {
  dispatch({ type: types.ABOUT_CONTENT_REQUEST });

  return axios
    .get(`${API_KEY}get/pagecontent/?page_name=aboutus`, {})
    .then((res) => {
      // logger.log("gtAboutUsContent:", res);
      dispatch({
        type: types.ABOUT_CONTENT_SUCCESS,
        payload: res.data,
      });
      return res;
    })
    .catch((err) => {
      dispatch({ type: types.ABOUT_CONTENT_FAILURE });
      throw err;
    });
};

// export const deleteFeedbackData = (formValues, access_token) => dispatch => {
//   dispatch({ type: types.DELETE_FEEDBACK_DATA_REQUEST });
//   return axios
//     .post(`${API_KEY}create/delete_feedback/data/`, JSON.stringify(formValues), {
//       headers: {
//         Authorization: `Bearer ${access_token}`,
//       },
//     })
//     .then(res => {
//       // logger.log('topup Wallet success:', res); // Fix payload here
//       dispatch({type: types.DELETE_FEEDBACK_DATA_SUCCESS}); // Fix payload here
//       return res; // Fix payload here
//     })
//     .catch(err => {
//       logger.log('topup Wallet error:', err);
//       dispatch({type: types.DELETE_FEEDBACK_DATA_FAILURE});
//       throw err;
//     });
// };

export const deleteFeedbackData = (formValues, access_token) => async (dispatch) => {
  dispatch({ type: types.DELETE_FEEDBACK_DATA_REQUEST });

  try {
    const response = await axios.post(
      `${API_KEY}create/delete_feedback/data/`,
      JSON.stringify(formValues),
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
          'Content-Type': 'application/json', // Make sure to include the content-type header
        },
      }
    );

    dispatch({ type: types.DELETE_FEEDBACK_DATA_SUCCESS, payload: response.data });
    return response.data;
  } catch (error) {
    // logger.error('Delete Feedback Data error:', error);
    dispatch({ type: types.DELETE_FEEDBACK_DATA_FAILURE, error });
    throw error;
  }
};

export const deleteAccount = (access_token) => async (dispatch) => {
  // dispatch({ type: types.DELETE_FEEDBACK_DATA_REQUEST });

  try {
    const response = await axios.delete(`${API_KEY}user/delete/`, {
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'application/json', // Make sure to include the content-type header
      },
    });

    // dispatch({ type: types.DELETE_FEEDBACK_DATA_SUCCESS, payload: response.data });
    // logger.log("deleteaccount",response.data)
    return response.data;
  } catch (error) {
    // logger.error('Delete Account error:', error);
    // dispatch({ type: types.DELETE_FEEDBACK_DATA_FAILURE, error });
    throw error;
  }
};

export const postAllNotification = (payload, token) => (dispatch) => {
  // const { title, body } = payload;
  dispatch({ type: types.POST_ALL_NOTIFICATION_REQUEST });
  return axios
    .post(`${API_KEY}notification/`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    .then((res) => {
      // logger.log("postAllNotification:", res);
      dispatch({ type: types.POST_ALL_NOTIFICATION_SUCCESS });
      getAllNotification(token);
      return res;
    })
    .catch((err) => {
      dispatch({ type: types.POST_ALL_NOTIFICATION_FAILURE });
      return err;
    });
};

export const getAllNotification = (token) => (dispatch) => {
  dispatch({ type: types.GET_ALL_NOTIFICATION_REQUEST });

  return axios
    .get(`${API_KEY}notification/`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
        'Content-Type': 'application/json',
      },
    })
    .then((res) => {
      // logger.log("getAllNotification:", res);
      dispatch({
        type: types.GET_ALL_NOTIFICATION_SUCCESS,
        payload: res.data?.data,
      });
      return res;
    })
    .catch((err) => {
      dispatch({ type: types.GET_ALL_NOTIFICATION_FAILURE });
      return err;
    });
};

// GET ALL PRICING
export const getAllPricing = (token) => (dispatch) => {
  dispatch({ type: types.GET_ALL_PRICING_REQUEST });

  return axios
    .get(`${API_KEY}get/all/plans/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    .then((res) => {
      // logger.log('getAllPricingResponse:', res);
      dispatch({
        type: types.GET_ALL_PRICING_SUCCESS,
        payload: res.data,
      });
      return res;
    })
    .catch((err) => {
      // logger.log('getAllPricingError:', err);
      dispatch({ type: types.GET_ALL_PRICING_FAILURE });
      return err;
    });
};

// GET ACTIVE SUBSCRIPTION
export const getActiveSubscription = (token) => (dispatch) => {
  dispatch({ type: types.GET_ACTIVE_SUBSCRIPTION_REQUEST });
  logger.log("token:",token)
  return axios
    .get(`${API_KEY}subscriber/status/`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
    .then((res) => {
      logger.log('getActiveSubscriptionResponse:', res);
      dispatch({
        type: types.GET_ACTIVE_SUBSCRIPTION_SUCCESS,
        payload: res.data,
      });
      return res;
    })
    .catch((err) => {
      logger.log('getActiveSubscriptionError:', err);
      dispatch({ type: types.GET_ACTIVE_SUBSCRIPTION_FAILURE });
      return err;
    });
};
