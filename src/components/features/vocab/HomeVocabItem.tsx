'use client';

import { Button } from '@/components/ui/button';
import { HomeVocabItemType } from '@/types/vocab';
import { useState } from 'react';

export default function HomeVocabItem({ vocab }: { vocab: HomeVocabItemType }) {
  const [isTranslatedOpen, setIsTranslatedOpen] = useState(false);

  return (
    <div className="border-line bg-card flex flex-col items-start justify-start gap-4 rounded-xl border py-4 shadow">
      <div className="flex w-full flex-col gap-2 px-4">
        <div className="flex w-full items-center justify-between">
          <span className="bg-surface text-muted rounded-full px-1.5 py-0.5 text-xs">
            {vocab.sourceLang ?? 'UNKNOWN'} &rarr; {vocab.targetLang}
          </span>
          <div
            className={`h-2 w-2 rounded-full ${vocab.isKnow ? 'bg-green-600' : 'bg-destructive'}`}
            title={vocab.isKnow ? '암기 완료' : '미암기'}
          />
        </div>
        <span className="flex-1 font-medium">{vocab.sourceText}</span>
      </div>

      {isTranslatedOpen && (
        <>
          <hr className="bg-line h-0.5 w-full" />
          <div className="flex flex-col gap-1 px-4">
            <span className="bg-surface text-muted w-fit rounded-full px-1.5 py-0.5 text-center text-xs">
              번역 결과
            </span>
            <span className="flex-2">{vocab.translatedText}</span>
          </div>
        </>
      )}

      <Button
        aria-label="번역 보기"
        onClick={() => setIsTranslatedOpen(!isTranslatedOpen)}
        className="bg-deep hover:brightness-1.15 ml-4 cursor-pointer rounded-md"
      >
        {!isTranslatedOpen ? '번역 보기' : '접기'}
      </Button>
    </div>
  );
}
