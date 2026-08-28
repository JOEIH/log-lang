import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import VocabList from '@/components/features/vocab/VocabList';
import { VocabBaseOptions } from '@/hooks/vocab/useGetVocabs';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getVocabs } from '@/lib/utils/supabase/queries/server/vocab';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function VocabPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery({
    queryFn: ({ pageParam }) => getVocabs(pageParam),
    ...VocabBaseOptions
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <QuerySuspenseBoundary>
        <VocabList />
      </QuerySuspenseBoundary>
    </HydrationBoundary>
  );
}
