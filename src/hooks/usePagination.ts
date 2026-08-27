import { useEffect, useRef } from 'react';

interface PaginationParams {
  hasNextPage: boolean;
  fetchNextPage: () => Promise<unknown>;
  isFetchingNextPage: boolean;
  isFetchNextPageError: boolean;
}

export const usePagination = ({
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
  isFetchNextPageError
}: PaginationParams) => {
  const observerTargetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = observerTargetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage &&
          !isFetchNextPageError
        ) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => {
      if (target) observer.disconnect();
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, isFetchNextPageError]);

  return {
    observerTargetRef
  };
};
