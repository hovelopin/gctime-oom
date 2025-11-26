'use client';

import {
  isServer,
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import React from 'react';

// Basic error type definitions
class NetworkException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkException';
  }
}

class CustomException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomException';
  }
}

// Error handling functions
export const handleUIError = (error: unknown, reset?: () => void) => {
  if (error instanceof CustomException) {
    console.error('Custom Error:', error.message);
    // Toast or notification display logic can be added here
    if (reset) reset(); // Call if reset function exists
    return;
  }

  if (error instanceof Error) {
    console.error('General Error:', error.message);
    // General error handling
    return;
  }

  console.error('Unknown Error:', error);
};

const handleError = (error: unknown) => {
  if (error instanceof NetworkException) {
    return true;
  }

  return false;
};

function makeQueryClient() {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1 * 60 * 1000, // 1 minute
        retry: false,
        retryOnMount: false,
        refetchOnWindowFocus: false,
        networkMode: 'offlineFirst',
        throwOnError: (error) => {
          console.log('queryError', error);
          return handleError(error);
        }
      },
      mutations: {
        networkMode: 'offlineFirst',
        onError: (error) => {
          handleUIError(error);
        },
        throwOnError: (error) => {
          return handleError(error);
        }
      }
    },
    queryCache: new QueryCache({
      onError: (error) => {
        handleUIError(error);
      }
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        console.log('mutationError', error);
        handleUIError(error);
      }
    })
  });

  return client;
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
