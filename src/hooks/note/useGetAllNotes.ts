import { getAllNotes } from '@/lib/utils/supabase/queries/client/note';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const getAllNotesQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['note', 'list'],
    queryFn: async ({ pageParam }) => await getAllNotes(pageParam),
    initialPageParam: null as string | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage) =>
      lastPage.length < 15 ? undefined : lastPage[lastPage.length - 1].createdAt
  });
};

export const useGetAllNotes = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getAllNotesQueryOptions());
  return { data: data.pages.flat(), ...rest };
};
