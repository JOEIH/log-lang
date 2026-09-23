import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils/date';
import { NoteDetailType } from '@/types/note';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import NoteActionMenu from './NoteActionMenu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import NoteDetailInfoItem from './NoteDetailInfoItem';

export default function NoteHeader({ note }: { note: NoteDetailType }) {
  const router = useRouter();

  return (
    <header className="flex flex-none flex-col items-start justify-between gap-14 px-4 pt-3">
      <nav className="flex w-full items-center justify-between">
        <div className="flex flex-1 items-center gap-2.5">
          <SidebarTrigger className="border-line hover:bg-surface text-deep h-8 w-8 cursor-pointer rounded-md border" />
          <hr className="bg-line ml-1 h-5 w-px border-transparent" />
          <Button
            variant="ghost"
            onClick={() => {
              if (window.history.length > 1) router.back();
              else router.push('/notes');
            }}
            aria-label="뒤로가기"
            className="hover:text-primary text-ink box-border cursor-pointer px-2 transition-colors"
          >
            <ArrowLeft size={24} />
          </Button>
        </div>

        <NoteActionMenu
          noteId={note.id}
          noteName={note.title}
          buttonVariant="outline"
          btnCustom="px-3 py-4"
          btnSize="sm"
        />
      </nav>

      <div className="flex flex-col gap-1 px-4 pb-4">
        {/* 제목 */}
        <p className="text-deep text-2xl font-semibold">{note.title}</p>

        {/* 부가정보 */}
        <div className="flex items-center gap-4 text-gray-400">
          <NoteDetailInfoItem
            label="생성"
            value={formatDate(note.createdAt)}
          />
          <div className="bg-line h-3 w-px" />
          <NoteDetailInfoItem
            label="수정"
            value={formatDate(note.updatedAt)}
          />
          <div className="bg-line h-3 w-px" />
          <NoteDetailInfoItem
            label="단어"
            value={note.vocabCount}
          />

          {/* 파일로 이동 */}
          {note.fileId && (
            <>
              <div className="bg-line h-3 w-px" />
              <Button
                variant="link"
                disabled={!note.fileId}
                className="hover:text-accent text-ink -ml-2.5 flex cursor-pointer gap-0.5"
                onClick={() => router.push(`/documents/${note.fileId}`)}
                aria-label="파일로 이동"
              >
                파일로 이동
                <ArrowUpRight />
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
