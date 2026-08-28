import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import FileDetailView from '@/components/features/file/FileDetailView';
import { BaseGetFileDetailOption } from '@/hooks/file/useGetFileDetail';
import { BaseGetHighlightOption } from '@/hooks/file/useGetHighlight';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getFile } from '@/lib/utils/supabase/queries/server/files';
import { getHighlight } from '@/lib/utils/supabase/queries/server/position';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function PdfFile({
  params
}: {
  params: Promise<{ fileId: string }>;
}) {
  const { fileId } = await params;
  const queryClient = getQueryClient();
  await Promise.all([
    queryClient.prefetchQuery({
      ...BaseGetFileDetailOption(fileId),
      queryFn: () => getFile(fileId)
    }),
    queryClient.prefetchQuery({
      ...BaseGetHighlightOption(fileId),
      queryFn: () => getHighlight(fileId)
    })
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <FileDetailView fileId={fileId} />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
