import { getNoteDetail } from '@/lib/utils/supabase/queries/client/note';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetNoteDetailOption = (noteId: string) => ({
  queryKey: ['note', 'detail', noteId]
});

export const useGetNoteDetail = (noteId: string) => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetNoteDetailOption(noteId),
      queryFn: async () => await getNoteDetail(noteId)
    })
  );
};
