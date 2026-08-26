'use client';

import { QueryErrorResetBoundary } from '@tanstack/react-query';
import React, { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { SpinnerCustom } from './SpinnerCustom';
import GlobalError from './error/Error';

export default function QuerySuspenseBoundary({
  children,
  loadingFallback,
  errorFallback
}: {
  children: React.ReactNode;
  loadingFallback?: React.ReactNode;
  errorFallback?: (props: {
    resetErrorBoundary: () => void;
  }) => React.ReactNode;
}) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallbackRender={
            errorFallback ??
            (({ resetErrorBoundary }) => (
              <GlobalError reset={resetErrorBoundary} />
            ))
          }
        >
          <Suspense fallback={loadingFallback ?? <SpinnerCustom />}>
            {children}
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
