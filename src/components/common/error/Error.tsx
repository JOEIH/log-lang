'use client';

import { Button } from '@/components/ui/button';
import Error from 'next/error';

export default function GlobalError({
  error,
  reset
}: {
  error?: Error & { message?: string };
  reset: () => void;
}) {
  return (
    <div className="gap-4> flex h-screen flex-col items-center justify-center">
      <p>문제가 발생했습니다.</p>
      {error && <p>{error.message}</p>}
      <Button
        variant="destructive"
        onClick={reset}
      >
        다시 시도
      </Button>
    </div>
  );
}
