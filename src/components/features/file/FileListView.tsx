'use client';

import { useState } from 'react';
import FileListRowItem from './FileListRowItem';
import FileListGridItem from './FileListGridItem';
import { useGetAllFile } from '@/hooks/file/useGetAllFile';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Grid2x2, Rows3 } from 'lucide-react';

export default function FileListView() {
  const { data, fetchNextPage, isFetchingNextPage, hasNextPage } =
    useGetAllFile();
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [pageIndex, setPageIndex] = useState<number>(0);

  const currentPageFiles = data.pages[pageIndex] ?? [];
  const isLastFetched = pageIndex === data.pages.length - 1;

  // 다음 페이지로
  const handleNext = async () => {
    if (isLastFetched && hasNextPage) {
      await fetchNextPage();
    }
    setPageIndex((prev) => prev + 1);
  };

  // 이전 페이지로
  const handlePrev = async () => {
    setPageIndex((prev) => Math.max(prev - 1, 0));
  };

  const canMoveNext = !isLastFetched || hasNextPage;
  const canMovePrev = pageIndex > 0;

  return (
    <div className="flex h-full w-full flex-col gap-4 py-9">
      <p className="text-[26px]">저장된 파일</p>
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
        {currentPageFiles.length === 0 ? (
          <div>파일을 업로드해보세요!</div>
        ) : view === 'list' ? (
          <div className="flex flex-col gap-2">
            {currentPageFiles.map((item) => (
              <FileListRowItem
                key={item.id}
                file={item}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {currentPageFiles.map((item) => (
              <FileListGridItem
                key={item.id}
                file={item}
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
