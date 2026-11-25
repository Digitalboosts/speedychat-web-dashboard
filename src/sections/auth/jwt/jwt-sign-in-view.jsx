import { z as zod } from 'zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';

import Link from '@mui/material/Link';
import { Box, Divider } from '@mui/material';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import ReactPixel from 'react-facebook-pixel';

import { paths } from 'src/routes/paths';
import { toast } from 'sonner';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Form, Field } from 'src/components/hook-form';
import { Iconify, SocialIcon } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';
import { setLocal, signUp } from 'src/auth/context/jwt';
import { useGoogleLogin } from '@react-oauth/google';

import { auth, googleProvider } from '../../../firebase/auth';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
/* eslint-disable-next-line perfectionist/sort-imports */
import {
  login,
  getUser,
  getAllMessage,
  walletBalance,
  walletTransactionHistory,
  gtAboutUsContent,
  register,
  gtPrivacyPolicyContent,
} from 'src/redux/authReducer/action';
// eslint-disable-next-line perfectionist/sort-imports
import { getAllTemp } from 'src/redux/aiToolsReducer/action';
import useGoogleAuth from 'src/hooks/use-google-login';
import { getAllAiModels } from 'src/redux/aiAssistantReducer/action';
import { logger } from 'src/utils/logger';
// const googlePassword = 'g7H$E@Jm5Z';
const googlePassword = import.meta.env.VITE_GOOGLE_LOGIN_PASSWORD;

// import { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

export const SignInSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
  password: zod
    .string()
    .min(1, { message: 'Password is required!' })
    .min(6, { message: 'Password must be at least 6 characters!' }),
});

// ----------------------------------------------------------------------

export function JwtSignInView() {
  // const googlePassword = passwords?.slice(0, 3) + "$E" + passwords?.slice(3);
  // logger.log('googlePassword:', googlePassword);
  const { signInWithGoogle } = useGoogleAuth(googlePassword);
  const { token } = useSelector((store) => store.AuthReducer);
  // password = password.slice(0, position) + characterToAdd + password.slice(position);

  const dispatch = useDispatch();
  const router = useRouter();
  useEffect(() => {
    dispatch(gtPrivacyPolicyContent());
    dispatch(gtAboutUsContent());
  }, []);
  const { checkUserSession } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');

  const password = useBoolean();

  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: zodResolver(SignInSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      // logger.log("data", data)
      const res = await dispatch(login({ email: data.email, password: data.password }));
      // logger.log("res", res)

      if (res.status === 200) {
        const { access } = res.data.token;

        // logger.log('accessToken', access);

        if (!access) {
          throw new Error('Access token not found in response');
        }
        const pptPayload = {
          token: access,
          key: 'ppt',
        };
        // Dispatch other actions with the access token
        const userData = await dispatch(getUser(res.data.token.access));
        // logger.log("userDatasignin",userData)
        dispatch(getAllMessage(res.data.token.access));
        // logger.log("allmsg", allmsg)
        dispatch(walletBalance(res.data.token));
        dispatch(walletTransactionHistory(res.data.token));
        dispatch(getAllTemp(pptPayload));
        dispatch(getAllAiModels(access)),
          dispatch(gtAboutUsContent(res.data.token)),
          // Log Login Even to Facebook Pixel
          ReactPixel.trackCustom('LoginWithEmail', data.email);
        // Set session with the access token
        setLocal(access);

        // Check user session
        await checkUserSession?.();

        // Redirect user to /ai-tools after successful login
        router.push('/ai-tools');

        // Refresh the router
        // router.refresh();
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      // logger.error("error",error.response.data.error);
      toast.error(error.response.data.error);
      // setErrorMsg(error.response.data.error);
    }
  });

  const renderHead = (
    <Stack spacing={1.5} sx={{ mb: 5 }}>
      <Typography variant="h5">Login to explore the Fascinating World of AI.</Typography>

      <Stack direction="row" spacing={0.5}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {/* {`Don't have an account?`} */}
        </Typography>

        <Link component={RouterLink} href={paths.auth.jwt.signUp} variant="subtitle2">
          Create account
        </Link>
      </Stack>
    </Stack>
  );

  const renderForm = (
    <Stack spacing={3}>
      <Field.Text name="email" label="Email address" InputLabelProps={{ shrink: true }} />

      <Stack spacing={1.5}>
        <Link
          component={RouterLink}
          href="/auth/amplify/reset-password"
          variant="body2"
          color="inherit"
          sx={{ alignSelf: 'flex-end' }}
        >
          Forgot password?
        </Link>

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
      </Stack>

      <LoadingButton
        fullWidth
        color="inherit"
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Sign in..."
      >
        Sign in
      </LoadingButton>
      <Divider
        sx={{
          my: 0,
          marginBottom: 2,
          // marginTop: 1,
          typography: 'overline',
          color: 'text.disabled',
          '&::before, :after': { borderTopStyle: 'dashed' },
        }}
      >
        OR
      </Divider>
    </Stack>
  );

  return (
    <>
      {renderHead}

      {/* <Alert severity="info" sx={{ mb: 3 }}>
        Use <strong>{defaultValues.email}</strong>
        {' with password '}
        <strong>{defaultValues.password}</strong>
      </Alert> */}

      {/* {!!errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )} */}

      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>
      <Box>
        <LoadingButton
          startIcon={<SocialIcon icon="google" />}
          fullWidth
          color="inherit"
          size="large"
          type="submit"
          variant="outlined"
          onClick={signInWithGoogle}
        >
          Continue with Google
        </LoadingButton>
      </Box>
    </>
  );
}
