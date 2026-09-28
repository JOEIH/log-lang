import { VocabGroup } from '@/lib/utils/groupingVocabsByDate';
import VocabItem from './VocabItem';
import { getDayString } from '@/lib/utils/date';

export default function VocabItemContainer({ data }: { data: VocabGroup }) {
  return (
    <section
      key={data.dateLabel}
      className="flex flex-col gap-2.5 pb-7.5"
    >
      {/* 날짜 구분선 — 스크롤 컨테이너 기준 sticky */}
      <div className="bg-background sticky top-0 z-10 flex min-h-11.5 items-center gap-3 px-0.5 py-1.5">
        <span className="text-deep text-sm font-semibold whitespace-nowrap tabular-nums">
          {data.dateLabel}
        </span>
        <span className="text-muted text-[12.5px] whitespace-nowrap">
          {getDayString(data.dateLabel)}
        </span>
        <div className="bg-line h-px flex-1" />
        <span className="text-muted text-[12.5px] whitespace-nowrap tabular-nums">
          {data.items.length}개
        </span>
      </div>

      <div className="border-line bg-card relative overflow-clip rounded-[14px] border">
        {/* 여백선 */}
        <div className="bg-accent/40 pointer-events-none absolute inset-y-0 left-17 z-1 w-px lg:left-22" />
        {data.items.map((vocab, i) => (
          <VocabItem
            key={vocab.id}
            props={vocab}
            isLast={i === data.items.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
