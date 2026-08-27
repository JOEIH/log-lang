import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import NoteListView from '@/components/features/note/NoteListView';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllNotes } from '@/lib/utils/supabase/queries/server/note';
import { Cursor } from '@/types/common';
import { OverviewNote } from '@/types/note';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function NotePage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['note', 'list'],
    queryFn: ({ pageParam }) => getAllNotes(pageParam),
    initialPageParam: null as Cursor | null,
    getNextPageParam: (lastPage: OverviewNote[]) => {
      if (lastPage.length < 15) return undefined;
      const lastItem: OverviewNote = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <NoteListView />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
