'use client';

import PdfViewerWrapper from '../pdf/PdfViewerWrapper';
import { useGetPresignedUrl } from '@/hooks/file/useGetPresignedUrl';
import GlobalError from '@/components/common/error/Error';
import FileHeader from './FileHeader';
import { Spinner } from '@/components/ui/spinner';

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

      <div className="min-h-0 flex-1">
        {isUrlPending && (
          <Spinner className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2" />
        )}
        {isUrlError && <GlobalError reset={refetchUrl} />}
        {presignedUrl && !isUrlError && (
          <PdfViewerWrapper
            fileUrl={presignedUrl}
            fileId={fileId}
          />
        )}
      </div>
    </div>
  );
}
