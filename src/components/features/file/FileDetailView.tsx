'use client';

import PdfViewerWrapper from '../pdf/PdfViewerWrapper';
import { useGetPresignedUrl } from '@/hooks/file/useGetPresignedUrl';
import { SpinnerCustom } from '@/components/common/SpinnerCustom';
import GlobalError from '@/components/common/error/Error';
import FileHeader from './FileHeader';

export default function FileDetailView({ fileId }: { fileId: string }) {
  const {
    data: presignedUrl,
    isPending: isUrlPending,
    isError: isUrlError,
    refetch: refetchUrl
  } = useGetPresignedUrl(fileId);

  return (
    <div className="relative flex h-dvh w-full flex-col">
      <FileHeader fileId={fileId} />

      {isUrlPending && <SpinnerCustom />}
      {isUrlError && <GlobalError reset={refetchUrl} />}
      {presignedUrl && !isUrlError && (
        <div className="min-h-0 flex-1">
          <PdfViewerWrapper
            fileUrl={presignedUrl}
            fileId={fileId}
          />
        </div>
      )}
    </div>
  );
}
