import { Document, Page } from 'react-pdf';
import TranslationPopOver from '../translation/TranslationPopOver';
import { useTextSelection } from '@/hooks/useTextSelection';
import { useHighlightPosition } from '@/hooks/useHighlightPosition';
import { useGetHighlight } from '@/hooks/file/useGetHighlight';
import PageHighlight from '../file/PageHighlight';
import { useMemo } from 'react';
import { Highlight } from '@/types/word';
import { useGetPdfViewSize } from '@/hooks/file/useGetPdfViewSize';

interface PdfMainViewProps {
  fileUrl: string;
  fileId: string;
  onLoadSuccessFunc: ({ numPages }: { numPages: number }) => void;
  pageNumber: number;
  scale: number;
}

export default function PdfMainView({
  fileUrl,
  fileId,
  onLoadSuccessFunc,
  pageNumber,
  scale
}: PdfMainViewProps) {
  const { selectedText, selectedRect, handleMouseDown, handleMouseUp, clear } =
    useTextSelection();
  const { data: highlight } = useGetHighlight(fileId);
  const { size, pageRef: pdfSizeRef, setSize } = useGetPdfViewSize();
  const { calculatePosition } = useHighlightPosition(pdfSizeRef);

  const onPageRenderSuccess = () => {
    if (pdfSizeRef.current) {
      const rect = pdfSizeRef.current.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    }
  };

  const highlightByPage = useMemo(() => {
    if (!highlight) return new Map<number, Highlight[]>();
    return highlight.reduce((map, item) => {
      const page = item.position.page;
      if (!map.has(page)) map.set(page, []);
      map.get(page)!.push(item);
      return map;
    }, new Map<number, Highlight[]>());
  }, [highlight]);

  // 문서에서 단어의 위치
  const wordPosition = selectedRect
    ? calculatePosition(pageNumber, selectedRect)
    : null;

  return (
    <div
      onMouseUp={handleMouseUp}
      onMouseDown={handleMouseDown}
    >
      <Document
        file={fileUrl}
        onLoadSuccess={onLoadSuccessFunc}
      >
        <div
          ref={pdfSizeRef}
          style={{ position: 'relative' }}
        >
          <Page
            scale={scale}
            width={800}
            pageNumber={pageNumber}
            renderTextLayer={true}
            renderAnnotationLayer={false}
            onRenderSuccess={onPageRenderSuccess}
          />
          {size.width > 0 && (
            <PageHighlight
              highlights={highlightByPage.get(pageNumber) ?? []}
              pageWidth={size.width}
              pageHeight={size.height}
            />
          )}
        </div>
      </Document>

      {selectedRect && selectedText && wordPosition && (
        <TranslationPopOver
          key={selectedText}
          fileId={fileId}
          selectedRect={selectedRect}
          selectedText={selectedText}
          wordPosition={wordPosition}
          onClose={clear}
        />
      )}
    </div>
  );
}
