import { flip, offset, shift, useFloating } from '@floating-ui/react';
import { useEffect } from 'react';

interface TranslationPopOverProps {
  selectedRect: DOMRect;
  selectedText: string;
  onClose: () => void;
}

export default function TranslationPopOver({
  selectedRect,
  selectedText,
  onClose
}: TranslationPopOverProps) {
  const { refs, floatingStyles } = useFloating({
    placement: 'bottom',
    middleware: [offset(8), flip(), shift({ padding: 8 })]
  });

  useEffect(() => {
    refs.setPositionReference({
      getBoundingClientRect: () => selectedRect
    });
  }, [selectedRect, refs]);

  return (
    <div
      ref={(node) => refs.setFloating(node)}
      style={floatingStyles}
      data-popover
      className="z-100 max-w-200 rounded-lg bg-gray-300 p-3"
    >
      <p>{selectedText}</p>
      <button onClick={onClose}>닫기</button>
    </div>
  );
}
