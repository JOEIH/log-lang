'use client';

import { OverviewNote } from '@/types/note';
import NoteListRowItem from './NoteListRowItem';
import NoteListGridItem from './NoteListGridItem';
import { useState } from 'react';

export default function NoteListView({ notes }: { notes: OverviewNote[] }) {
  const [view, setView] = useState<'list' | 'grid'>('list');
  return (
    <div className="w-full">
      <nav className="flex gap-2">
        <button
          onClick={() => setView('list')}
          className="cursor-pointer"
        >
          행 보기
        </button>
        <button
          onClick={() => setView('grid')}
          className="cursor-pointer"
        >
          그리드 보기
        </button>
      </nav>
      {notes.length === 0 ? (
        <div>파일을 업로드해보세요!</div>
      ) : view === 'list' ? (
        <div className="flex flex-col gap-2">
          {notes.map((item) => (
            <NoteListRowItem
              key={item.id}
              note={item}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {notes.map((item) => (
            <NoteListGridItem
              key={item.id}
              note={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}
