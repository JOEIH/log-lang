'use client';

import { useGetHomeVocabs } from '@/hooks/vocab/useGetHomeVocabs';
import HomeVocabItem from './HomeVocabItem';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function HomeVocabs() {
  const { data: vocabs } = useGetHomeVocabs();

  return (
    <div className="flex h-full min-h-0 flex-col gap-4 py-4">
      <div className="flex items-center gap-1 px-4">
        <header>최근 번역 단어</header>
        <Link
          href={'/vocab'}
          className="cursor-pointer rounded-full p-1 hover:bg-gray-200"
          title="단어장 페이지로"
        >
          <ChevronRight size={18} />
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-6">
        {vocabs.length > 0 ? (
          vocabs.map((vocab) => (
            <HomeVocabItem
              key={vocab.id}
              vocab={vocab}
            />
          ))
        ) : (
          <div>최근 번역 내역이 없습니다.</div>
        )}
      </div>
    </div>
  );
}
