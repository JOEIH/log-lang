'use client';

import dynamic from 'next/dynamic';

const PdfViewer = dynamic(() => import('@/components/features/pdf/PdfViewer'), {
  ssr: false
});

export default function PdfViewerWrapper({ fileUrl }: { fileUrl: string }) {
  return <PdfViewer fileUrl={fileUrl} />;
}
