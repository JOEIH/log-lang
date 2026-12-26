import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import Link from 'next/link';
import NoteActionMenu from './NoteActionMenu';
import { Pencil } from 'lucide-react';

export default function NoteListGridItem({ note }: { note: OverviewNote }) {
  return (
    <div className="border-surface bg-card relative flex min-h-42 w-full cursor-pointer flex-col justify-between gap-2 overflow-hidden border shadow-md hover:scale-[1.01]">
      <Link
        href={`/notes/${note.id}`}
        className="absolute inset-0"
        aria-label={note.title}
      />

      <div className="relative z-10 flex w-full items-center justify-between pt-3 pr-2 pl-4">
        <span className="text-muted flex items-center gap-1.5 text-xs">
          <Pencil size={12} />
          {formatDate(note.updatedAt)} 수정
        </span>
        <NoteActionMenu
          noteName={note.title}
          noteId={note.id}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="xs"
        />
      </div>

      <div className="line-clamp-2 min-h-0 flex-1 px-4 font-medium wrap-break-word">
        {note.title}
      </div>

      <div className="px-4 pb-3 text-xs">
        <span className="font-medium">{note.vocabCount}</span> 단어
      </div>
    </div>
  );
}
