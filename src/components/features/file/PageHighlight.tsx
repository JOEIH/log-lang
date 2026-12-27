import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { Highlight } from '@/types/word';

interface PageHighlightProps {
  highlights: Highlight[];
  pageWidth: number;
  pageHeight: number;
}

export default function PageHighlight({
  highlights,
  pageWidth,
  pageHeight
}: PageHighlightProps) {
  return (
    <>
      {highlights.map((item) => {
        const rects = item.position.rects;

        // 같은 id를 가진 rect를 박스로 만듦(트리거 영역)
        const minX = Math.min(...rects.map((r) => r.x));
        const minY = Math.min(...rects.map((r) => r.y));
        const maxX = Math.max(...rects.map((r) => r.x + r.width));
        const maxY = Math.max(...rects.map((r) => r.y + r.height));

        // 툴팁박스
        return (
          <Popover key={item.id}>
            <PopoverTrigger
              openOnHover
              delay={100}
              closeDelay={100}
              nativeButton={false}
              aria-label={`${item.sourceText} 번역 보기`}
              render={
                <div
                  style={{
                    position: 'absolute',
                    left: minX * pageWidth,
                    top: minY * pageHeight,
                    width: (maxX - minX) * pageWidth,
                    height: (maxY - minY) * pageHeight,
                    zIndex: 10,
                    cursor: 'default'
                  }}
                >
                  {rects.map((rect, i) => (
                    <div
                      key={i}
                      style={{
                        position: 'absolute',
                        left: (rect.x - minX) * pageWidth,
                        top: (rect.y - minY) * pageHeight,
                        width: rect.width * pageWidth,
                        height: rect.height * pageHeight,
                        backgroundColor: 'rgba(231, 200, 63, 0.4)', // 하이라이트 색
                        pointerEvents: 'none' // 툴팁박스가 hover 전담
                      }}
                    />
                  ))}
                </div>
              }
            />
            <PopoverContent>
              <p className="text-base wrap-break-word break-keep">
                {item.translatedText}
              </p>
            </PopoverContent>
          </Popover>
        );
      })}
    </>
  );
}
