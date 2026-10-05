import { groupingVocabsByDate } from '@/lib/utils/groupingVocabsByDate';
import { getVocabs } from '@/lib/utils/supabase/queries/client/vocab';
import { Cursor } from '@/types/common';
import { Vocab, VocabList } from '@/types/vocab';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';
import { useMemo } from 'react';

export const VocabBaseOptions = {
  queryKey: ['vocab', 'list'],
  initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
  getNextPageParam: (lastPage: VocabList) => {
    if (lastPage.vocabs.length < 30) return undefined;
    const lastItem: Vocab = lastPage.vocabs[lastPage.vocabs.length - 1];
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
  const flatData = data.pages.flatMap((page) => page.vocabs);
  const groupByDate = useMemo(() => groupingVocabsByDate(flatData), [flatData]);

  return {
    data: { vocabs: groupByDate, totalCount: data.pages[0].totalCount ?? 0 },
    ...rest
  };
};
