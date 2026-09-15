'use client';

import { useGetHomeNotes } from '@/hooks/note/useGetHomeNotes';
import HomeNoteItem from './HomeNoteItem';
import HomeSectionHeader from '@/components/common/HomeHeader';

export default function HomeNotes() {
  const { data: notes } = useGetHomeNotes();
  return (
    <div className="flex flex-col gap-3">
      <HomeSectionHeader
        header="나의 노트"
        link="/notes"
        title="노트 페이지로"
      />

      <div className="border-line bg-card overflow-hidden rounded-xl border">
        {notes.length > 0 ? (
          notes.map((note) => (
            <HomeNoteItem
              key={note.id}
              note={note}
            />
          ))
        ) : (
          <div>생성된 노트가 없습니다.</div>
        )}
      </div>
    </div>
  );
}
