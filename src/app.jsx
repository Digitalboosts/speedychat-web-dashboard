import 'src/global.css';

// ----------------------------------------------------------------------
import { useEffect, useState } from 'react';
import { Router } from 'src/routes/sections';
import packageJson from '../package.json';

import { useScrollToTop } from 'src/hooks/use-scroll-to-top';

import { CONFIG } from 'src/config-global';
import { LocalizationProvider } from 'src/locales';
import { I18nProvider } from 'src/locales/i18n-provider';
import { ThemeProvider } from 'src/theme/theme-provider';
import { Snackbar } from 'src/components/snackbar';
import { ProgressBar } from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';

import { CheckoutProvider } from 'src/sections/checkout/context';
import ReactPixel from 'react-facebook-pixel';

import { AuthProvider as JwtAuthProvider } from 'src/auth/context/jwt';
import { AuthProvider as Auth0AuthProvider } from 'src/auth/context/auth0';
import { AuthProvider as AmplifyAuthProvider } from 'src/auth/context/amplify';
import { AuthProvider as SupabaseAuthProvider } from 'src/auth/context/supabase';
import { AuthProvider as FirebaseAuthProvider } from 'src/auth/context/firebase';
import { messaging, getToken, onMessage } from '../src/firebase/firebaseConfig';
import axios from 'axios';
import {
  adDetails,
  getAllMessage,
  getAllPricing,
  getFreeToken,
  postAllNotification,
} from './redux/authReducer/action';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { getDiscoverData } from './redux/discoverReducer/action';
import { getAllTemp, getMagicWriteLimit } from './redux/aiToolsReducer/action';
import { Box } from '@mui/material';
import { SocialReferralModal } from 'src/components/socialReferralModal/socialReferralModal';
import { getAllAiModels } from './redux/aiAssistantReducer/action';
import { setLocal } from 'src/auth/context/jwt';
import { logger } from './utils/logger';
import { persistor } from './redux/store';
const VITE_VAP_ID_KEY = import.meta.env.VITE_VAP_ID_KEY;
const ENV_TYPE = import.meta.env.VITE_ENV_TYPE;
const API_KEY = import.meta.env.VITE_API_BASE_URL;

// ----------------------------------------------------------------------

const AuthProvider =
  (CONFIG.auth.method === 'amplify' && AmplifyAuthProvider) ||
  (CONFIG.auth.method === 'firebase' && FirebaseAuthProvider) ||
  (CONFIG.auth.method === 'supabase' && SupabaseAuthProvider) ||
  (CONFIG.auth.method === 'auth0' && Auth0AuthProvider) ||
  JwtAuthProvider;

