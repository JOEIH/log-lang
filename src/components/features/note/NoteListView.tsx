'use client';

import { useState } from 'react';
import { useGetAllNotes } from '@/hooks/note/useGetAllNotes';
import { usePagination } from '@/hooks/usePagination';
import { SpinnerCustom } from '@/components/common/SpinnerCustom';
import ViewToggle, { ViewMode } from '@/components/common/ViewToggle';
import NoteListRowView from './NoteListRowView';
import NoteListGridView from './NoteListGridView';

export default function NoteListView() {
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError
  } = useGetAllNotes();
  const { observerTargetRef } = usePagination({
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError
  });
  const [view, setView] = useState<ViewMode>('list');

  return (
    <div className="bg-background flex h-full min-h-0 w-full flex-col gap-4">
      <div className="mx-auto flex w-full max-w-230 flex-none flex-col gap-6 px-8 pt-7">
        <div className="flex items-end justify-between">
          <div className="flex w-full flex-1 flex-col gap-1">
            <p className="text-deep font-serif text-[27px] font-semibold">
              노트
            </p>
            <p className="text-muted text-sm">{data.totalCount}개 노트</p>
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
          {view === 'list' ? (
            <NoteListRowView data={data.notes} />
          ) : (
            <NoteListGridView data={data.notes} />
          )}

          {hasNextPage && (
            <>
              {isFetchNextPageError && (
                <div className="flex w-full flex-col items-center justify-center gap-2 py-5">
                  <p className="text-brand-gray-600">노트 추가 조회 실패</p>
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
                  {isFetchingNextPage && <SpinnerCustom />}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
