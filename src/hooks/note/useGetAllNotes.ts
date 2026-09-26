import { getAllNotes } from '@/lib/utils/supabase/queries/client/note';
import { Cursor } from '@/types/common';
import { NoteList, OverviewNote } from '@/types/note';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const BaseGetAllNotesOptions = {
  queryKey: ['note', 'list'],
  initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
  getNextPageParam: (lastPage: NoteList) => {
    if (lastPage.notes.length < 15) return undefined;
    const lastItem: OverviewNote = lastPage.notes[lastPage.notes.length - 1];
    return { createdAt: lastItem.createdAt, id: lastItem.id };
  }
};

export const useGetAllNotes = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(
    infiniteQueryOptions({
      ...BaseGetAllNotesOptions,
      queryFn: async ({ pageParam }) => await getAllNotes(pageParam)
    })
  );
  return {
    data: {
      notes: data.pages.flatMap((page) => page.notes),
      totalCount: data.pages[0].totalCount ?? 0
    },
    ...rest
  };
};
