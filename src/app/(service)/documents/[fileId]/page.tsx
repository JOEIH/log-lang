import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import FileDetailView from '@/components/features/file/FileDetailView';
import { BaseGetFileDetailOption } from '@/hooks/file/useGetFileDetail';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getFile } from '@/lib/utils/supabase/queries/server/files';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function PdfFile({
  params
}: {
  params: Promise<{ fileId: string }>;
}) {
  const { fileId } = await params;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    ...BaseGetFileDetailOption(fileId),
    queryFn: () => getFile(fileId)
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <FileDetailView fileId={fileId} />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
