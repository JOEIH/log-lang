import { VocabGroup } from '@/lib/utils/groupingVocabsByDate';
import VocabItem from './VocabItem';
import { getDayString } from '@/lib/utils/date';

export default function VocabItemContainer({ data }: { data: VocabGroup }) {
  return (
    <section
      key={data.dateLabel}
      className="flex flex-col gap-2 px-4 pb-7.5 md:px-6"
    >
      {/* 날짜 구분선 — 스크롤 컨테이너 기준 sticky */}
      <div className="bg-background sticky top-0 z-10 flex min-h-11.5 items-center gap-3">
        <span className="text-deep text-sm font-semibold whitespace-nowrap tabular-nums">
          {data.dateLabel}
        </span>
        <span className="text-deep text-[12.5px] whitespace-nowrap">
          {getDayString(data.dateLabel)}
        </span>
        <div className="bg-line h-px flex-1" />
        <span className="text-ink text-[12.5px] whitespace-nowrap tabular-nums">
          {data.items.length}개
        </span>
      </div>

      <div className="border-line relative flex overflow-clip border bg-white md:rounded-l-sm md:border-r">
        <div
          aria-hidden="true"
          className="binder-holes hidden w-10 flex-none rounded-l-[3px] border-r border-[#e3e1d5] md:block"
        />

        <div className="relative min-w-0 flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-17 z-1 w-px bg-[#b32f2f]/60 lg:left-22"
          />
          {data.items.map((vocab, i) => (
            <VocabItem
              key={vocab.id}
              props={vocab}
              isLast={i === data.items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
