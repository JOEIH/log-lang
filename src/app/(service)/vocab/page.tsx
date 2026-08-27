import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import VocabList from '@/components/vocab/VocabList';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getVocabs } from '@/lib/utils/supabase/queries/server/vocab';
import { Vocab } from '@/types/vocab';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function VocabPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryKey: ['vocab'],
    queryFn: ({ pageParam }) => getVocabs(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage: Vocab[]) =>
      lastPage.length < 30 ? undefined : lastPage[lastPage.length - 1].createdAt
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <VocabList />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
