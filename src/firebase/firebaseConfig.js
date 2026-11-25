import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import {getAnalytics} from "firebase/analytics";
import { logger } from 'src/utils/logger';
const firebaseConfig = {
  apiKey: "AIzaSyB9WzknHlcw3ofFc0L08ESHZxOkCKnNE4M",
  authDomain: "expedicherat32-e94497c.firebaseapp.com",
  projectId: "expedichat-e997c",
  storageBucket: "expedichat-e997c.appspot.com",
  messagingSenderId: "703622964613",
  appId: "1:703622964613:android:3cb5183fd7faa2adf9d0ec",
};
// const firebaseConfig = {
//   apiKey: "AIzaSyD0EDEfF--xLLTmtLUFLbeVshI-eEYrZvc",
//   authDomain: "reactnativeappproject-4b9ae.firebaseapp.com",
//   projectId: "reactnativeappproject-4b9ae",
//   storageBucket: "reactnativeappproject-4b9ae.appspot.com",
//   messagingSenderId: "178301835097",
//   appId: "1:178301835097:web:55f34164b37b156e06de48",
//   // measurementId: "G-BX8SPK1GPG"
// };
// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Cloud Messaging
const analytics = getAnalytics(app);
// logger.log("analytics", analytics);
const messaging = getMessaging(app);
// logger.log("messaging", messaging);    
export { messaging, getToken, onMessage };