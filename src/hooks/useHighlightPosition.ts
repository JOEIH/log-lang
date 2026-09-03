import { PositionWithPage } from '@/types/word';
import { Rect } from '@floating-ui/react';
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
    selectedRect: DOMRect[]
  ): PositionWithPage | null => {
    const pageRect = pageRef.current?.getBoundingClientRect();
    if (!pageRect || selectedRect.length === 0) return null;

    const rects: Rect[] = selectedRect.map((rect) => ({
      x: (rect.left - pageRect.left) / pageRect.width,
      y: (rect.top - pageRect.top) / pageRect.height,
      width: rect.width / pageRect.width,
      height: rect.height / pageRect.height
    }));

    return {
      page: pageNumber,
      rects
    };
  };

  return { calculatePosition };
};
