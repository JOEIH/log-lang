import { Document, Page } from 'react-pdf';
import TranslationPopOver from '../translation/TranslationPopOver';
import { useTextSelection } from '@/hooks/useTextSelection';
import { useHighlightPosition } from '@/hooks/useHighlightPosition';

interface PdfMainViewProps {
  fileUrl: string;
  fileId: string;
  onLoadSuccessFunc: ({ numPages }: { numPages: number }) => void;
  pageNumber: number;
}

export default function PdfMainView({
  fileUrl,
  fileId,
  onLoadSuccessFunc,
  pageNumber
}: PdfMainViewProps) {
  const { selectedText, selectedRect, handleMouseDown, handleMouseUp, clear } =
    useTextSelection();
  const { pageRef, calculatePosition } = useHighlightPosition();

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
          ref={pageRef}
          style={{ position: 'relative' }}
        >
          <Page
            scale={1.2}
            width={800}
            pageNumber={pageNumber}
            renderTextLayer={true}
            renderAnnotationLayer={false}
          />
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
