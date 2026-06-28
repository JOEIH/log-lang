import { Document, Page } from 'react-pdf';
import TranslationPopOver from '../translation/TranslationPopOver';
import { useTextSelection } from '@/hooks/useTextSelection';

interface PdfMainViewProps {
  fileUrl: string;
  onLoadSuccessFunc: ({ numPages }: { numPages: number }) => void;
  pageNumber: number;
}

export default function PdfMainView({
  fileUrl,
  onLoadSuccessFunc,
  pageNumber
}: PdfMainViewProps) {
  const { selectedText, selectedRect, handleMouseDown, handleMouseUp, clear } =
    useTextSelection();

  return (
    <div
      onMouseUp={handleMouseUp}
      onMouseDown={handleMouseDown}
    >
      <Document
        file={fileUrl}
        onLoadSuccess={onLoadSuccessFunc}
      >
        <Page
          scale={1.2}
          width={800}
          pageNumber={pageNumber}
          renderTextLayer={true}
          renderAnnotationLayer={false}
        />
      </Document>

      {selectedRect && selectedText && (
        <TranslationPopOver
          key={selectedText}
          selectedRect={selectedRect}
          selectedText={selectedText}
          onClose={clear}
        />
      )}
    </div>
  );
}
