'use client';
import { useCallback, useEffect } from 'react';
import { type Auth, useAuthStore, useAuthModal } from './store';

const AUTH_KEY = 'anything-auth';

interface UseAuthReturn {
  isReady: boolean;
  isAuthenticated: boolean | null;
  signIn: () => void;
  signOut: () => void;
  signUp: () => void;
  auth: Auth | null;
  setAuth: (auth: Auth | null) => void;
  initiate: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const { isReady, auth, setAuth } = useAuthStore();
  const { open, close } = useAuthModal();

  const initiate = useCallback(() => {
    try {
      const stored = typeof window !== 'undefined' ? localStorage.getItem(AUTH_KEY) : null;
      useAuthStore.setState({
        auth: stored ? (JSON.parse(stored) as Auth) : null,
        isReady: true,
      });
    } catch {
      useAuthStore.setState({ auth: null, isReady: true });
    }
  }, []);

  const signIn = useCallback(() => open({ mode: 'signin' }), [open]);
  const signUp = useCallback(() => open({ mode: 'signup' }), [open]);
  const signOut = useCallback(() => { setAuth(null); close(); }, [setAuth, close]);

  return { isReady, isAuthenticated: isReady ? !!auth : null, signIn, signOut, signUp, auth, setAuth, initiate };
};

interface UseRequireAuthOptions {
  mode?: 'signup' | 'signin';
}

export const useRequireAuth = (options?: UseRequireAuthOptions): UseAuthReturn => {
  const authReturn = useAuth();
  const { open } = useAuthModal();
  useEffect(() => {
    if (!authReturn.isAuthenticated && authReturn.isReady) {
      open({ mode: options?.mode });
    }
  }, [authReturn.isAuthenticated, authReturn.isReady, open, options?.mode]);
  return authReturn;
};

export default useAuth;
