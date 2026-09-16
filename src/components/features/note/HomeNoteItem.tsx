'use client';

import { OverviewNote } from '@/types/note';
import NoteActionMenu from './NoteActionMenu';
import { formatDate } from '@/lib/utils/date';
import Link from 'next/link';

export default function HomeNoteItem({ note }: { note: OverviewNote }) {
  return (
    <div className="border-line hover:bg-surface relative flex cursor-pointer gap-3.5 border-b px-4 py-3.75 last:border-b-0">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="text-deep truncate font-medium">{note.title}</div>
        <div className="text-muted flex gap-2.5 font-mono text-xs">
          {formatDate(note.createdAt)}
        </div>
      </div>

      <div className="relative z-10">
        <NoteActionMenu
          noteId={note.id}
          noteName={note.title}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="sm"
        />
      </div>
    </div>
  );
}
