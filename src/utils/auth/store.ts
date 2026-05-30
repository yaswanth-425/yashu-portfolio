import { create } from 'zustand';

const AUTH_KEY = 'anything-auth';

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
}

export interface Auth {
  jwt: string;
  user: User;
}

interface AuthState {
  isReady: boolean;
  auth: Auth | null;
  setAuth: (auth: Auth | null) => void;
}

interface AuthModalState {
  isOpen: boolean;
  mode: 'signup' | 'signin';
  open: (options?: { mode?: 'signup' | 'signin' }) => void;
  close: () => void;
}

function persistAuth(auth: Auth | null) {
  if (typeof window === 'undefined') return;
  if (auth) {
    try { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); } catch {}
  } else {
    try { localStorage.removeItem(AUTH_KEY); } catch {}
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  isReady: false,
  auth: null,
  setAuth: (auth) => {
    persistAuth(auth);
    set({ auth });
  },
}));

export const useAuthModal = create<AuthModalState>((set) => ({
  isOpen: false,
  mode: 'signup',
  open: (options) => set({ isOpen: true, mode: options?.mode ?? 'signup' }),
  close: () => set({ isOpen: false }),
}));
