import { InfiniteData } from '@tanstack/react-query';
import { useState } from 'react';

interface PaginationParams<T> {
  data: InfiniteData<T[]>;
  hasNextPage: boolean;
  fetchNextPage: () => Promise<unknown>;
}

export const usePagination = <T>({
  data,
  hasNextPage,
  fetchNextPage
}: PaginationParams<T>) => {
  const [pageIndex, setPageIndex] = useState<number>(0);

  const currentPageItems = data.pages[pageIndex] ?? [];
  const isLastFetched = pageIndex === data.pages.length - 1;

  // 다음 페이지로
  const handleNext = async () => {
    if (isLastFetched && hasNextPage) {
      await fetchNextPage();
    }
    setPageIndex((prev) => prev + 1);
  };

  // 이전 페이지로
  const handlePrev = async () => {
    setPageIndex((prev) => Math.max(prev - 1, 0));
  };

  const canMoveNext = !isLastFetched || hasNextPage;
  const canMovePrev = pageIndex > 0;

  return {
    currentPageItems,
    handleNext,
    handlePrev,
    canMoveNext,
    canMovePrev,
    pageIndex
  };
};
