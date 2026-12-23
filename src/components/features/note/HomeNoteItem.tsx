'use client';

import { OverviewNote } from '@/types/note';
import NoteActionMenu from './NoteActionMenu';
import { formatDate } from '@/lib/utils/date';
import Link from 'next/link';

export default function HomeNoteItem({ note }: { note: OverviewNote }) {
  return (
    <div className="border-surface bg-card relative flex cursor-pointer items-center gap-4 border pr-2 pl-4 shadow-md transition-transform hover:scale-[1.01]">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <div className="w-0.5 shrink-0 self-stretch border-r-[1.75px] border-l-[1.75px] border-[#b32f2f] p-px" />
      <div className="flex min-w-0 flex-1 flex-col gap-1 py-3.75">
        <div className="text-deep truncate font-medium">{note.title}</div>
        <div className="text-muted flex gap-2.5 text-xs">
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
