import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import FileListView from '@/components/features/file/FileListView';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllFiles } from '@/lib/utils/supabase/queries/server/files';
import { FileListItem } from '@/types/file';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function DocumentsPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['file', 'list'],
    queryFn: ({ pageParam }) => getAllFiles(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage: FileListItem[]) =>
      lastPage.length < 15 ? undefined : lastPage[lastPage.length - 1].createdAt
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <FileListView />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
