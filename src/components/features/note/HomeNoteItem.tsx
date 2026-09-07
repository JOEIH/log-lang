'use client';

import { OverviewNote } from '@/types/note';
import NoteActionMenu from './NoteActionMenu';

export default function HomeNoteItem({ note }: { note: OverviewNote }) {
  return (
    <div className="flex items-center justify-between">
      <span>{note.title}</span>

      <NoteActionMenu
        noteId={note.id}
        noteName={note.title}
      />
    </div>
  );
}
