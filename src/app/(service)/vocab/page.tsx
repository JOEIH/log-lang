import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import VocabList from '@/components/vocab/VocabList';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getVocabs } from '@/lib/utils/supabase/queries/server/vocab';
import { Cursor } from '@/types/common';
import { Vocab } from '@/types/vocab';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function VocabPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['vocab', 'list'],
    queryFn: ({ pageParam }) => getVocabs(pageParam),
    initialPageParam: null as Cursor | null,
    getNextPageParam: (lastPage: Vocab[]) => {
      if (lastPage.length < 30) return undefined;
      const lastItem: Vocab = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <VocabList />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
