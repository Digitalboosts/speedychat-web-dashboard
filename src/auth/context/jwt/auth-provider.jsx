import { useMemo, useEffect, useCallback } from 'react';

import { useSetState } from 'src/hooks/use-set-state';

import axios, { endpoints } from 'src/utils/axios';

import { STORAGE_KEY } from './constant';
import { AuthContext } from '../auth-context';
import { setLocal, isValidToken } from './utils';
import { useSelector } from 'react-redux';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function AuthProvider({ children }) {
  const { isAuth, token, freeToken } = useSelector((store) => store.AuthReducer);
  const { state, setState } = useSetState({
    user: null,
    loading: true,
  });

  const checkUserSession = useCallback(async () => {
    // logger.log("checkUserSession:", state)
    try {
      const accessToken = token.access;
      // logger.log("accessToken:", accessToken)
      
      if (accessToken && isValidToken(accessToken)) {
        // logger.log("hello inside")
        setLocal(accessToken);
        
        const res = await axios.get(endpoints.auth.me);
        
        const { user } = res.data;
        // logger.log('user:', user);
        setState({ user: { ...user, accessToken }, loading: false });
      } else {
        // logger.log("hello outside")
        setState({ user: null, loading: false });
      }
    } catch (error) {
      // logger.error(error);
      setState({ user: null, loading: false });
    }
  }, [setState]);

  useEffect(() => {
    // logger.log("hello start")
    checkUserSession();
    // logger.log("hello end")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ----------------------------------------------------------------------

  const checkAuthenticated = state.user ? 'authenticated' : 'unauthenticated';

  const status = state.loading ? 'loading' : checkAuthenticated;

  // logger.log("checkAuthenticated:", checkAuthenticated);
  // logger.log("status:", status);
  // logger.log("state:", state);
  
  const memoizedValue = useMemo(
    () => ({
      user: state.user
      ? {
        ...state.user,
        role: state.user?.role ?? 'admin',
      }
      : null,
      checkUserSession,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
    }),
    [checkUserSession, state.user, status]
  );
  // logger.log("memoizedValue:", memoizedValue);

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
