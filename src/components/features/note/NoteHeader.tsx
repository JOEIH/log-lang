import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils/date';
import { NoteDetailType } from '@/types/note';
import { ArrowUpRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import NoteDetailInfoItem from './NoteDetailInfoItem';

export default function NoteHeader({ note }: { note: NoteDetailType }) {
  const router = useRouter();

  return (
    <>
      <div className="flex flex-col gap-y-6 px-6 py-7 sm:gap-1">
        {/* 제목 */}
        <p className="text-deep text-2xl font-semibold">{note.title}</p>

        {/* 부가정보 */}
        <div className="flex flex-col gap-2 text-[13px] sm:flex-row sm:items-center sm:gap-4">
          <div className="text-ink flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums sm:gap-x-4">
            <NoteDetailInfoItem
              label="생성"
              value={formatDate(note.createdAt)}
            />
            <div
              aria-hidden
              className="bg-line hidden h-3 w-px md:block"
            />
            <NoteDetailInfoItem
              label="수정"
              value={formatDate(note.updatedAt)}
            />
            <div
              aria-hidden
              className="bg-line hidden h-3 w-px md:block"
            />
            <NoteDetailInfoItem
              label="단어"
              value={note.vocabCount}
            />
          </div>

          {/* 파일로 이동 */}
          {note.fileId && (
            <>
              <div
                aria-hidden
                className="bg-line hidden h-3 w-px sm:block"
              />
              <Button
                variant="link"
                disabled={!note.fileId}
                className="text-ink hover:text-accent h-7.5x w-fit cursor-pointer gap-0 pr-0.75 pl-2 max-sm:-ml-2 sm:-ml-2"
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
    </>
  );
}
