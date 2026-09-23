import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';
import NoteActionMenu from './NoteActionMenu';

export default function NoteListRowItem({ note }: { note: OverviewNote }) {
  return (
    <div className="border-line hover:bg-surface relative col-span-full grid cursor-pointer grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-3.5">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <p className="min-w-0 truncate">{note.title}</p>
      <p className="text-muted min-w-0 justify-self-center truncate font-mono text-sm">
        {note.vocabCount}
      </p>
      <p className="text-muted min-w-0 justify-self-center font-mono text-sm">
        {formatDate(note.updatedAt)}
      </p>

      <div className="relative z-10 min-w-0">
        <NoteActionMenu
          noteName={note.title}
          noteId={note.id}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="sm"
        />
      </div>
    </div>
  );
}
