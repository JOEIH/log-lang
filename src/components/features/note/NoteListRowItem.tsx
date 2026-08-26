import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';
import NoteActionMenu from './NoteActionMenu';

export default function NoteListRowItem({ note }: { note: OverviewNote }) {
  return (
    <div className="hover:bg-surface relative box-border flex w-full items-center gap-2 rounded-full border border-transparent px-4 py-2 transition-colors">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <p className="flex-1">{note.title}</p>
      <p className="text-sm text-gray-400">{formatDate(note.createdAt)}</p>

      <div className="relative z-10 ml-2">
        <NoteActionMenu
          noteName={note.title}
          noteId={note.id}
        />
      </div>
    </div>
  );
}
