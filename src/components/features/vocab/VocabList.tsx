'use client';

import { usePagination } from '@/hooks/usePagination';
import { useGetVocabs } from '@/hooks/vocab/useGetVocabs';
import { SpinnerCustom } from '../../common/SpinnerCustom';
import VocabItem from './VocabItem';

export default function VocabList() {
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    isFetchNextPageError
  } = useGetVocabs();
  const { observerTargetRef } = usePagination({
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError
  });

  return (
    <div className="flex h-full w-full flex-col gap-4 pt-9">
      <p className="text-[26px]">단어장</p>

      <div className="min-h-0 flex-1 overflow-y-scroll pb-18">
        {data.length === 0 ? (
          <div>단어를 저장해보세요!</div>
        ) : (
          data.map((group) => (
            <div key={group.dateLabel}>
              <div>{group.dateLabel}</div>
              {group.items.map((vocab) => (
                <VocabItem
                  key={vocab.id}
                  props={vocab}
                />
              ))}
            </div>
          ))
        )}
        {hasNextPage && (
          <>
            {isFetchNextPageError && (
              <div className="flex w-full flex-col items-center justify-center gap-2 py-5">
                <p className="text-brand-gray-600">
                  저장한 단어 추가 조회 실패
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
