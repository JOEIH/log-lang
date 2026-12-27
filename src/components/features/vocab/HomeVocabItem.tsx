'use client';

import Tag from '@/components/common/Tag';
import { Button } from '@/components/ui/button';
import { HomeVocabItemType } from '@/types/vocab';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';

export default function HomeVocabItem({ vocab }: { vocab: HomeVocabItemType }) {
  const [isTranslatedOpen, setIsTranslatedOpen] = useState(false);

  return (
    <div
      className={`border-surface flex flex-col items-start justify-start gap-4 border px-3 pt-4 pb-3 shadow-md ${vocab.isKnow ? 'text-primary/70 bg-secondary/15 border-none' : 'bg-card'}`}
    >
      <div className="flex w-full flex-col gap-2.5 px-1.5">
        <div className="flex w-full items-center justify-between">
          <Tag
            item={`${vocab.sourceLang ?? '??'} → ${vocab.targetLang}`}
            classname={`text-secondary ${vocab.isKnow ? 'bg-surface/70' : 'bg-surface '}`}
          />
          {vocab.isKnow ? (
            <Check className="text-[#347D48]" />
          ) : (
            <X className="text-[#AE453D]" />
          )}
        </div>

        <span className="flex-1">{vocab.sourceText}</span>
      </div>

      {isTranslatedOpen && (
        <>
          {/* <hr className="border-line h-1 w-full border-dashed" /> */}
          <div className="flex w-full flex-col gap-2.5 rounded-sm bg-[#f1f0e9] p-3.5">
            <Tag
              item="번역 결과"
              classname="text-[12px] bg-transparent font-semibold text-sidebar -ml-1"
            />

            <span className="flex-2">{vocab.translatedText}</span>
          </div>
        </>
      )}

      <Button
        variant="hover"
        aria-label="번역 보기"
        onClick={() => setIsTranslatedOpen(!isTranslatedOpen)}
        className="text-primary hover:bg-surface cursor-pointer self-end rounded-sm text-sm"
      >
        {!isTranslatedOpen ? (
          <>
            <span>번역 보기</span>
            <ChevronDown />
          </>
        ) : (
          <>
            <span>접기</span>
            <ChevronUp />
          </>
        )}
      </Button>
    </div>
  );
}
