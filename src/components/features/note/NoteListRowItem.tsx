import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';
import NoteActionMenu from './NoteActionMenu';

export default function NoteListRowItem({ note }: { note: OverviewNote }) {
  const formattedUpdatedAt = formatDate(note.updatedAt);
  return (
    <div className="border-line hover:bg-surface relative col-span-full grid cursor-pointer grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-3.5">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <div className="flex flex-col justify-center gap-1">
        <p className="min-w-0 truncate">{note.title}</p>
        <div className="text-muted flex items-center gap-1.5 text-sm md:hidden">
          <span>
            단어 <span className="font-medium">{note.vocabCount}</span>
          </span>
          <span>·</span>
          <span>{formattedUpdatedAt} 수정</span>
        </div>
      </div>

      <p className="text-muted hidden min-w-0 justify-self-center truncate font-mono text-sm md:block">
        {note.vocabCount}
      </p>
      <p className="text-muted hidden min-w-0 justify-self-center font-mono text-sm md:block">
        {formattedUpdatedAt}
      </p>

      <div className="relative z-10 min-w-0 self-start md:self-center">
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
