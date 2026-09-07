'use client';

import { useGetHomeNotes } from '@/hooks/note/useGetHomeNotes';
import HomeNoteItem from './HomeNoteItem';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function HomeNotes() {
  const { data: notes } = useGetHomeNotes();
  return (
    <div className="flex h-full flex-1 flex-col gap-4 py-4">
      <div className="flex items-center gap-1 px-4">
        <header>나의 노트</header>
        <Link
          href={'/notes'}
          className="cursor-pointer rounded-full p-1 hover:bg-gray-200"
        >
          <ChevronRight size={18} />
        </Link>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-6">
        {notes.map((note) => (
          <HomeNoteItem
            key={note.id}
            note={note}
          />
        ))}
      </div>
    </div>
  );
}
