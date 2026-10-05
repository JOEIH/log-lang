import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import NoteDetailView from '@/components/features/note/NoteDetailView';
import { BaseGetNoteDetailOption } from '@/hooks/note/useGetNoteDetail';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getNoteDetail } from '@/lib/utils/supabase/queries/server/note';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function Note({
  params
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    ...BaseGetNoteDetailOption(noteId),
    queryFn: () => getNoteDetail(noteId)
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <NoteDetailView noteId={noteId} />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
