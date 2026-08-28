'use client';

import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import PdfViewerWrapper from '../pdf/PdfViewerWrapper';
import { useGetPresignedUrl } from '@/hooks/file/useGetPresignedUrl';
import { formatDate } from '@/lib/utils/date';
import { SpinnerCustom } from '@/components/common/SpinnerCustom';
import GlobalError from '@/components/common/error/Error';

export default function FileDetailView({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);
  const {
    data: presignedUrl,
    isPending: isUrlPending,
    isError: isUrlError,
    refetch: refetchUrl
  } = useGetPresignedUrl(file.fileId);

  return (
    <div>
      <header>
        <p>{file.fileName}</p>
        <p>생성일: {formatDate(file.createdAt)}</p>
        <p>만료일: {file.expiresAt ? formatDate(file.expiresAt) : '만료됨'}</p>
      </header>
      {isUrlPending && <SpinnerCustom />}
      {isUrlError && <GlobalError reset={refetchUrl} />}
      {presignedUrl && !isUrlError && (
        <PdfViewerWrapper
          fileUrl={presignedUrl}
          fileId={fileId}
        />
      )}
    </div>
  );
}
