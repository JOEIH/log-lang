import PdfViewerWrapper from '@/components/features/pdf/PdfViewerWrapper';
import { getGetPresignedUrl } from '@/lib/r2';
import { formatDate } from '@/lib/utils/date';
import { getFile } from '@/lib/utils/supabase/queries/server/files';

export default async function PdfFile({
  params
}: {
  params: Promise<{ fileId: string }>;
}) {
  const { fileId } = await params;
  const data = await getFile(fileId);
  const presignedUrl = await getGetPresignedUrl(data.r2Key);

  return (
    <div>
      <header>
        <p>{data.fileName}</p>
        <p>생성일: {formatDate(data.createdAt)}</p>
        <p>만료일: {data.expiresAt ? formatDate(data.expiresAt) : '만료됨'}</p>
      </header>
      <PdfViewerWrapper
        fileUrl={presignedUrl}
        fileId={fileId}
      />
    </div>
  );
}
