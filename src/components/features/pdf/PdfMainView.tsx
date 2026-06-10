import { Document, Page } from 'react-pdf';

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
  return (
    <Document
      file={fileUrl}
      onLoadSuccess={onLoadSuccessFunc}
    >
      <Page
        width={800}
        pageNumber={pageNumber}
        renderTextLayer={true}
        renderAnnotationLayer={false}
      />
    </Document>
  );
}
