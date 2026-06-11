import { useRef, useState } from 'react';

export const useTextSelection = () => {
  const [selectedText, setSelectedText] = useState<string | null>(null);
  const [selectedRect, setSelectedRect] = useState<DOMRect | null>(null);

  const dragStartPoint = useRef(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    dragStartPoint.current = !!(e.target as HTMLElement).closest(
      '.react-pdf__Page__textContent'
    );
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-popover]')) return;

    // pdf 영역이 아니면 팝업 띄우지 않음
    const dragEndPoint = (e.target as HTMLElement).closest(
      '.react-pdf__Page__textContent'
    );
    if (!dragStartPoint.current || !dragEndPoint) {
      setSelectedRect(null);
      setSelectedText(null);
      return;
    }

    const selected = window.getSelection();
    const text = selected?.toString().trim();

    if (!selected || selected.isCollapsed || !text) {
      setSelectedRect(null);
      setSelectedText(null);
      return;
    }

    // 특수문자/공백만 있는 경우 무시(모든 letter/number 존재 여부까지 체크)
    if (!/[\p{L}\p{N}]/u.test(text)) {
      setSelectedRect(null);
      setSelectedText(null);
      return;
    }

    const range = selected.getRangeAt(0);
    setSelectedRect(range.getBoundingClientRect());
    setSelectedText(text);
  };

  // popover 닫기 함수
  const clear = () => {
    setSelectedRect(null);
    setSelectedText(null);
    window.getSelection()?.removeAllRanges();
  };

  return { selectedText, selectedRect, handleMouseDown, handleMouseUp, clear };
};
