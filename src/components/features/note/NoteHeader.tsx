import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils/date';
import { OverviewNote } from '@/types/note';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NoteHeader({ note }: { note: OverviewNote }) {
  const router = useRouter();

  return (
    <header className="flex flex-none flex-col items-start justify-between gap-3 border-b border-gray-100 bg-white px-12 pt-20 pb-9">
      {/* 제목 */}
      <div className="flex flex-col items-start gap-1.5">
        <p className="text-sm text-gray-400">노트</p>
        <p className="text-2xl">{note.title}</p>
      </div>

      {/* 생성일 */}
      <div className="flex items-center gap-1 text-gray-400">
        <span className="flex-1 pr-2.5 text-sm">
          {formatDate(note.createdAt)}
        </span>
        <div className="h-3 w-px bg-gray-400" />
        {note.fileId && (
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
        )}
      </div>
    </header>
  );
}