export default function App() {
  // logger.log('AuthProvider:', AuthProvider);
  useScrollToTop();
  const dispatch = useDispatch();
  const { isAuth, token, freeToken, activeSubscription } = useSelector(
    (store) => store.AuthReducer
  );
  // ✅ Referral Modal state
  const [showReferralModal, setShowReferralModal] = useState(null);

  useEffect(() => {
    if (isAuth) {
      setLocal(token?.access);
    }
  }, []);

  useEffect(() => {
    if (isAuth) {
      const isRegister = localStorage.getItem('isRegister');
      if (isRegister == 'false') {
        setShowReferralModal(true);
      }
    }
  }, [isAuth, showReferralModal]);

  // Fetch app version
  useEffect(() => {
    const fetchAppVersion = async () => {
      try {
        const response = await axios.get(`${API_KEY}get/app/version/`);
        const { web_version } = response.data.data[0];
        if (web_version !== packageJson.version) {
          logger.log("version mismatch", packageJson.version);
          if (typeof window !== 'undefined') {
            logger.log("🧹 Clearing persisted state...");

            // Stop persistor to prevent new writes while clearing
            persistor.pause();

            // Wait for purge to finish before clearing manually
            await persistor.purge();

            // Then clear all storages
            localStorage.clear();
            sessionStorage.clear();
            logger.log("✅ Cleared storage completely");

            document.cookie.split(";").forEach((cookie) => {
              const eqPos = cookie.indexOf("=");
              const name =
                eqPos > -1 ? cookie.substr(0, eqPos) : cookie.trim();
              document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
            });

            // Clear Cache Storage (used by PWAs, service workers)
            if ("caches" in window) {
              const cacheNames = await caches.keys();
              await Promise.all(cacheNames.map((name) => caches.delete(name)));
              logger.log("🧱 Cleared all Cache Storage entries");
            }
            logger.log("localStorage now:", { ...localStorage });
            logger.log("sessionStorage now:", { ...sessionStorage });
          }

        }
        logger.log('App version:', web_version);
      } catch (error) {
        logger.error('Error fetching app version:', error);
      }
    };

    fetchAppVersion();
  }, []);


  const handleClose = () => {
    localStorage.removeItem('isRegister');
    setShowReferralModal(false);
  };

  useEffect(() => {
    // logger.log('Icliked');
    const fetchFreeToken = async () => {
      try {
        const tokenResponse = await dispatch(getFreeToken(ENV_TYPE));
        const tokenData = tokenResponse?.data?.data?.[0];

        // Construct the freeToken string from the response
        const freeToken = tokenData
          ? `${tokenData.tt}${tokenData.msg}${tokenData.tool_name}${tokenData.status}${tokenData.ct}${tokenData.wd}`
          : ''; // Fallback to empty string if data is not available

        // logger.log('getToken:', freeToken);

        // Proceed only if freeToken is not empty
        if (freeToken != '') {
          await dispatch(getAllMessage(isAuth ? token.access : freeToken));
          await dispatch(getMagicWriteLimit(isAuth ? token.access : freeToken));
          await dispatch(getAllPricing(isAuth ? token.access : freeToken));
          await dispatch(adDetails(isAuth ? token.access : freeToken, 'india', 'home_slider'));
          await dispatch(adDetails(isAuth ? token.access : freeToken, 'india', 'download_slider'));
          // logger.log('email sign_up logged');
          const pptPayload = {
            token: freeToken,
            key: 'ppt',
          };

          dispatch(getAllTemp(pptPayload));
          dispatch(getAllAiModels(isAuth ? token.access : freeToken));
        } else {
          // logger.error('Invalid freeToken');
        }
      } catch (error) {
        // logger.error('Error fetching token or messages:', error);
      }
    };

    fetchFreeToken();
  }, [isAuth]);

  useEffect(() => {
    // Request permission for notifications
    const requestPermission = async () => {
      try {
        await Notification.requestPermission();
        const tokens = await getToken(messaging, {
          vapidKey: VITE_VAP_ID_KEY,
        });
        // logger.log('Token:', tokens);
      } catch (error) {
        // logger.error('Unable to get permission to notify.', error);
      }
    };
    requestPermission();
    // Handle incoming messages
    onMessage(messaging, (payload) => {
      // logger.log('Message_received. ', payload);
      const { title, body } = payload.notification;
      const Payload = {
        title: title,
        body: body,
      };
      const response = dispatch(postAllNotification(Payload, token.access));
    });

    const options = {
      autoConfig: true, // set pixel's autoConfig. More info: https://developers.facebook.com/docs/facebook-pixel/advanced/
      debug: false, // enable logs
    };
    const responsePixel = ReactPixel.init('515707490875690', options);
    // logger.log('PixelRes:', responsePixel);
    // Optionally track a page view event
    ReactPixel.pageView(); // This will track the initial page load
  }, []);

  return (
    <I18nProvider>
      <LocalizationProvider>
        <GoogleOAuthProvider clientId="703622964613-sico66evt50v51u0oqjksui546j9bdn9.apps.googleusercontent.com">
          <AuthProvider>
            <SettingsProvider settings={defaultSettings}>
              <ThemeProvider>
                <MotionLazy>
                  <CheckoutProvider>
                    {/* ✅ SocialReferralModal shown conditionally */}

                    <SocialReferralModal
                      showReferralModal={showReferralModal}
                      handleClose={handleClose}
                    />

                    <Snackbar />
                    <ProgressBar />
                    <SettingsDrawer />
                    <Router />
                  </CheckoutProvider>
                </MotionLazy>
              </ThemeProvider>
            </SettingsProvider>
          </AuthProvider>
        </GoogleOAuthProvider>
      </LocalizationProvider>
    </I18nProvider>
  );
}
