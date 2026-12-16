import { PositionWithPage } from '@/types/word';
import { Rect } from '@floating-ui/react';
import { RefObject, useCallback } from 'react';

/**
 *
 * @returns 문서에서 드래그된 위치(비율로 계산)
 */
export const useHighlightPosition = (
  pageRef: RefObject<HTMLDivElement | null>
) => {
  const calculatePosition = useCallback(
    (pageNumber: number, selectedRect: DOMRect[]): PositionWithPage | null => {
      const pageRect = pageRef.current?.getBoundingClientRect();
      if (!pageRect || selectedRect.length === 0) return null;

      // 정규화 전 픽셀 단위에 따라 조정하기 위해 3px정도의 오차는 허용
      const Y_TOLERANCE_PX = 3;

      // y값 기준으로 정렬
      const sorted = [...selectedRect].sort((a, b) => a.y - b.y || a.x - b.x);
      const lines: DOMRect[][] = [];

      for (const rect of sorted) {
        const targetLine = lines.find(
          (line) => Math.abs(line[0].y - rect.y) <= Y_TOLERANCE_PX
        );
        if (targetLine) {
          targetLine.push(rect);
        } else {
          lines.push([rect]);
        }
      }

      const rects: Rect[] = lines.map((line) => {
        const minX = Math.min(...line.map((r) => r.left));
        const maxX = Math.max(...line.map((r) => r.left + r.width));
        const minY = Math.min(...line.map((r) => r.top));
        const maxHeight = Math.max(...line.map((r) => r.height));

        return {
          x: (minX - pageRect.left) / pageRect.width,
          y: (minY - pageRect.top) / pageRect.height,
          width: (maxX - minX) / pageRect.width,
          height: maxHeight / pageRect.height
        };
      });

      return {
        page: pageNumber,
        rects
      };
    },
    [pageRef]
  );

  return { calculatePosition };
};
