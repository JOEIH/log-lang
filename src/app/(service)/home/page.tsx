import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import HomeFiles from '@/components/features/file/HomeFiles';
import { BaseGetHomeFilesOption } from '@/hooks/file/useGetHomeFiles';
import { BaseGetHomeNotesOption } from '@/hooks/note/useGetHomeNotes';
import { BaseGetHomeVocabsOption } from '@/hooks/vocab/useGetHomeVocabs';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getHomeFiles } from '@/lib/utils/supabase/queries/server/files';
import { getHomeNotes } from '@/lib/utils/supabase/queries/server/note';
import { getHomeVocabs } from '@/lib/utils/supabase/queries/server/vocab';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function Home() {
  const queryClient = getQueryClient();
  await Promise.all([
    queryClient.prefetchQuery({
      ...BaseGetHomeFilesOption(),
      queryFn: () => getHomeFiles()
    }),
    queryClient.prefetchQuery({
      ...BaseGetHomeNotesOption(),
      queryFn: () => getHomeNotes()
    }),
    queryClient.prefetchQuery({
      ...BaseGetHomeVocabsOption(),
      queryFn: () => getHomeVocabs()
    })
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="flex flex-col gap-12 py-5">
        <QuerySuspenseBoundary>
          <HomeFiles />
        </QuerySuspenseBoundary>
      </div>
    </HydrationBoundary>
  );
}
