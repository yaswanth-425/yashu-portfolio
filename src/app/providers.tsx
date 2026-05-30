'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { useState, useEffect } from 'react';
import { AuthModal } from '@/utils/auth/AuthModal';
import { useAuth } from '@/utils/auth/useAuth';
import { ErrorBoundary } from '@/components/ErrorBoundary';

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 30,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;
function getQueryClient() {
  if (typeof window === 'undefined') return makeQueryClient();
  if (!browserQueryClient) browserQueryClient = makeQueryClient();
  return browserQueryClient;
}

function AuthInitializer({ children }: { children: ReactNode }) {
  const { initiate } = useAuth();
  useEffect(() => { initiate(); }, [initiate]);
  return <>{children}</>;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => getQueryClient());
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthInitializer>
          {children}
          <AuthModal />
          <Toaster position="bottom-right" />
        </AuthInitializer>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
