'use client';

import { useMemo, useState } from 'react';
import { useGetAllFile } from '@/hooks/file/useGetAllFile';
import { Button } from '@/components/ui/button';
import { Grid2x2, Rows3 } from 'lucide-react';
import { usePagination } from '@/hooks/usePagination';
import AddFileButton from './AddFileButton';
import { getExpireSoon } from '@/lib/utils/date';
import FileListRowView from './FileListRowView';
import FileListGridView from './FileListGridView';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

export default function FileListView() {
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError
  } = useGetAllFile();
  const { observerTargetRef } = usePagination({
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError
  });
  const [view, setView] = useState<'list' | 'grid'>('list');
  const expireSoonCount = useMemo(() => {
    const soon = data.files.filter((item) =>
      getExpireSoon(item.expiresAt ?? '')
    );
    return soon.length;
  }, [data.files]);

  return (
    <div className="bg-background flex h-full min-h-0 w-full flex-col gap-4">
      <div className="mx-auto flex w-full max-w-230 flex-none flex-col gap-6 px-8 pt-7">
        <div className="flex items-end justify-between">
          <div className="flex w-full flex-1 flex-col gap-1">
            <p className="text-deep font-serif text-[27px] font-semibold">
              저장된 파일
            </p>
            <p className="text-muted text-sm">
              {data.totalCount}개 파일 &middot; 만료 임박 {expireSoonCount}개
            </p>
          </div>

          <div className="self-end">
            <AddFileButton />
          </div>
        </div>

        <nav className="bg-surface border-line flex w-fit gap-1 self-end rounded-lg border p-1">
          {/* 추후 정렬 기능 추가 */}
          <Button
            variant="ghost"
            onClick={() => setView('list')}
            aria-pressed={view === 'list'}
            className={cn(
              'flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-[13px] transition-colors',
              view === 'list'
                ? 'bg-card text-deep hover:bg-card font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-mute hover:text-ink font-normal hover:bg-transparent'
            )}
          >
            <Rows3
              size={16}
              strokeWidth={1.8}
            />
            행 보기
          </Button>

          <Button
            variant="ghost"
            onClick={() => setView('grid')}
            aria-pressed={view === 'grid'}
            className={cn(
              'flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-[13px] transition-colors',
              view === 'grid'
                ? 'bg-card text-deep hover:bg-card font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-mute hover:text-ink font-normal hover:bg-transparent'
            )}
          >
            <Grid2x2
              size={16}
              strokeWidth={1.8}
            />
            그리드 보기
          </Button>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-230 px-8 py-1">
        <hr className="bg-line h-px border-transparent" />
      </div>

      <div className="min-h-0 flex-1 overflow-y-scroll">
        <div className="mx-auto w-full max-w-230 px-8 pb-18">
          {view === 'list' ? (
            <FileListRowView data={data.files} />
          ) : (
            <FileListGridView data={data.files} />
          )}

          {hasNextPage && (
            <>
              {isFetchNextPageError && (
                <div className="flex w-full flex-col items-center justify-center gap-2 py-5">
                  <p className="text-brand-gray-600">
                    저장된 파일 추가 조회 실패
                  </p>
                  <button
                    onClick={() => fetchNextPage()}
                    className="bg-tag-red-text text-brand-gray-0 text-typo-description cursor-pointer rounded-sm px-4 py-2"
                  >
                    다시 시도하기
                  </button>
                </div>
              )}
              {!isFetchNextPageError && (
                <div
                  ref={observerTargetRef}
                  className="h-32"
                >
                  {isFetchingNextPage && (
                    <div className="mx-auto flex w-full items-center justify-center py-10">
                      <Spinner className="size-10" />
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
