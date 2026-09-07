import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import HomeFiles from '@/components/features/file/HomeFiles';
import HomeNotes from '@/components/features/note/HomeNotes';
import HomeVocabs from '@/components/features/vocab/HomeVocabs';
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
      <div className="h-full p-8">
        <div className="flex h-full flex-col gap-6 overflow-hidden overscroll-none py-5">
          {/* 파일 */}
          <QuerySuspenseBoundary>
            <HomeFiles />
          </QuerySuspenseBoundary>

          <div className="flex h-full min-h-0 flex-1 items-start gap-10">
            {/* 노트 */}
            <div className="h-full min-h-0 flex-2">
              <QuerySuspenseBoundary>
                <HomeNotes />
              </QuerySuspenseBoundary>
            </div>

            {/* 단어 */}
            <div className="h-full min-h-0 flex-3">
              <QuerySuspenseBoundary>
                <HomeVocabs />
              </QuerySuspenseBoundary>
            </div>
          </div>
        </div>
      </div>
    </HydrationBoundary>
  );
}
