'use client';

import { OverviewNote } from '@/types/note';
import NoteListRowItem from './NoteListRowItem';

export default function NoteListRowView({ data }: { data: OverviewNote[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(230px,2.4fr)_minmax(100px,.9fr)_minmax(76px,.6fr)_auto]">
      {/* 제목 행 */}
      <div className="bg-surface border-line text-muted sticky top-0 z-20 col-span-full grid grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-2.75 text-[13px] whitespace-nowrap">
        <div>노트 제목</div>
        <div className="hidden justify-self-center md:block">단어</div>
        <div className="hidden justify-self-center md:block">수정일</div>
      </div>

      {/* 아이템 행 */}
      {data.length === 0 ? (
        <div>파일과 연결된 노트를 생성해보세요!</div>
      ) : (
        <>
          {data.map((item) => (
            <NoteListRowItem
              key={item.id}
              note={item}
            />
          ))}
        </>
      )}
    </div>
  );
}
