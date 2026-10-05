import { PositionWithPage } from '@/types/word';
import { RefObject, useRef, useState } from 'react';
import { useHighlightPosition } from './useHighlightPosition';

interface TextSelectionProps {
  pdfSizeRef: RefObject<HTMLDivElement | null>;
  pageNumber: number;
}

export const useTextSelection = ({
  pdfSizeRef,
  pageNumber
}: TextSelectionProps) => {
  const [selectedText, setSelectedText] = useState<string | null>(null);
  const [selectedRect, setSelectedRect] = useState<DOMRect[] | null>(null);
  const [isOpenPopOver, setIsOpenPopOver] = useState(false);
  const { calculatePosition } = useHighlightPosition(pdfSizeRef);
  const [wordPosition, setWordPosition] = useState<PositionWithPage | null>(
    null
  );
  const selectedRangeRef = useRef<Range | null>(null);

  const dragStartPoint = useRef(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    dragStartPoint.current = !!(e.target as HTMLElement).closest(
      '.react-pdf__Page__textContent'
    );
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    // 모달 안에서 발생한 이벤트면 무시
    if ((e.target as HTMLElement).closest('[data-popover], [data-lang-list]'))
      return;

    // pdf 영역이 아니면 팝업 띄우지 않음
    const dragEndPoint = (e.target as HTMLElement).closest(
      '.react-pdf__Page__textContent'
    );

    // 드래그 시작점과 끝점이 없으면 띄우지 않음
    if (!dragStartPoint.current || !dragEndPoint) return;

    const selected = window.getSelection();
    const text = selected?.toString().trim();

    // 선택된 부분이 없으면 띄우지 않음
    if (!selected || selected.isCollapsed || !text) return;

    // 특수문자/공백만 있는 경우 무시(모든 letter/number 존재 여부까지 체크)
    if (!/[\p{L}\p{N}]/u.test(text)) return;

    // 위 조건을 모두 충족했을 때만 selected 요소들을 채우고 팝업이 열림
    const range = selected.getRangeAt(0).cloneRange();
    selectedRangeRef.current = range;
    const rects = Array.from(range.getClientRects()).filter(
      (r) => r.width > 0 && r.height > 0
    );

    setSelectedRect(rects);
    setSelectedText(text);

    const position = calculatePosition(pageNumber, rects);
    setWordPosition(position);
    setIsOpenPopOver(true);
  };

  // 텍스트 선택 초기화
  const clear = () => {
    setSelectedRect(null);
    setSelectedText(null);
    window.getSelection()?.removeAllRanges();
  };

  // 팝오버까지 닫기
  const closePopOver = () => {
    setIsOpenPopOver(false);
    setSelectedRect(null);
    setSelectedText(null);
    window.getSelection()?.removeAllRanges();
  };

  return {
    selectedRangeRef,
    selectedText,
    selectedRect,
    handleMouseDown,
    handleMouseUp,
    clear,
    isOpenPopOver,
    closePopOver,
    wordPosition
  };
};
