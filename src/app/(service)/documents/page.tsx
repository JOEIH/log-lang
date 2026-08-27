import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import FileListView from '@/components/features/file/FileListView';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllFiles } from '@/lib/utils/supabase/queries/server/files';
import { Cursor } from '@/types/common';
import { FileListItem } from '@/types/file';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function DocumentsPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['file', 'list'],
    queryFn: ({ pageParam }) => getAllFiles(pageParam),
    initialPageParam: null as Cursor | null,
    getNextPageParam: (lastPage: FileListItem[]) => {
      if (lastPage.length < 15) return undefined;
      const lastItem: FileListItem = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <FileListView />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
