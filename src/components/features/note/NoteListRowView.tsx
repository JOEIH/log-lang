'use client';

import { OverviewNote } from '@/types/note';
import NoteListRowItem from './NoteListRowItem';

export default function NoteListRowView({ data }: { data: OverviewNote[] }) {
  return (
    <div className="mx-6 grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(230px,2.4fr)_minmax(100px,.9fr)_minmax(76px,.6fr)_auto]">
      {/* 제목 행 */}
      <div className="bg-background border-sidebar/80 text-sidebar sticky top-0 z-20 col-span-full grid grid-cols-subgrid items-center gap-2.5 border-b-[1.5px] px-4.5 py-2.75 text-[13px] whitespace-nowrap">
        <div>노트 제목</div>
        <div className="hidden justify-self-center md:block">단어</div>
        <div className="hidden justify-self-center md:block">수정일</div>
      </div>
      {data.map((item) => (
        <NoteListRowItem
          key={item.id}
          note={item}
        />
      ))}
    </div>
  );
}
