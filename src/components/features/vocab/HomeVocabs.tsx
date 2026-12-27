'use client';

import { useGetHomeVocabs } from '@/hooks/vocab/useGetHomeVocabs';
import HomeVocabItem from './HomeVocabItem';
import HomeSectionHeader from '@/components/common/HomeHeader';
import { useModalStore } from '@/lib/store/useModalStore';
import { BookA } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HomeVocabs() {
  const { data: vocabs } = useGetHomeVocabs();
  const { open } = useModalStore();

  return (
    <section className="flex flex-col gap-6">
      <HomeSectionHeader
        header="최근 번역한 문장"
        link="/vocab"
        title="단어장 페이지로"
        icon={<BookA size={18} />}
      />

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pb-20 md:px-1">
        {vocabs.length > 0 ? (
          vocabs.map((vocab) => (
            <HomeVocabItem
              key={vocab.id}
              vocab={vocab}
            />
          ))
        ) : (
          <div className="border-line bg-card flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border px-5.5 pt-9 pb-10">
            <p className="text-deep font-bold">최근 번역 내역이 없어요</p>
            <p className="text-muted text-center text-sm">
              파일에서 문장이나 단어를 번역해 저장해보세요.
              <br />
              단어장에서는 그동안의 번역 내역을 모두 모아볼 수 있어요.
            </p>
            <Button
              variant="secondary"
              onClick={() => open({ type: 'file-upload' })}
              className="text-background bg-accent cursor-pointer rounded-lg px-2.5 py-5 text-sm font-semibold"
            >
              파일 올려서 시작하기
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
