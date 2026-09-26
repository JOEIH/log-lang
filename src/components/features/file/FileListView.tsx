'use client';

import { useMemo, useState } from 'react';
import { useGetAllFile } from '@/hooks/file/useGetAllFile';
import { usePagination } from '@/hooks/usePagination';
import AddFileButton from './AddFileButton';
import { getExpireSoon } from '@/lib/utils/date';
import FileListRowView from './FileListRowView';
import FileListGridView from './FileListGridView';
import { Spinner } from '@/components/ui/spinner';
import ViewToggle, { ViewMode } from '@/components/common/ViewToggle';
import { File } from 'lucide-react';
import EmptyList from '@/components/common/EmptyList';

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
  const [view, setView] = useState<ViewMode>('list');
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

        <nav className="flex w-full justify-end">
          {/* 추후 정렬 기능 추가 */}
          <ViewToggle
            view={view}
            onViewToggle={setView}
          />
        </nav>
      </div>

      <div className="mx-auto w-full max-w-230 px-8 py-1">
        <hr className="bg-line h-px border-transparent" />
      </div>

      <div className="min-h-0 flex-1 overflow-y-scroll">
        <div className="mx-auto w-full max-w-230 px-8 pb-18">
          {data.files.length === 0 ? (
            <EmptyList
              icon={<File size={20} />}
              title="아직 저장한 파일이 없어요"
              description={
                'PDF 파일에서 모르는 문장을 드래그하고 원하는 언어로 번역할 수 있어요.\n10MB 이하의 PDF 파일을 지원해요.'
              }
              bottomContent={<AddFileButton />}
            />
          ) : view === 'list' ? (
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
