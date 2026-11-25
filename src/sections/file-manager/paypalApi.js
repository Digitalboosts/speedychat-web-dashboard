import axios from 'axios';
import base64 from 'base-64';
import { logger } from 'src/utils/logger';


const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
const secretKey = import.meta.env.VITE_PAYPAL_SITEKEY;
const baseUrl = import.meta.env.VITE_PYAPAL_BASE_URL;

const generateToken = async () => {
  // logger.log("check:",clientId,secretKey,baseUrl);
  const headers = {
    'Content-Type': 'application/x-www-form-urlencoded',
    Authorization: 'Basic ' + base64.encode(`${clientId}:${secretKey}`),
  };

  const data = 'grant_type=client_credentials';

  try {
    const response = await axios.post(`${baseUrl}/v1/oauth2/token`, data, { headers });
    if (response.data.access_token) {
      return response.data.access_token;
    }
    throw new Error('Failed to get access token');
  } catch (error) {
    // logger.error('Error generating token:', error);
    throw error;
  }
};

const createOrder = async (paypalToken , totalPayableAmount) => {
  const orderDetail = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        amount: {
          currency_code: 'USD',
          value: totalPayableAmount.toString(), // Ensure this is set correctly
        },
      },
    ],
    application_context: {
      return_url: 'https://app.speedychat.io/user-profile',
      // return_url: 'http://localhost:3030/user-profile',
      cancel_url: 'https://app.speedychat.io/user-profile',
    },
  };

  try {
    const response = await axios.post(`${baseUrl}/v2/checkout/orders`, orderDetail, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${paypalToken}`,
      },
    });
    if (response.data && response.data.links) {
      return response.data;
    }
    throw new Error('Failed to create order');
  } catch (error) {
    // logger.error('Error creating order:', error);
    throw error;
  }
};

// const capturePayment = async (id, token) => {
//   try {
//     const response = await fetch(`${baseUrl}/v2/checkout/orders/${id}/capture`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     const result = await response.json();
//     logger.log("result:",result);
//     if (result?.status === 'COMPLETED') {
//       return result;
//     }
//     throw new Error('Payment not completed');
//   } catch (error) {
//     logger.error('Error capturing payment:', error);
//     throw error;
//   }
// };
const capturePayment = (token, paypalToken) => {
  // logger.log('capturing payment:', token, paypalToken);
  const requestOptions = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${paypalToken}`,
    },
  };

  return fetch(baseUrl + `/v2/checkout/orders/${token}/capture`, requestOptions)
    .then(response => response.json())
    .then(result => {
      // logger.log('result:', result);
      if (result?.status === 'COMPLETED') {
        return result;
      }
    })
    .catch(error => {
      // logger.error('Error capturing payment:', error);
      throw error;
    });
};

export default {
  generateToken,
  createOrder,
  capturePayment,
};
