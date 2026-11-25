import { z as zod } from 'zod';
import { toast } from 'sonner';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useParams, useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify, SocialIcon } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useAuthContext } from 'src/auth/hooks';
// import { render } from 'nprogress';

import {
  Avatar,
  Box,
  Divider,
  FormControl,
  Input,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';

import { signUp, sendOtp, verifyOtp } from 'src/auth/context/jwt';
import { set } from 'nprogress';
import { use } from 'i18next';
import { useDispatch } from 'react-redux';
import {
  emailVerificationOtp,
  emailVerificationRequest,
  register,
} from 'src/redux/authReducer/action';
import { auth, googleProvider } from '../../../firebase/auth';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import {
  login,
  getUser,
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
  gtAboutUsContent,
} from 'src/redux/authReducer/action';
import { getAllTemp } from 'src/redux/aiToolsReducer/action';
import { useLocation, useNavigate } from 'react-router';
import ReactPixel from 'react-facebook-pixel';
import { getAllAiModels } from 'src/redux/aiAssistantReducer/action';
import { logger } from 'src/utils/logger';

// const googlePassword = "g7H$E@Jm5Z";
const googlePassword = import.meta.env.VITE_GOOGLE_LOGIN_PASSWORD;

// import dotenv from 'dotenv';
// dotenv.config();

// ----------------------------------------------------------------------

export const SignUpSchema = zod.object({
  name: zod.string().min(1, { message: 'First name is required!' }),
  // gender: zod.string().min(4, { message: 'Gender is required!' }),
  // email: zod
  //   .string()
  //   .min(1, { message: 'Email is required!' })
  //   .email({ message: 'Email must be a valid email address!' }),
  phone: zod.string().min(10, { message: 'Phone number is required!' }),
  dob: zod
    .string()
    .min(1, { message: 'Date of birth is required!' })
    .refine(
      (value) => {
        const currentDate = new Date();
        const dob = new Date(value);
        const age = currentDate.getFullYear() - dob.getFullYear();
        return age >= 13;
      },
      { message: 'You must be at least 13 years old!' }
    ),
  password: zod
    .string()
    .min(1, { message: 'Password is required!' })
    .min(8, { message: 'Password must be at least 6 characters!' })
    .regex(/^(?=.*[!@#$%^&*])/, {
      message: 'Password must contain at least one special character!',
    }),
  referrer_by: zod.string().optional(),
  // tc: zod.boolean(),
  profile_image: zod.string().optional(),
  role: zod.string().optional(),
  special_offers: zod.number().optional(),
});

export const ValidateOtpSchema = zod.object({
  code: zod
    .string()
    .min(1, { message: 'Code is required!' })
    .min(4, { message: 'Code must be at least 4 characters!' }),
});

// ----------------------------------------------------------------------

export function JwtSignUpView() {
  const dispatch = useDispatch();
  const { checkUserSession } = useAuthContext();

  const router = useRouter();

  const password = useBoolean();

  const [errorMsg, setErrorMsg] = useState('');

  const [renderOtp, setRenderOtp] = useState(true);
  const [verifyOtpForm, setVerifyOtpForm] = useState(false);
  const [renderSignupForm, setRenderSignupForm] = useState(false);

  const [imagePreview, setImagePreview] = useState('');

  const [imageFile, setImageFile] = useState(null);

  const [email, setEmail] = useState('');

  const [otp, setOtp] = useState('');

  const [isSubmittingButton, setIsSubmittingButton] = useState(false);

  const [error, setError] = useState('');

  const [countdown, setCountdown] = useState(0);

  const [category, setCategory] = useState('');

  const fileInputRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const email = params.get('email');
    if (email) {
      // logger.log('Extracted email:', email);
      setEmail(email);
      setRenderOtp(false);
      setVerifyOtpForm(true);
      toast.success(`OTP sent successfully to ${email}!`);
    } else {
      // logger.log('No email found in query string.');
    }
  }, []);
  // logger.log('location', location);

  const defaultValues = {
    name: '',
    // gender: '',
    email: '',
    phone: '',
    dob: '',
    password: '',
    referrer_by: location.search.includes('SpeedyChat_') ? location.search.substring(1) : '',
    // tc: true,
    // profile_image: 'https://source.unsplash.com/1600x900/?portrait',
    role: 'user',
    special_offers: 0,
  };

  const methods = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues,
  });

  const methodsOtp = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues,
  });

  const startCountdown = (duration) => {
    setCountdown(duration);
    const interval = setInterval(() => {
      setCountdown((prevCountdown) => {
        if (prevCountdown <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prevCountdown - 1;
      });
    }, 1000);
  };
  // validate Email ................................................................................
  // ...................................... Start ...................................................

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const ValidEmailSchema = zod.object({
    email: zod
      .string()
      .min(1, { message: 'Email is required!' })
      .email({ message: 'Email must be a valid email address!' }),
  });

  const onGetOtp = async (event) => {
    event.preventDefault();
    try {
      // Validate the email using the Zod schema
      const result = ValidEmailSchema.safeParse({ email });

      if (!result.success) {
        toast.error(result.error.errors[0].message);
        // setError(result.error.errors[0].message);
        setIsSubmittingButton(false);
        return;
      }
      setIsSubmittingButton(true);
      // const sendOtpres = await sendOtp({ email });
      const sendOtpres = await dispatch(emailVerificationRequest({ email }));
      // logger.log("sendOtpres", sendOtpres)
      if (sendOtpres.status == 200) {
        startCountdown(60);
        toast.success(sendOtpres.data.msg);
        setRenderOtp(false);
        setVerifyOtpForm(true);
        setIsSubmittingButton(false);
      } else if (sendOtpres.status == 202) {
        const pptPayload = {
          token: sendOtpres.data.token.access,
          key: 'ppt',
        };
        dispatch(getUser(sendOtpres.data.token.access));
        dispatch(getAllMessage(sendOtpres.data.token.access));
        dispatch(walletBalance(sendOtpres.data.token));
        dispatch(walletTransactionHistory(sendOtpres.data.token));
        dispatch(getAllTemp(pptPayload));
        dispatch(getAllAiModels(sendOtpres.data.token.access)),

        
        dispatch(gtAboutUsContent(sendOtpres.data.token)),
          localStorage.setItem('jwt_access_token', sendOtpres.data.token.access);
        toast.success(sendOtpres.data.msg);
        setRenderOtp(false);
        setVerifyOtpForm(false);
        setIsSubmittingButton(false);
        router.refresh();
      } else {
        // setErrorMsg(sendOtpres.data.msg);
        toast.error(sendOtpres.data.msg);
        setIsSubmittingButton(false);
      }
      return sendOtpres.data.msg;
    } catch (error) {
      // logger.error(error);
      setErrorMsg(error.message);
    }
  };

  // validate Email ................................................................................
  // ...................................... THE END ................................................

  // verify otp ....................................................................................
  // ...................................... Start ...................................................

  const renderGetOtp = (
    <Stack spacing={3}>
      <Field.Text
        name="email"
        label="Email address"
        InputLabelProps={{ shrink: true }}
        value={email}
        placeholder="Email address"
        onChange={handleEmailChange}
        fullWidth
        error={!!error}
        helperText={error}
      />
      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmittingButton}
        loadingIndicator="Please Wait..."
      >
        Get OTP
      </LoadingButton>
    </Stack>
  );

  const methods2 = useForm({
    resolver: zodResolver(ValidateOtpSchema),
    defaultValues,
  });

  const {
    watch,
    handleSubmit: handleSubmitOtp,
    formState: { isSubmittingOtp },
  } = methods2;

  const values = watch();

  // const handleOtpChange = (event) => {
  //   setOtp(event.target.value);
  // };
  // eslint-disable-next-line consistent-return
  const onVerifyOtp = handleSubmitOtp(async (data) => {
    // e.preventDefault();
    try {
      // Assume sendOtp is a function that sends the OTP to the provided email
      const otp = data.code;

      const payload = {
        otp,
        email,
      };

      // const verifyOtpres = await verifyOtp({ otp, email });
      const verifyOtpres = await dispatch(emailVerificationOtp(payload));

      // logger.log('verifyOtpres', otp, email);
      if (verifyOtpres.status == 200) {
        toast.success(verifyOtpres.data.msg);
        setRenderOtp(false);
        setVerifyOtpForm(false);
        setRenderSignupForm(true);
        setIsSubmittingButton(false);
      } else {
        // setErrorMsg(verifyOtpres.data.msg);
        toast.error(verifyOtpres.data.msg);
        setIsSubmittingButton(false);
      }
      // eslint-disable-next-line no-shadow
      return verifyOtpres.data.msg;
      // eslint-disable-next-line no-shadow
    } catch (error) {
      // logger.error(error);
      // setErrorMsg(error.error);
      toast.error(error.error);
      // setErrorMsg(error.message);
    }
  });

  const renderVerifyOtpForm = (
    <Stack spacing={3}>
      {/* <Field.Text
        name="email"
        label="OTP"
        InputLabelProps={{ shrink: true }}
        value={otp}
        onChange={handleOtpChange}
        fullWidth
      /> */}
      <Field.Code name="code" />
      <Box
        sx={{
          backgroundColor: '#ffcccc', // Pastel red background
          padding: '5px 12px',
          borderRadius: '4px',
        }}
      >
        <Typography variant="subtitle2" color="red">
          Note: Check your spam folder if the OTP isn't in your inbox.
        </Typography>
      </Box>

      <Box display="flex" gap={2} marginBottom={-2} marginTop={-2}>
        <a href="">
          <Typography onClick={onGetOtp}>Resend OTP</Typography>
        </a>
        {countdown > 0 && (
          <Typography variant="body1" align="center">
            {countdown} seconds
          </Typography>
        )}
      </Box>
      {/* <p><a href="">Resend OTP </a></p> */}
      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmittingOtp}
        loadingIndicator="Please Wait..."
      >
        Verify OTP
      </LoadingButton>
    </Stack>
  );

  // verify otp ....................................................................................
  // ...................................... THE END ................................................

  // User Register ...................................................................................
  // ...................................... Start ....................................................

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  // logger.log('email', email);

  const onSubmit = handleSubmit(async (data) => {
    try {
      // eslint-disable-next-line dot-notation
      data['email'] = email;
      data['gender'] = category;

      const formData = new FormData();
      // logger.log("data", data)
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (imageFile) {
        formData.append('tc', true);
        formData.append('profile_image', imageFile, imageFile.name); // Include filename
      } else {
        formData.append('tc', 'True');
        formData.append('profile_image', '');
      }

      // const signUpRes = await signUp(formData);

      const res = await dispatch(register(formData));
      // logger.log('signUpRes', res);
      if (res.status == 201) {
        const pptPayload = {
          token: res.data.token.access,
          key: 'ppt',
        };

        // await checkUserSession?.();
        const userData = await dispatch(getUser(res.data.token.access));
        // logger.log("userDataSignup", userData)
        dispatch(getAllMessage(res.data.token.access));
        // logger.log("allmsg", allmsg)
        dispatch(walletBalance(res.data.token));
        dispatch(walletTransactionHistory(res.data.token));
        dispatch(getAllTemp(pptPayload));
        dispatch(gtAboutUsContent(res.data.token)),
          localStorage.setItem('jwt_access_token', res.data.token.access);
        toast.success(res.data.msg);

      

        setRenderOtp(false);
        setVerifyOtpForm(false);
        setIsSubmittingButton(false);
        // router.refresh();
        // navigate("")
        await checkUserSession?.();
          // Log SignUp with Email Event to Facebook Pixel
          ReactPixel.trackCustom('SignupWithEmail', email);
          // Redirect user to /ai-tools after successful login
          router.push('/ai-tools');
      } else {
        setErrorMsg(res.data.msg);
        setIsSubmittingButton(false);
      }
      // eslint-disable-next-line no-shadow
    } catch (error) {
      // logger.error(error);
      setErrorMsg(error.error);
    }
  });

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      // logger.log('imageFile', imageFile);
      // logger.log('event', event);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const handleGenderChange = (event) => {
    // logger.log('event', event.target.value);
    setCategory(event.target.value);
  };

  const renderForm = (
    <Stack spacing={3}>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar
          src={imagePreview || 'https://source.unsplash.com/1600x900/?portrait'}
          sx={{ width: 120, height: 120, mb: 2, cursor: 'pointer' }}
          onClick={handleAvatarClick}
        />
        <Input
          type="file"
          accept="image/*"
          name="profile_image"
          inputRef={fileInputRef}
          onChange={handleImageChange}
          sx={{ display: 'none' }} // Hide the file input
        />
        <Typography variant="body2" color="text.secondary">
          Upload Profile Image
        </Typography>
      </Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Field.Text
          name="name"
          label="Full name"
          placeholder="Full name"
          InputLabelProps={{ shrink: true }}
        />
        {/* <Field.Text name="gender" label="Gender" placeholder="Gender" InputLabelProps={{ shrink: true }} /> */}
        <FormControl fullWidth>
          <InputLabel>Gender</InputLabel>
          <Select
            labelId="gender-label"
            id="gender"
            name="gender"
            onChange={handleGenderChange}
            // {...methods.register("gender")}
            // InputLabelProps={{ shrink: true }}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Field.Phone
          name="phone"
          label="Phone number"
          placeholder="Phone number"
          InputLabelProps={{ shrink: true }}
        />
        <Field.DatePicker
          name="dob"
          label="Date of birth"
          placeholder="2000-01-01"
          InputLabelProps={{ shrink: true }}
        />
      </Stack>

      <Field.Text
        name="referrer_by"
        label="Referral Code"
        placeholder="Referral code"
        InputLabelProps={{ shrink: true }}
      />

      <Field.Text
        name="password"
        label="Password"
        placeholder="8+ characters"
        type={password.value ? 'text' : 'password'}
        InputLabelProps={{ shrink: true }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={password.onToggle} edge="end">
                <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Create account..."
      >
        Create account
      </LoadingButton>
    </Stack>
  );

  // User Register ...................................................................................
  // ...................................... THE END ....................................................

  // ...........................................Google Sign In ...............................................

  // ...........................................Start ...........................................................
  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const { user } = result;
    try {
      const googleData = {
        name: user.displayName,
        gender: '',
        email: user.email,
        phone: user.phoneNumber || '',
        dob: '',
        password: googlePassword,
        referrer_by: 'ExpediChat_SQCPjAx9',
        tc: false,
        profile_image: user.photoURL || 'https://source.unsplash.com/1600x900/?portrait',
        role: 'user',
        special_offers: 0,
      };
      const formData = new FormData();
      // logger.log("data", data)
      Object.entries(googleData).forEach(([key, value]) => {
        formData.append(key, value);
      });
      const signUpRes = await dispatch(register(formData));
      if (signUpRes.status === 201) {
        // Prepare the pptPayload with access token and key
        localStorage.setItem('jwt_access_token', signUpRes.data.token.access);
        // Check user session
        await checkUserSession?.();
        const pptPayload = {
          token: signUpRes.data.token.access,
          key: 'ppt',
        };

        // Dispatch other actions with the access token
        dispatch(getUser(signUpRes.data.token.access));
        dispatch(getAllMessage(signUpRes.data.token.access));
        dispatch(walletBalance(signUpRes.data.token));
        dispatch(walletTransactionHistory(signUpRes.data.token));
        dispatch(getAllTemp(pptPayload));
        toast.success(signUpRes.data.msg);
        // Log SignUp with Google Event to Facebook Pixel
        ReactPixel.trackCustom('SignupWithGoogle', user.email);
        await checkUserSession?.();
        // router.refresh();
        // Redirect user to /ai-tools after successful login
        router.push('/ai-tools');
      }
    } catch (err) {
      // logger.log("loginerror2",err)
      if (err === 'User Already Registered') {
        const fetchUser = async (userEmail) => {
          try {
            // Dispatch the login action with email and password
            const res = await dispatch(
              login({
                email: userEmail,
                password: googlePassword,
              })
            );

            // Check if the response status is 200 (OK)
            if (res.status === 200) {
              const { access } = res.data.token;
              localStorage.setItem('jwt_access_token', access);
              // Check user session
              await checkUserSession?.();

              // Check if the access token is present
              if (!access) {
                throw new Error('Access token not found in response');
              }

              // Prepare the pptPayload with access token and key
              const pptPayload = {
                token: access,
                key: 'ppt',
              };

              // Dispatch other actions with the access token
              dispatch(getUser(res.data.token.access));
              dispatch(getAllMessage(res.data.token.access));
              dispatch(walletBalance(res.data.token));
              dispatch(walletTransactionHistory(res.data.token));
              dispatch(getAllTemp(pptPayload));

              // Set session with the access token
              // setLocal(access);

              // Refresh the router (if needed, uncomment the line below)
              // router.refresh();
            }
          } catch (err) {
            // Log any errors that occur during the process
            // logger.log("login_error", err.response?.data?.error);
            toast.error(err.response?.data?.error);
          }
        };
        // Call the fetchUser function with the user email
        fetchUser(user.email);
      }
    }
  };

  const renderHead = (
    <Stack spacing={1.5} sx={{ mb: 5 }}>
      <Typography variant="h5">Join the AI Revolution, Sign Up Today!</Typography>

      <Stack direction="row" spacing={0.5}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Already have an account?
        </Typography>

        <Link component={RouterLink} href={paths.auth.jwt.signIn} variant="subtitle2">
          Sign in
        </Link>
      </Stack>
    </Stack>
  );

  const renderTerms = (
    <Typography
      component="div"
      sx={{
        mt: 3,
        textAlign: 'center',
        typography: 'caption',
        color: 'text.secondary',
      }}
    >
      {'By signing up, I agree to '}
      <Link underline="always" color="text.primary" href="/terms-and-conditions">
        Terms of service
      </Link>
      {' and '}
      <Link underline="always" color="text.primary" href="/privacy-policy">
        Privacy policy
      </Link>
      .
    </Typography>
  );

  return (
    <>
      {renderHead}

      {!!errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )}

      {renderOtp && (
        <Form methods={methodsOtp} onSubmit={onGetOtp}>
          {renderGetOtp}
        </Form>
      )}

      {verifyOtpForm && (
        <Form methods={methods2} onSubmit={onVerifyOtp}>
          {renderVerifyOtpForm}
        </Form>
      )}

      {renderSignupForm && (
        <Form methods={methods} onSubmit={onSubmit}>
          {renderForm}
        </Form>
      )}
      <Divider
        sx={{
          my: 0,
          marginBottom: 2,
          marginTop: 2,
          typography: 'overline',
          color: 'text.disabled',
          '&::before, :after': { borderTopStyle: 'dashed' },
        }}
      >
        OR
      </Divider>
      <Box>
        <LoadingButton
          startIcon={<SocialIcon icon="google" />}
          fullWidth
          color="inherit"
          size="large"
          type="submit"
          variant="outlined"
          // loading={isSubmitting}
          // loadingIndicator="Sign in..."
          onClick={signInWithGoogle}
        >
          Continue with Google
        </LoadingButton>
      </Box>

      {renderTerms}
    </>
  );
}
