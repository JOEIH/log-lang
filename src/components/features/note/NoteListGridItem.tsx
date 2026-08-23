import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';

export default function NoteListGridItem({ note }: { note: OverviewNote }) {
  return (
    <Link
      href={`/notes/${note.id}`}
      className="flex flex-col border p-4"
    >
      <div>{note.title}</div>
      <p>{formatDate(note.createdAt)}</p>
    </Link>
  );
}
