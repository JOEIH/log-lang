'use client';

import { useGetHomeNotes } from '@/hooks/note/useGetHomeNotes';
import HomeNoteItem from './HomeNoteItem';
import HomeSectionHeader from '@/components/common/HomeHeader';
import Link from 'next/link';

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
          <div className="flex flex-col items-center justify-center gap-2.5 px-5.5 pt-9 pb-10">
            <p className="text-deep font-bold">아직 노트가 없어요</p>
            <p className="text-muted text-center text-sm">
              번역한 단어를 노트에 저장하면 노트가 자동으로 생성돼요. <br />
              파일에서 모르는 문장을 번역하고 노트에 저장해보세요.
            </p>
            <Link
              href={'/documents'}
              className="border-line text-ink hover:bg-surface cursor-pointer rounded-lg border px-2.5 py-3.5 text-sm font-semibold"
            >
              파일 목록으로 이동
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
