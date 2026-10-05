import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import FileListView from '@/components/features/file/FileListView';
import { BaseGetAllFilesOptions } from '@/hooks/file/useGetAllFile';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllFiles } from '@/lib/utils/supabase/queries/server/files';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function DocumentsPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    ...BaseGetAllFilesOptions,
    queryFn: ({ pageParam }) => getAllFiles(pageParam)
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="flex h-full w-full flex-col">
        <QuerySuspenseBoundary>
          <FileListView />
        </QuerySuspenseBoundary>
      </div>
    </HydrationBoundary>
  );
}
