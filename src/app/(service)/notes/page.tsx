import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import NoteListView from '@/components/features/note/NoteListView';
import { BaseGetAllNotesOptions } from '@/hooks/note/useGetAllNotes';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getAllNotes } from '@/lib/utils/supabase/queries/server/note';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function NotePage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    ...BaseGetAllNotesOptions,
    queryFn: ({ pageParam }) => getAllNotes(pageParam)
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <NoteListView />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
