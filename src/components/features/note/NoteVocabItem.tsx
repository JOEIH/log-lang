import { useUpdateIsKnow } from '@/hooks/vocab/useUpdateIsKnow';
import { cn } from '@/lib/utils';
import { NoteVocab } from '@/types/note';
import { Check } from 'lucide-react';
import VocabItemAction from '../vocab/VocabItemAction';

export default function NoteVocabItem({ vocab }: { vocab: NoteVocab }) {
  const { mutate: updateIsKnow } = useUpdateIsKnow();

  return (
    <div
      className={cn(
        'border-line col-span-full grid grid-cols-subgrid items-start border-b border-dashed py-4 transition-colors last:border-b-0',
        vocab.isKnow ? 'bg-[#f1f0e9]' : ''
      )}
    >
      {/* 1. 암기 체크 + 언어 */}
      <div className="row-span-2 -mt-0.5 flex flex-col items-center gap-0.5 md:row-span-1">
        <label className="group hover:bg-surface grid size-8 cursor-pointer place-items-center rounded-[10px] transition-colors">
          <input
            type="checkbox"
            className="sr-only"
            checked={vocab.isKnow}
            onChange={(e) =>
              updateIsKnow({ vocabId: vocab.id, isKnow: e.target.checked })
            }
            aria-label="암기 완료"
          />
          <span className="group-has-checked:border-deep group-has-checked:bg-deep group-has-focus-visible:ring-accent/40 grid size-5.5 place-items-center rounded-[7px] border-[1.5px] border-[#C9C6B4] bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200 group-has-checked:shadow-[0_3px_8px_-2px_rgba(49,59,38,0.45)] group-has-focus-visible:ring-2">
            <Check
              size={13}
              strokeWidth={3}
              className="text-on-deep scale-50 opacity-0 transition-all duration-200 group-has-checked:scale-100 group-has-checked:opacity-100"
            />
          </span>
        </label>
        <span className="flex flex-col items-center gap-1 text-[10.5px] font-semibold tracking-[.06em] whitespace-nowrap text-[#8A5A2B] uppercase tabular-nums md:flex-row">
          <span>{vocab.sourceLang ?? '??'}</span>
          <span>→</span>
          <span>{vocab.targetLang}</span>
        </span>
      </div>

      {/* 2. 원문 */}
      <p
        lang={vocab.sourceLang}
        className={cn(
          'min-w-0 text-pretty wrap-break-word transition-colors',
          // 원문과 번역 사이 선
          'md:-my-4 md:-mr-3 md:self-stretch md:border-r md:border-dashed md:border-[#dcdacc] md:py-4 md:pr-3',
          vocab.sourceLang === 'KO' && 'break-keep',
          vocab.isKnow ? 'text-ink/60' : 'text-primary'
        )}
      >
        {vocab.sourceText}
      </p>

      {/* 3. 번역 — 모바일에선 원문 아래로 */}
      <p
        className={cn(
          'col-start-2 row-start-2 min-w-0 font-medium text-pretty wrap-break-word transition-colors max-md:mt-3 md:col-start-3 md:row-start-1 md:pl-3',
          vocab.targetLang === 'KO' && 'break-keep',
          vocab.isKnow ? 'text-ink/60' : 'text-primary'
        )}
      >
        {vocab.translatedText}
      </p>

      {/* 4. 삭제 */}
      <div className="col-start-3 row-span-2 row-start-1 flex justify-end pr-3 md:col-start-4 md:row-span-1">
        <VocabItemAction
          id={vocab.id}
          translatedText={vocab.translatedText}
          sourceText={vocab.sourceText}
        />
      </div>
    </div>
  );
}
