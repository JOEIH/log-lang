import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils/date';
import { NoteDetailType } from '@/types/note';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import NoteActionMenu from './NoteActionMenu';

export default function NoteHeader({ note }: { note: NoteDetailType }) {
  const router = useRouter();

  return (
    <header className="flex flex-none flex-col items-start justify-between gap-3 border-b border-gray-100 bg-white px-12 pt-5 pb-7">
      <div className="flex w-full items-center justify-between">
        <button
          onClick={() => router.back()}
          aria-label="뒤로가기"
          className="hover:text-primary -ml-1 box-border cursor-pointer items-center p-0 text-gray-400 transition-colors"
        >
          <ArrowLeft
            size={24}
            strokeWidth={1.5}
          />
        </button>
        <NoteActionMenu
          noteId={note.id}
          noteName={note.title}
        />
      </div>

      {/* 제목 */}
      <div className="mt-7 flex flex-col items-start gap-2">
        <p className="text-sm text-gray-400">노트</p>
        <p className="text-2xl">{note.title}</p>
      </div>

      {/* 생성일 */}
      <div className="flex items-center gap-1 text-gray-400">
        <span className="flex-1 pr-2.5 text-sm">
          {formatDate(note.createdAt)}
        </span>
        {note.fileId && (
          <>
            <div className="h-3 w-px bg-gray-400" />
            <Button
              variant="link"
              disabled={!note.fileId}
              className="hover:text-accent flex cursor-pointer gap-0.5 text-gray-400"
              onClick={() => router.push(`/documents/${note.fileId}`)}
              aria-label="파일로 이동"
            >
              파일로 이동
              <ArrowUpRight />
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
