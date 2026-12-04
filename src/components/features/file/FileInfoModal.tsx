import Tag from '@/components/common/Tag';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { useModalStore } from '@/lib/store/useModalStore';
import { calculateDDay, formatDate, getExpireSoon } from '@/lib/utils/date';
import { getFileSize } from '@/lib/utils/file';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import Link from 'next/link';

export default function FileInfoModal({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);
  const { close } = useModalStore();
  const { isExpired, label, dDay } = calculateDDay(file.expiresAt);
  const noteId = file?.notes[0]?.id ?? null;
  const isExpireSoon = getExpireSoon(file.expiresAt ?? '');

  return (
    <div className="border-line relative z-100 flex h-fit w-[30vw] max-w-160 min-w-[320px] flex-col gap-2 rounded-xl border bg-white">
      <div className="flex justify-between p-5">
        {/* 파일 제목 */}
        <div className="flex flex-col gap-1.5">
          <label className="text-muted text-sm">파일 이름</label>
          <p className="text-xl font-semibold">{file.fileName}</p>
          <div className="flex gap-1">
            <Tag item={file.fileType.split('/')[1].toUpperCase() ?? 'PDF'} />
            <Tag item={getFileSize(file.fileSize)} />
          </div>
        </div>

        <button
          onClick={close}
          aria-label="파일 정보 모달 닫기"
          className="text-muted hover:bg-surface hover:text-deep border-line h-fit cursor-pointer rounded-lg border p-2"
        >
          <X
            size={18}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* 생성일, 만료일 정보 */}
      <div className="flex flex-col gap-3 px-5 pb-5">
        <div className="border-line flex w-full flex-none flex-col items-center gap-3 rounded-md border px-3.5 py-4 xl:flex-row xl:justify-between">
          <div className="flex w-full flex-1 items-center justify-between xl:justify-evenly">
            <div className="flex flex-col gap-0.5">
              <span className="text-muted text-sm">생성일</span>
              <span className="font-mono">{formatDate(file.createdAt)}</span>
            </div>
            <ArrowRight
              size={12}
              className="text-muted"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-muted text-sm">만료일</span>
              <span className="font-mono font-semibold">
                {file.expiresAt ? formatDate(file.expiresAt) : '-'}
              </span>
            </div>
          </div>

          <div className="text-deep bg-surface flex h-fit w-full flex-none items-center justify-center gap-2 rounded-full px-3 py-1 text-sm font-semibold xl:w-fit xl:justify-end">
            <div
              className={`h-1.5 w-1.5 rounded-full ${isExpireSoon || isExpired ? 'bg-destructive' : 'bg-green-500'} `}
            />
            {isExpired ? label : dDay === 0 ? '오늘 만료' : `${dDay}일 남음`}
          </div>
        </div>

        <hr className="bg-line h-px w-full border-transparent" />

        {/* 연결된 노트 */}
        <div className="flex items-center justify-between p-1 text-sm">
          <span className="text-muted">연결된 노트</span>
          {noteId ? (
            <Link
              href={`/notes/${noteId}`}
              aria-label="연결된 노트 보기"
              className="text-deep hover:border-accent hover:text-accent box-border flex items-center gap-0.5 border-b border-transparent"
            >
              이동하기
              <ArrowUpRight size={16} />
            </Link>
          ) : (
            <span className="text-deep">연결된 노트가 없습니다.</span>
          )}
        </div>
      </div>
    </div>
  );
}
