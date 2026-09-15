'use client';

import { useGetHomeVocabs } from '@/hooks/vocab/useGetHomeVocabs';
import HomeVocabItem from './HomeVocabItem';
import HomeSectionHeader from '@/components/common/HomeHeader';

export default function HomeVocabs() {
  const { data: vocabs } = useGetHomeVocabs();

  return (
    <section className="flex flex-col gap-3">
      <HomeSectionHeader
        header="번역한 문장"
        link="/vocab"
        title="단어장 페이지로"
      />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pb-20">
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
    </section>
  );
}
