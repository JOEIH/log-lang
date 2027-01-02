import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import HomeFiles from '@/components/features/file/HomeFiles';
import HomeNotes from '@/components/features/note/HomeNotes';
import HomeVocabs from '@/components/features/vocab/HomeVocabs';
import Footer from '@/components/layouts/Footer';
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
      <div className="h-full min-h-0 flex-1 overflow-y-auto overscroll-none">
        <div className="flex min-h-full flex-col">
          <div className="flex-1">
            <div className="h-full min-h-0 flex-1 overflow-y-auto">
              {/* 파일: 배경은 전체 폭, 내용은 max-w-230 */}
              <div className="bg-olive-300">
                <div className="mx-auto max-w-230 px-4 pt-8 pb-11">
                  <QuerySuspenseBoundary>
                    <HomeFiles />
                  </QuerySuspenseBoundary>
                </div>
              </div>

              <div className="mx-auto flex max-w-230 flex-col gap-14 px-4 pt-8 pb-12">
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                  {/* 노트 */}
                  <QuerySuspenseBoundary>
                    <HomeNotes />
                  </QuerySuspenseBoundary>

                  {/* 단어 */}
                  <QuerySuspenseBoundary>
                    <HomeVocabs />
                  </QuerySuspenseBoundary>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </HydrationBoundary>
  );
}
