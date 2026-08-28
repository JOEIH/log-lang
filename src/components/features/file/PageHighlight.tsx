import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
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
      {highlights.map((item) => (
        <Tooltip key={item.id}>
          <TooltipTrigger
            style={{
              position: 'absolute',
              left: item.position.x * pageWidth,
              top: item.position.y * pageHeight,
              width: item.position.width * pageWidth,
              height: item.position.height * pageHeight,
              backgroundColor: 'rgba(255, 230, 100, 0.4)', // 하이라이트 색
              pointerEvents: 'auto', // hover 감지
              zIndex: 10,
              cursor: 'default'
            }}
          ></TooltipTrigger>
          <TooltipContent>
            <p className="text-base">{item.translatedText}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </>
  );
}
