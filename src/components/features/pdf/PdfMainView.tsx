import { Document, Page } from 'react-pdf';
import TranslationPopOver from '../translation/TranslationPopOver';
import { useTextSelection } from '@/hooks/useTextSelection';
import { useTranslationStore } from '@/lib/store/useTranslationStore';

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
  const { targetLang, setTargetLang } = useTranslationStore();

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
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          onClose={clear}
        />
      )}
    </div>
  );
}
