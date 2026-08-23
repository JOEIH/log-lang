import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';

export default function NoteListRowItem({ note }: { note: OverviewNote }) {
  return (
    <Link
      href={`/notes/${note.id}`}
      className="flex w-full gap-4 border border-gray-500 p-2"
    >
      <div className="flex-1">{note.title}</div>
      <div>{formatDate(note.createdAt)}</div>
    </Link>
  );
}
