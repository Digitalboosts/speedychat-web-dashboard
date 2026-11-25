import { z as zod } from 'zod';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useCountdownSeconds } from 'src/hooks/use-countdown';

import { SentIcon } from 'src/assets/icons';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { useDispatch, useSelector } from 'react-redux';
import { changePassword, resetPassword } from 'src/redux/authReducer/action';
import { toast } from 'sonner';
import { use } from 'i18next';
import { Container } from '@mui/material';
import { logger } from 'src/utils/logger';

export const UpdatePasswordSchema = zod
  .object({
    password: zod
      .string()
      .min(1, { message: 'Password is required!' })
      .min(8, { message: 'Password must be at least 8 characters!' })
      .regex(/^(?=.*[!@#$%^&*])/, { message: 'Password must contain at least one special character!' }),
    confirmPassword: zod.string().min(1, { message: 'Confirm password is required!' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match!',
    path: ['confirmPassword'],
  });

// ----------------------------------------------------------------------

export function ChangePassword() {
  const dispatch = useDispatch()
  const router = useRouter();

  const searchParams = useSearchParams();

  const password = useBoolean();

  const { countdown, counting, startCountdown } = useCountdownSeconds(60);

  const { token } = useSelector((store) => store.AuthReducer);

  const defaultValues = {
    password: '',
    confirmPassword: '',
  };

  const methods = useForm({
    resolver: zodResolver(UpdatePasswordSchema),
    defaultValues,
  });

  const {
    watch,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const payload = {
        password: data.password,
        password2: data.confirmPassword,
      };
      const changePasswordRes = await dispatch(changePassword(payload, token.access));
      // logger.log('changePasswordRes', changePasswordRes);
      if (changePasswordRes.status === 201) {
        reset(defaultValues);
        router.push(paths.auth.jwt.signIn);
        toast.success(changePasswordRes.data.msg);
      }
    } catch (error) {
      toast.error(error.response?.data?.error);
    }
  });

  const handleResendCode = useCallback(async () => {
    try {
      startCountdown();
      // await resetPassword({ username: values.email });
      const sendPasswordRes = await dispatch(resetPassword({ email: values.email }));

      // logger.log("sendPasswordRes", sendPasswordRes);
      if (sendPasswordRes.status === 200) {
        toast.success(sendPasswordRes.data.msg);
      }
    } catch (error) {
      // logger.error(error);
    }
  }, [startCountdown, values.email]);

  const renderHead = (
    <>
      <SentIcon sx={{ mx: 'auto' }} />

      <Stack spacing={1} sx={{ mt: 3, mb: 5, textAlign: 'center', whiteSpace: 'pre-line' }}>
        <Typography variant="h5">Reset your password now and get back in!</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {`Please enter a new and strong password below to make your account safer and more secure.`}
        </Typography>
      </Stack>
    </>
  );

  const renderForm = (
    <Stack spacing={3}>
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

      <Field.Text
        name="confirmPassword"
        label="Confirm new password"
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
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting}
        loadingIndicator="Update password..."
      >
        Update password
      </LoadingButton>
    </Stack>
  );

  return (
    <Container sx={{ margin: 'auto', textAlign: 'center', width: { sx: '100%', md: '50%' } }}>
      {renderHead}
      <Form methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </Form>
    </Container>
  );
}
