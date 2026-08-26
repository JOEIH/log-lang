'use client';

import NoteListRowItem from './NoteListRowItem';
import NoteListGridItem from './NoteListGridItem';
import { useState } from 'react';
import { useGetAllNotes } from '@/hooks/note/useGetAllNotes';
import { usePagination } from '@/hooks/usePagination';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Grid2x2, Rows3 } from 'lucide-react';

export default function NoteListView() {
  const { data, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useGetAllNotes();
  const {
    currentPageItems: currentPageNotes,
    handleNext,
    handlePrev,
    canMoveNext,
    canMovePrev
  } = usePagination({ data, hasNextPage, fetchNextPage });

  const [view, setView] = useState<'list' | 'grid'>('list');
  return (
    <div className="flex h-full w-full flex-col gap-4 py-9">
      <p className="text-[26px]">노트</p>
      <nav className="flex w-full justify-end gap-1">
        <Button
          variant="ghost"
          onClick={() => setView('list')}
          className="cursor-pointer"
        >
          <Rows3 size={18} /> 행 보기
        </Button>
        <Button
          variant="ghost"
          onClick={() => setView('grid')}
          className="cursor-pointer"
        >
          <Grid2x2 size={18} />
          그리드 보기
        </Button>
      </nav>

      <div className="min-h-0 flex-1 overflow-y-scroll">
        {currentPageNotes.length === 0 ? (
          <div>파일을 업로드해보세요!</div>
        ) : view === 'list' ? (
          <div className="flex flex-col gap-2">
            {currentPageNotes.map((item) => (
              <NoteListRowItem
                key={item.id}
                note={item}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {currentPageNotes.map((item) => (
              <NoteListGridItem
                key={item.id}
                note={item}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex w-full items-center justify-center gap-2">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={!canMovePrev}
          className="px-3 py-5"
        >
          <ArrowLeft />
          이전 페이지
        </Button>
        <Button
          variant="outline"
          onClick={handleNext}
          disabled={!canMoveNext || isFetchingNextPage}
          className="px-3 py-5"
        >
          다음 페이지
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
