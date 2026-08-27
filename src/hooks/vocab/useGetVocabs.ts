import { groupingVocabsByDate } from '@/lib/utils/groupingVocabsByDate';
import { getVocabs } from '@/lib/utils/supabase/queries/client/vocab';
import { Cursor } from '@/types/common';
import { Vocab } from '@/types/vocab';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';
import { useMemo } from 'react';

export const getVocabsQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['vocab', 'list'],
    queryFn: async ({ pageParam }) => await getVocabs(pageParam),
    initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage) => {
      if (lastPage.length < 30) return undefined;
      const lastItem: Vocab = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });
};

export const useGetVocabs = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getVocabsQueryOptions());
  const flatData = data.pages.flat();
  const groupByDate = useMemo(() => groupingVocabsByDate(flatData), [flatData]);

  return { data: groupByDate, ...rest };
};
