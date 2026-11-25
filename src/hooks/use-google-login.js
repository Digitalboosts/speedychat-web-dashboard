import { useGoogleLogin } from '@react-oauth/google';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import {
  getAllMessage,
  getUser,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { getAllTemp } from 'src/redux/aiToolsReducer/action';
import { useRouter } from 'src/routes/hooks';
import { useAuthContext } from 'src/auth/hooks';
import { googleLogout } from '@react-oauth/google';
import axios from 'axios';
import {
  getAllChatHistory,
  getAllHumanizedContentHistory,
  getRemainingChatLimit,
  updateRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';
import { toast } from 'sonner';
import { getAllAiModels } from 'src/redux/aiAssistantReducer/action';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

const useGoogleAuth = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { checkUserSession } = useAuthContext();
  // logger.log('googlePassword: ' + googlePassword);
  const { remainingChatLimit } = useSelector((store) => store.AiChatReducer);

  const [user, setUser] = useState({});
  googleLogout();

  const signInWithGoogle = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      try {
        // logger.log(`codeResponse:`, codeResponse);
        // logger.log(`API_KEY:`, API_KEY);
        const googleToken = codeResponse.access_token;

        const url = `${API_KEY}social/media/login/`;
        const body = {
          google_access_token: googleToken,
        };

        try {
          const response = await axios.post(url, body, {
            headers: {
              'Content-Type': 'application/json',
            },
          });

          // logger.log('token response:', response);

          if (response.status <= 201) {
            localStorage.setItem('isRegister', response?.data?.is_registered);
            toast.success(response.data.msg);

            // logger.log('token response:', response);
            const newTokenGetFromGoogle = response.data.token.access;
            dispatch({ type: 'GOOGLE_LOGIN_SUCCESS', payload: response.data.token });
            const pptPayload = {
              token: newTokenGetFromGoogle,
              key: 'ppt',
            };

            dispatch(getUser(newTokenGetFromGoogle));
            dispatch(getAllChatHistory(newTokenGetFromGoogle));
            // dispatch(getAllHumanizedContentHistory(newTokenGetFromGoogle));
            dispatch(getAllMessage(newTokenGetFromGoogle));
            dispatch(walletBalance(newTokenGetFromGoogle));
            dispatch(walletTransactionHistory(newTokenGetFromGoogle));
            dispatch(getAllTemp(pptPayload));
            dispatch(getAllAiModels(newTokenGetFromGoogle));

            dispatch(getRemainingChatLimit(newTokenGetFromGoogle));
            const dailyFreeChatLimit = localStorage.getItem('dailyMessagesLeft');
            if (remainingChatLimit?.user_limit?.used_free_limit != dailyFreeChatLimit) {
              const postFreeLimitPayload = {
                free_limit: +dailyFreeChatLimit,
              };

              dispatch(updateRemainingChatLimit(postFreeLimitPayload, newTokenGetFromGoogle));
            }
            localStorage.setItem('jwt_access_token', newTokenGetFromGoogle);
            await checkUserSession?.();
          }
        } catch (error) {
          toast.error('Login Failed');
          // logger.error('Error:', error);
        }
      } catch (err) {
        toast.error('Login Failed');
        // logger.error('register error:', err);
      }
    },
    // onError: (error) => logger.log('Login Failed:', error),
  });

  return { signInWithGoogle, user };
};

export default useGoogleAuth;
