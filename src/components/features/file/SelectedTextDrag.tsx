import { Rect } from '@floating-ui/react';

interface SelectedDragProps {
  position: Rect[];
  pageWidth: number;
  pageHeight: number;
}

export default function SelectedTextDrag({
  position,
  pageWidth,
  pageHeight
}: SelectedDragProps) {
  return (
    <>
      {position.map((rect, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: rect.x * pageWidth,
            top: rect.y * pageHeight,
            width: rect.width * pageWidth,
            height: rect.height * pageHeight,
            backgroundColor: 'rgba(247, 146, 54, 0.4)', // 하이라이트 색
            zIndex: 10,
            pointerEvents: 'none'
          }}
        />
      ))}
    </>
  );
}
