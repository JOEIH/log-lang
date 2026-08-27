import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import NoteListView from '@/components/features/note/NoteListView';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllNotes } from '@/lib/utils/supabase/queries/server/note';
import { OverviewNote } from '@/types/note';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function NotePage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['note', 'list'],
    queryFn: ({ pageParam }) => getAllNotes(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage: OverviewNote[]) =>
      lastPage.length < 15 ? undefined : lastPage[lastPage.length - 1].createdAt
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <NoteListView />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
