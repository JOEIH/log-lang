import { getAllNotes } from '@/lib/utils/supabase/queries/client/note';
import { Cursor } from '@/types/common';
import { OverviewNote } from '@/types/note';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const getAllNotesQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['note', 'list'],
    queryFn: async ({ pageParam }) => await getAllNotes(pageParam),
    initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage) => {
      if (lastPage.length < 15) return undefined;
      const lastItem: OverviewNote = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });
};

export const useGetAllNotes = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getAllNotesQueryOptions());
  return { data: data.pages.flat(), ...rest };
};
