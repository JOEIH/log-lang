'use client';

import { Vocab } from '@/types/vocab';
import { useUpdateIsKnow } from '@/hooks/vocab/useUpdateIsKnow';
import { Check, NotebookPen, Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';
import VocabItemAction from './VocabItemAction';
import LinkChip from './LinkChip';
import { isFileExpired } from '@/lib/utils/date';

export default function VocabItem({
  props,
  isLast
}: {
  props: Vocab;
  isLast: boolean;
}) {
  const { mutate: updateIsKnow } = useUpdateIsKnow();
  const isOpenFile =
    props.fileId !== null && !isFileExpired(props.file?.expiresAt ?? null);

  return (
    <div
      className={cn(
        'grid items-start pt-4 transition-colors',
        'grid-cols-[68px_minmax(0,1fr)_48px]',
        'md:grid-cols-[68px_minmax(0,1fr)_minmax(0,1fr)_48px]',
        'lg:grid-cols-[88px_minmax(0,1fr)_minmax(0,1fr)_56px]',
        !isLast && 'border-line border-b border-dashed',
        props.isKnow ? 'bg-[#f1f0e9]' : ''
      )}
    >
      {/* 체크 + 언어쌍 */}
      <div className="col-start-1 row-[1/4] -mt-0.5 flex flex-col items-center gap-0.5 md:row-[1/3]">
        <label className="group hover:bg-surface grid size-8 cursor-pointer place-items-center rounded-[10px] transition-colors">
          <input
            type="checkbox"
            className="sr-only"
            checked={props.isKnow}
            onChange={(e) =>
              updateIsKnow({ vocabId: props.id, isKnow: e.target.checked })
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
        <span className="text-[10.5px] font-semibold tracking-[.06em] whitespace-nowrap text-[#8A5A2B] tabular-nums">
          {props.sourceLang ?? '??'} → {props.targetLang}
        </span>
      </div>

      {/* 원문 */}
      <p
        lang={props.sourceLang}
        className={cn(
          'col-start-2 row-start-1 min-w-0 pl-3.5 text-pretty wrap-break-word transition-colors md:pl-6 lg:pl-6',
          // 원문과 번역 사이 선
          'md:-my-4 md:self-stretch md:border-r md:border-dashed md:border-[#dcdacc] md:py-4 md:pr-4 lg:pr-6',
          props.sourceLang === 'KO' && 'break-keep',
          props.isKnow ? 'text-ink/60' : 'text-primary'
        )}
      >
        {props.sourceText}
      </p>

      {/* 번역: 모바일에선 원문 아래 */}
      <p
        lang={props.targetLang}
        className={cn(
          'col-start-2 row-start-2 min-w-0 pl-3.5 font-medium text-pretty wrap-break-word transition-colors max-md:mt-3',
          'md:col-start-3 md:row-start-1 md:pl-6',
          props.targetLang === 'KO' && 'break-keep',
          props.isKnow ? 'text-ink/60' : 'text-primary'
        )}
      >
        {props.translatedText}
      </p>

      {/* 파일, 노트 칩 */}
      <div className="col-span-full col-start-2 row-start-3 mt-4 flex min-w-0 flex-wrap items-center gap-1.5 border-t border-[#ECEBE2] py-4 pl-3.5 md:col-[2/-1] md:row-start-2 lg:pl-6">
        {props.fileId && (
          <LinkChip
            href={`/documents/${props.fileId}`}
            title="파일에서 보기"
            icon={<Paperclip size={13} />}
            linkText={props.file?.fileName ?? '--'}
            isDisabled={!isOpenFile}
          />
        )}
        {props.noteId && (
          <LinkChip
            href={`/notes/${props.noteId}`}
            title="노트에서 보기"
            icon={<NotebookPen size={13} />}
            linkText="노트"
          />
        )}
      </div>

      {/* 액션 */}
      <div className="col-start-3 row-[1/4] -mt-0.5 flex justify-center md:col-start-4 md:row-[1/3]">
        {/* 삭제 버튼 */}
        <VocabItemAction
          id={props.id}
          translatedText={props.translatedText}
          sourceText={props.sourceText}
        />
      </div>
    </div>
  );
}
