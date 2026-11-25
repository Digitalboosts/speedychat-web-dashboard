import { useCallback, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

import Button from '@mui/material/Button';

import { useRouter } from 'src/routes/hooks';
import { CONFIG } from 'src/config-global';
import { toast } from 'src/components/snackbar';

import { useAuthContext } from 'src/auth/hooks';
import { signOut as jwtSignOut } from 'src/auth/context/jwt/action';
import { signOut as amplifySignOut } from 'src/auth/context/amplify/action';
import { signOut as supabaseSignOut } from 'src/auth/context/supabase/action';
import { signOut as firebaseSignOut } from 'src/auth/context/firebase/action';

import { useDispatch } from 'react-redux';
import { logoutAction } from 'src/redux/authReducer/action';
import { ConfirmDialog } from 'src/components/custom-dialog';

// ----------------------------------------------------------------------

const signOut =
  (CONFIG.auth.method === 'supabase' && supabaseSignOut) ||
  (CONFIG.auth.method === 'firebase' && firebaseSignOut) ||
  (CONFIG.auth.method === 'amplify' && amplifySignOut) ||
  jwtSignOut;

// ----------------------------------------------------------------------

export function SignOutButton({ onClose, ...other }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { checkUserSession } = useAuthContext();
  const { logout: signOutAuth0 } = useAuth0();

  const performLogout = useCallback(async () => {
    try {
      dispatch(logoutAction());
      await signOut();
      await checkUserSession?.();
      toast.success('You have been logged out successfully.');
      onClose?.();
      router.push('/');

      // router.refresh(); // Uncomment if needed
    } catch (error) {
      toast.error('Logout failed. Please try again.');
    }
  }, [checkUserSession, onClose, dispatch]);

  const handleLogout = () => {
    setShowConfirmModal(true);
  };

  const handleClose = () => {
    setShowConfirmModal(false);
  };

  const handleLogoutAuth0 = useCallback(async () => {
    try {
      await signOutAuth0();
      onClose?.();
      router.refresh();
    } catch (error) {
      toast.error('Logout failed. Please try again.');
    }
  }, [onClose, router, signOutAuth0]);

  return (
    <>
      <Button
        fullWidth
        variant="soft"
        size="large"
        color="error"
        onClick={CONFIG.auth.method === 'auth0' ? handleLogoutAuth0 : handleLogout}
        {...other}
      >
        Logout
      </Button>

      <ConfirmDialog
        open={showConfirmModal}
        onClose={handleClose}
        title="Logout Confirmation"
        content="You're about to logout of your account. Do you want to proceed?"
        action={
          <Button variant="contained" color="error" onClick={performLogout}>
            Yes, Logout
          </Button>
        }
      />
    </>
  );
}
