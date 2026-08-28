'use client';

import { useState } from 'react';
import FileListRowItem from './FileListRowItem';
import FileListGridItem from './FileListGridItem';
import { useGetAllFile } from '@/hooks/file/useGetAllFile';
import { Button } from '@/components/ui/button';
import { Grid2x2, Rows3 } from 'lucide-react';
import { usePagination } from '@/hooks/usePagination';
import { SpinnerCustom } from '@/components/common/SpinnerCustom';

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

  return (
    <div className="flex h-full w-full flex-col gap-4 pt-9">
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

      <div className="min-h-0 flex-1 overflow-y-scroll pb-18">
        {data.length === 0 ? (
          <div>파일을 업로드해보세요!</div>
        ) : view === 'list' ? (
          <div className="flex flex-col gap-2">
            {data.map((item) => (
              <FileListRowItem
                key={item.fileId}
                file={item}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {data.map((item) => (
              <FileListGridItem
                key={item.fileId}
                file={item}
              />
            ))}
          </div>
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
                {isFetchingNextPage && <SpinnerCustom />}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
