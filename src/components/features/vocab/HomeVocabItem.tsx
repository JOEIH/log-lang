'use client';

import { HomeVocabItemType } from '@/types/vocab';

export default function HomeVocabItem({ vocab }: { vocab: HomeVocabItemType }) {
  return (
    <div className="flex items-start justify-start gap-4">
      <span className="flex-1">{vocab.sourceText}</span>
      <span className="flex-2">{vocab.translatedText}</span>
    </div>
  );
}
