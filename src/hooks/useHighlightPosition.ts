import { WordPosition } from '@/types/word';
import { RefObject } from 'react';

/**
 *
 * @returns 문서에서 드래그된 위치(비율로 계산)
 */
export const useHighlightPosition = (
  pageRef: RefObject<HTMLDivElement | null>
) => {
  const calculatePosition = (
    pageNumber: number,
    selectedRect: DOMRect
  ): WordPosition | null => {
    const pageRect = pageRef.current?.getBoundingClientRect();
    if (!pageRect) return null;

    return {
      page: pageNumber,
      x: (selectedRect.left - pageRect.left) / pageRect.width,
      y: (selectedRect.top - pageRect.top) / pageRect.height,
      width: selectedRect.width / pageRect.width,
      height: selectedRect.height / pageRect.height
    };
  };

  return { calculatePosition };
};
