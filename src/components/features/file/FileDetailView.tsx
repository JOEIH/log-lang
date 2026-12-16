'use client';

import PdfViewerWrapper from '../pdf/PdfViewerWrapper';
import { useGetPresignedUrl } from '@/hooks/file/useGetPresignedUrl';
import GlobalError from '@/components/common/error/Error';
import FileHeader from './FileHeader';
import { Spinner } from '@/components/ui/spinner';
import { useEffect } from 'react';
import { useModalStore } from '@/lib/store/useModalStore';

export default function FileDetailView({ fileId }: { fileId: string }) {
  const {
    data: presignedUrl,
    isPending: isUrlPending,
    isError: isUrlError,
    refetch: refetchUrl
  } = useGetPresignedUrl(fileId);
  const { open } = useModalStore();

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

  useEffect(() => {
    if (isMobile)
      open({
        type: 'warn',
        props: {
          description:
            '아직 모바일에서는 PDF 뷰어 및 텍스트 선택이 어려울 수 있습니다!\n PC에서 이용하시는 것을 권장해요 :)'
        }
      });
  }, [isMobile, open]);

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
