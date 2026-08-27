import { groupingVocabsByDate } from '@/lib/utils/groupingVocabsByDate';
import { getVocabs } from '@/lib/utils/supabase/queries/client/vocab';
import { Cursor } from '@/types/common';
import { Vocab } from '@/types/vocab';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';
import { useMemo } from 'react';

export const VocabBaseOptions = {
  queryKey: ['vocab', 'list'],
  initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
  getNextPageParam: (lastPage: Vocab[]) => {
    if (lastPage.length < 30) return undefined;
    const lastItem: Vocab = lastPage[lastPage.length - 1];
    return { createdAt: lastItem.createdAt, id: lastItem.id };
  }
};

export const useGetVocabs = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(
    infiniteQueryOptions({
      ...VocabBaseOptions,
      queryFn: async ({ pageParam }) => await getVocabs(pageParam)
    })
  );
  const flatData = data.pages.flat();
  const groupByDate = useMemo(() => groupingVocabsByDate(flatData), [flatData]);

  return { data: groupByDate, ...rest };
};
