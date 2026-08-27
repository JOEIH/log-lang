import { getVocabs } from '@/lib/utils/supabase/queries/client/vocab';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const getVocabsQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['vocab'],
    queryFn: async ({ pageParam }) => await getVocabs(pageParam),
    initialPageParam: null as string | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage) =>
      lastPage.length < 30 ? undefined : lastPage[lastPage.length - 1].createdAt
  });
};

export const useGetVocabs = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getVocabsQueryOptions());
  return { data: data.pages.flat(), ...rest };
};
