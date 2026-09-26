'use client';

import { usePagination } from '@/hooks/usePagination';
import { useGetVocabs } from '@/hooks/vocab/useGetVocabs';
import { SpinnerCustom } from '../../common/SpinnerCustom';
import VocabItem from './VocabItem';
import { BookA } from 'lucide-react';
import EmptyList from '@/components/common/EmptyList';
import Link from 'next/link';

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
    <div className="flex h-full min-h-0 w-full flex-col gap-4">
      <div className="mx-auto flex w-full max-w-230 flex-none flex-col gap-6 px-8 pt-7">
        <div className="flex items-end justify-between">
          <div className="flex w-full flex-1 flex-col gap-1">
            <p className="text-deep font-serif text-[27px] font-semibold">
              단어
            </p>
            <span className="text-muted text-sm">{data.totalCount}개 단어</span>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-scroll">
          <div className="mx-auto w-full max-w-230 pb-18">
            {data.vocabs.length === 0 ? (
              <EmptyList
                icon={<BookA size={20} />}
                title="아직 저장된 단어가 없어요"
                description={
                  '파일에서 문장을 드래그해 번역하면\n번역한 날짜별로 이곳에 쌓입니다.'
                }
                bottomContent={
                  <Link
                    href={'/documents'}
                    className="text-background bg-deep hover:bg-deep/80 block cursor-pointer rounded-lg px-2.5 py-3.5 text-sm font-semibold"
                  >
                    파일 페이지로 이동
                  </Link>
                }
              />
            ) : (
              data.vocabs.map((group) => (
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
      </div>
    </div>
  );
}
