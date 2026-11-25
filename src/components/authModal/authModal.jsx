import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  TextField,
  InputAdornment,
} from '@mui/material';
import authModalPic from '../../assets/image/authModalPic.webp';
import { Iconify } from '../iconify';
import { CloseIcon } from 'yet-another-react-lightbox';
import {
  emailVerificationOtp,
  emailVerificationRequest,
  getActiveSubscription,
  getAllMessage,
  getUser,
  gtAboutUsContent,
  gtPrivacyPolicyContent,
  register,
  walletBalance,
  walletTransactionHistory,
} from 'src/redux/authReducer/action';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import { getAllTemp } from 'src/redux/aiToolsReducer/action';
import { toast } from 'sonner';
import { LoadingButton } from '@mui/lab';
import { Link } from 'react-router-dom';
import useGoogleAuth from 'src/hooks/use-google-login';
import {
  getAllChatHistory,
  getAllHumanizedContentHistory,
  getRemainingChatLimit,
  updateRemainingChatLimit,
} from 'src/redux/aiChatReducer/action';
import { getAllAiModels } from 'src/redux/aiAssistantReducer/action';
import { logger } from 'src/utils/logger';

const AuthModal = ({ heading, description, isAuth, visible, onClose, setAuthModalVisible }) => {
  if (isAuth) return null; // Don't show the modal if the user is authenticated
  const location = useLocation();
  const [showEmailBox, setShowEmailBox] = useState(false);
  const [email, setEmail] = useState('');
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [otp, setOtp] = useState('');
  const [showReferralBox, setShowReferralBox] = useState(false);
  const [referrer, setReferrer] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const { remainingChatLimit } = useSelector((store) => store.AiChatReducer);

  const dispatch = useDispatch();
  const google_passs = import.meta.env.VITE_GOOGLE_LOGIN_PASSWORD;
  const formData = new FormData();
  const { signInWithGoogle } = useGoogleAuth();

  useEffect(() => {
    if (location?.search.includes('SpeedyChat_') || location?.search.includes('ExpediChat_')) {
      const ref = location.search.substring(1);
      setReferrer(ref);
    }
  }, [location]);

  useEffect(() => {
    if (email && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [countdown, email]);

  function generatePassword(email, staticKey) {
    // Ensure email and staticKey are valid
    if (!email || !staticKey) {
      throw new Error('Both email and staticKey are required!');
    }

    // Extract parts of the email for variability
    const emailLocal = email.split('@')[0];
    const emailDomain = email.split('@')[1].split('.')[0];

    // Generate password components
    const specialCharacters = '!@#$%^&*()_+';
    const randomSpecialChar =
      specialCharacters[Math.floor(Math.random() * specialCharacters.length)];
    const randomNumber = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0'); // Ensure at least 3 digits
    const upperCaseLetter = emailLocal[0].toUpperCase(); // First letter of the local part, uppercase
    const lowerCaseLetter = staticKey[0].toLowerCase(); // First letter of static key, lowercase

    // Combine components to form the password
    const password = `${upperCaseLetter}${emailLocal.slice(
      -2
    )}${randomSpecialChar}${randomNumber}${lowerCaseLetter}${emailDomain.slice(
      -2
    )}${staticKey.slice(-3)}`;

    // Ensure the password is more than 10 characters
    return password.length >= 10 ? password : password + '!@#'; // Append more characters if needed
  }

  const validateForm = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.info('Email not valid !', 'Please enter a valid email address.');
      return false;
    }

    return true;
  };

  const handleChangeEmail = () => {
    setShowEmailBox(true);
    setShowOtpBox(false);
    setEmail('');
  };

  const requestOtp = () => {
    // logger.log('otpRequest');
    if (validateForm()) {
      setLoading(true);
      dispatch(emailVerificationRequest({ email: email, purpose: 'login' }))
        .then((res) => {
          setLoading(false);
          // logger.log('email verification', res);
          setCountdown(60);
          if (res.status === 202) {
            toast.success(res.data.msg);
          } else if (res.status === 200) {
            if (res.status <= 201) {
              toast.success(res.data.msg);

              setShowEmailBox(false);
              setShowOtpBox(true);
            } else if (res.status === 208) {
              res.success(res.data.msg);
            } else if (res.status >= 400) {
              toast.success(res.data.msg);
            }
          } else if (res.status === 208) {
            toast.success(res.data.msg);
          }
        })
        .catch((err) => {
          setLoading(false);
          toast.error(err.response ? err.response.data.error : 'An unexpected error occurred');
        });
    }
  };

  const verifyOtp = () => {
    setLoading(true);
    dispatch(emailVerificationOtp({ email: email, otp: otp }))
      .then((res) => {
        setLoading(false);
        if (res.status <= 201) {
          // logger.log('ress:', res?.data);
          res?.data?.is_registered ? continueLogin(res?.data?.token) : setShowReferralBox(true);

          setLoading(false);
          setShowEmailBox(false);
          setShowOtpBox(false);
        } else if (res.response && res.response.status >= 400) {
          toast.success(res.response.data.error);
        }
      })
      .catch((err) => {
        // logger.error('err:', err);
        setLoading(false);
        toast.error(err.response.data.error);
      });
  };

  // REGISTERATION
  const continueRegistration = async (type) => {
    if (type == 'continue' && referrer == '') {
      toast.error('Please enter a referral code');
      return;
    }

    const generatedPassword = await generatePassword(email, google_passs);

    // logger.log('regInProg');
    formData.append('email', email);
    formData.append('password', generatedPassword);
    formData.append('referrer_by', type == 'skip' ? '' : referrer);
    formData.append('name', email.split('@')[0]);
    formData.append('phone', '');
    formData.append('gender', '');
    formData.append('dob', '');
    formData.append('tc', 'True');
    formData.append('profile_image', '');

    setLoading(true);
    dispatch(register(formData))
      .then(async (res) => {
        if (res.status <= 201) {
          // logger.log('registration success:', res);
          setLoading(false);
          const pptPayload = {
            token: res?.data?.token?.access,
            key: 'ppt',
          };
          dispatch(getAllMessage(res?.data?.token?.access));
          dispatch(getUser(res?.data?.token?.access));
          dispatch(getAllChatHistory(res?.data?.token?.access));
          // dispatch(getAllHumanizedContentHistory(res.data.token.access));
          dispatch(walletBalance(res?.data?.token));
          dispatch(walletTransactionHistory(res?.data?.token));
          dispatch(gtPrivacyPolicyContent());
          dispatch(gtAboutUsContent(res?.data?.token));
          dispatch(getAllTemp(pptPayload));
          dispatch(getAllAiModels(res?.data?.token?.access)),
            dispatch(getRemainingChatLimit(res?.data?.token?.access));
          dispatch(getActiveSubscription(res?.data?.token?.access));

          const dailyFreeChatLimit = localStorage.getItem('dailyMessagesLeft');

          if (remainingChatLimit?.user_limit?.used_free_limit != dailyFreeChatLimit) {
            // logger.log('condition true');
            const postFreeLimitPayload = {
              free_limit: +dailyFreeChatLimit,
            };

            dispatch(updateRemainingChatLimit(postFreeLimitPayload, res.data.token.access));
          }

          localStorage.setItem('jwt_access_token', res.data.token.access);
          toast.success(res.data.msg);

          onClose();
        } else if (res.response && res.response.status >= 400) {
          setLoading(false);
          toast.error(res.response.data.error);
        }
      })
      .catch((err) => {
        // logger.log('registration error:', err);
        setLoading(false);
        toast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // LOGIN
  const continueLogin = async (token) => {
    // logger.log('inside continueLogin');
    toast.success('Login successful');
    const pptPayload = {
      token: token.access,
      key: 'ppt',
    };
    // const resumePayload = {
    //   token: token.access,
    //   key: 'resume',
    // };

    const dispatchPromises = [
      dispatch(getAllMessage(token.access)),
      dispatch(getUser(token.access)),
      dispatch(getAllChatHistory(token.access)),
      // dispatch(getAllHumanizedContentHistory(token.access)),
      dispatch(walletBalance(token)),
      dispatch(walletTransactionHistory(token)),
      dispatch(gtPrivacyPolicyContent()),
      dispatch(gtAboutUsContent(token)),
      dispatch(getAllTemp(pptPayload)),
      dispatch(getAllAiModels(token.access)),
      dispatch(getActiveSubscription(token.access)),
    ];

    // logger.log('all dispatched');

    try {
      // Await all dispatch promises
      await Promise.all(dispatchPromises);
      dispatch(getRemainingChatLimit(token?.access));
      const dailyFreeChatLimit = localStorage.getItem('dailyMessagesLeft');
      if (remainingChatLimit?.user_limit?.used_free_limit != +dailyFreeChatLimit) {
      const postFreeLimitPayload = {
        free_limit: +dailyFreeChatLimit,
      };
      dispatch(updateRemainingChatLimit(postFreeLimitPayload, token.access));
    }
      localStorage.setItem('jwt_access_token', res.data.token.access);
      toast.success('Login Successful');
      
      // Log the login event
      // await getAnalytics().logEvent('login', {
      //   method: 'email',
      // });
      // logger.log('Promise completed');
    } catch (error) {
      // logger.error('Error in dispatching actions:', error);
    }
  };

  // Function to reset all states
  const resetStates = () => {
    setEmail('');
    setShowOtpBox(false);
    setShowEmailBox(false);
    setOtp('');
    setLoading(false);
    setCountdown(60);
    setReferrer('');
    setAuthModalVisible(false);
  };

  // Modify the `onClose` function to reset states
  const handleClose = () => {
    resetStates();
    if (onClose) onClose();
  };

  return (
    <Dialog
      open={visible}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="auth-modal-title"
      style={{ padding: '0px' }}
    >
      <DialogContent style={{ padding: '0px' }}>
        <Box
          sx={{
            display: 'flex',
            // height: '450px',
            flexDirection: { xs: 'column', sm: 'row' },
            height: { xs: 'auto', sm: '450px' },
            width: '100%',
            overflow: 'hidden',
          }}
        >
          {/* Close Button */}
          <IconButton
            onClick={handleClose}
            sx={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              // color: '#1e1e1e',
              zIndex: 1,
            }}
          >
            <CloseIcon />
          </IconButton>

          <Box
            sx={{
              '& img': {
                width: '100%',
                height: { xs: '250px', md: '450px', sm: '450px' },
                objectFit: 'cover',
              },
            }}
          >
            <img src={authModalPic} alt="Login Illustration" />
          </Box>

          {/* Show Login Buttons ---------------------------------- */}
          {!showEmailBox && !showOtpBox && !showReferralBox && (
            <Box style={{ padding: '20px' }}>
              {/* Heading */}
              <Typography
                //   variant="body2"
                sx={{
                  textAlign: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  // color: '#1e1e1e',
                  marginTop: '3rem',
                }}
              >
                {heading}
              </Typography>

              {/* Description */}
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                {description}
              </Typography>

              {/* Authentication Buttons */}
              <Button
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '2.5rem',
                  marginBottom: '0.7rem',
                  backgroundColor: '#42ccb4',
                  borderRadius: '50px',
                }}
                onClick={() => setShowEmailBox(true)}
              >
                Continue with Email
              </Button>
              <Button
                fullWidth
                variant="outlined"
                sx={{ marginBottom: '0.7rem', borderRadius: '50px' }}
                startIcon={<Iconify icon="flat-color-icons:google" />}
                onClick={signInWithGoogle}
              >
                Continue with Google
              </Button>
              {/* <Button
                fullWidth
                variant="outlined"
                sx={{ borderRadius: '50px' }}
                startIcon={<Iconify icon="devicon:apple" />}

                // onClick={() => onAuth("apple")}
              >
                Continue with Apple
              </Button> */}

              <Box
                sx={{
                  display: 'flex',
                  // justifyContent: 'center',
                  marginTop: '2rem',
                  justifyContent: 'space-evenly',
                }}
              >
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  // target="_blank"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Button>
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  // target="_blank"
                  to="/terms-and-conditions"
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          )}

          {/* Show Email Box ------------------------------------------ */}
          {showEmailBox && (
            <Box style={{ padding: '20px' }}>
              {/* Heading */}
              <Typography
                //   variant="body2"
                sx={{
                  textAlign: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  marginTop: '3rem',
                }}
              >
                Hello there 👋
              </Typography>

              {/* Description */}
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                Please enter your email to continue log in or sign up to SpeedyChat
              </Typography>

              <TextField
                variant="standard"
                size="small"
                type="email"
                placeholder="Enter email here..."
                onChange={(e) => setEmail(e.target.value)}
                sx={{ width: '100%', marginTop: '4.5rem' }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="mage:email" width={20} />
                    </InputAdornment>
                  ),
                }}
                onKeyUp={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    requestOtp();
                  }
                }}
              />

              {/* Authentication Buttons */}
              <LoadingButton
                loading={loading}
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '1rem',
                  marginBottom: '0.7rem',
                  backgroundColor: '#42ccb4',
                  borderRadius: '50px',
                }}
                onClick={requestOtp}
              >
                Continue
              </LoadingButton>

              <Box
                sx={{
                  display: 'flex',
                  // justifyContent: 'center',
                  marginTop: '2rem',
                  justifyContent: 'space-evenly',
                }}
              >
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Button>
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/terms-and-conditions"
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          )}

          {/* Show Otp Box ------------------------------------------ */}
          {!showEmailBox && showOtpBox && (
            <Box style={{ padding: '20px' }}>
              {/* Heading */}
              <Typography
                //   variant="body2"
                sx={{
                  textAlign: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  marginTop: '3rem',
                }}
              >
                Check your email
              </Typography>

              {/* Description */}
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                We have sent OTP code to your email {email}. Enter your OTP code to verify.{' '}
                <span
                  onClick={handleChangeEmail}
                  style={{ color: '#42ccb4', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Change Email
                </span>
              </Typography>


              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
                <TextField
                  variant="standard"
                  size="small"
                  type="number"
                  placeholder="Enter OTP here..."
                  onChange={(e) => setOtp(e.target.value)}
                  sx={{ width: '67%', marginTop: '3.5rem' }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify icon="arcticons:otp-authenticator" width={20} />
                      </InputAdornment>
                    ),
                  }}
                  onKeyUp={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      verifyOtp();
                    }
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    textAlign: 'right',
                    color: countdown === 0 ? '#42ccb4' : '#42ccb4', // Dim the color when disabled
                    marginLeft: '10px', // Ensure there is no overlap
                    cursor: countdown === 0 ? 'pointer' : 'default', // Add pointer cursor when clickable
                    width: '55px',
                  }}
                  onClick={() => {
                    if (countdown === 0) {
                      requestOtp(); // Call the API to resend OTP
                    }
                  }}
                >
                  {countdown === 0 ? 'Resend' : `${countdown}s`}
                </Typography>
              </Box>

              <Box
                sx={{
                  backgroundColor: '#ffcccc', // Pastel red background
                  padding: '5px 12px',
                  borderRadius: '4px',
                  marginTop:'10px'
                }}
              >
                <Typography fontSize={12} variant="subtitle2" color="red">
                  Note: Check your spam folder if the OTP isn't in your inbox.
                </Typography>
              </Box>

 

              {/* Authentication Buttons */}
              <LoadingButton
                loading={loading}
                fullWidth
                variant="contained"
                sx={{
                  marginTop: '1rem',
                  marginBottom: '0.7rem',
                  backgroundColor: '#42ccb4',
                  borderRadius: '50px',
                }}
                onClick={verifyOtp}
              >
                Continue
              </LoadingButton>

              <Box
                sx={{
                  display: 'flex',
                  // justifyContent: 'center',
                  marginTop: '2rem',
                  justifyContent: 'space-evenly',
                }}
              >
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Button>
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/terms-and-conditions"
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          )}

          {/* Show Referral Box ------------------------------------------ */}
          {!showEmailBox && !showOtpBox && showReferralBox && (
            <Box style={{ padding: '20px' }}>
              {/* Heading */}
              <Typography
                //   variant="body2"
                sx={{
                  textAlign: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  marginTop: '3rem',
                }}
              >
                Enter referral code
              </Typography>

              {/* Description */}
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                Referral Code (Optional): Enter a referral code to unlock additional benefits
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
                <TextField
                  variant="standard"
                  size="small"
                  value={referrer}
                  placeholder="Enter referral code here... "
                  onChange={(e) => setReferrer(e.target.value)}
                  sx={{ width: '96%', marginTop: '4.5rem' }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify icon="bitcoin-icons:coins-filled" width={20} />
                      </InputAdornment>
                    ),
                  }}
                  onKeyUp={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      continueRegistration('continue');
                    }
                  }}
                />
              </Box>

              {/* Authentication Buttons */}
              <Box sx={{ display: 'flex', gap: '20px' }}>
                <LoadingButton
                  fullWidth
                  variant="contained"
                  sx={{
                    marginTop: '1rem',
                    marginBottom: '0.7rem',
                    background: '#fff',
                    border: '1px solid #42ccb4',
                    borderRadius: '50px',
                    color: '#1e1e1e',
                  }}
                  onClick={() => {
                    continueRegistration('skip');
                  }}
                >
                  Skip
                </LoadingButton>
                <LoadingButton
                  loading={loading}
                  fullWidth
                  variant="contained"
                  sx={{
                    marginTop: '1rem',
                    marginBottom: '0.7rem',
                    backgroundColor: '#42ccb4',
                    borderRadius: '50px',
                  }}
                  onClick={() => continueRegistration('continue')}
                >
                  Continue
                </LoadingButton>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  // justifyContent: 'center',
                  marginTop: '2rem',
                  justifyContent: 'space-evenly',
                }}
              >
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/privacy-policy"
                >
                  Privacy Policy
                </Button>
                <Button
                  sx={{ color: '#42ccb4' }}
                  component={Link}
                  target="_blank"
                  to="/terms-and-conditions"
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
