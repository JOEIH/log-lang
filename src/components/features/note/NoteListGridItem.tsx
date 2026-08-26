import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';
import NoteActionMenu from './NoteActionMenu';

export default function NoteListGridItem({ note }: { note: OverviewNote }) {
  return (
    <div className="relative flex min-h-32 w-full justify-between gap-4 rounded-md border p-4">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />
      <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
        <div className="line-clamp-2 min-h-0 flex-1 wrap-break-word">
          {note.title}
        </div>
        <p className="text-sm text-gray-400">{formatDate(note.createdAt)}</p>
      </div>

      <div className="relative z-10 ml-2">
        <NoteActionMenu
          noteName={note.title}
          noteId={note.id}
        />
      </div>
    </div>
  );
}
