import Tag from '@/components/common/Tag';
import CloseButton from '@/components/modal/CloseButton';

import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { useModalStore } from '@/lib/store/useModalStore';
import { cn } from '@/lib/utils';
import { calculateDDay, formatDate, getExpireSoon } from '@/lib/utils/date';
import { getFileSize } from '@/lib/utils/file';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function FileInfoModal({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);
  const { isExpired, label, dDay } = calculateDDay(file.expiresAt);
  const noteId = file?.notes[0]?.id ?? null;
  const isExpireSoon = getExpireSoon(file.expiresAt ?? '');
  const { close } = useModalStore();

  const RETENTION_DAYS = 90;
  const remainPercent = isExpired
    ? 0
    : Math.min(Math.max(((dDay ?? 0) / RETENTION_DAYS) * 100, 0), 100);

  return (
    <div className="divide-line relative z-100 flex h-fit w-[30vw] max-w-160 min-w-[320px] flex-col divide-y rounded-xl bg-white px-5 shadow-2xl">
      {/* 파일 제목 */}
      <div className="flex justify-between gap-3 py-5">
        <div className="flex min-w-0 flex-col gap-1.5">
          <h2 className="text-primary text-xl font-semibold wrap-break-word break-keep">
            {file.fileName}
          </h2>
          <div className="flex items-center gap-1">
            <Tag
              item={`${file.fileType.split('/')[1]?.toUpperCase() ?? 'PDF'}`}
              classname="bg-surface text-ink"
            />
            <Tag
              item={getFileSize(file.fileSize)}
              classname="bg-surface text-ink"
            />
          </div>
        </div>

        <CloseButton ariaLabel="파일 정보 모달 닫기" />
      </div>

      {/* 남은 기간 */}
      <div className="flex flex-col gap-2.5 py-5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-[#6e6c5f]">남은 기간</span>
          <span
            className={cn(
              'text-lg font-semibold tabular-nums',
              isExpireSoon || isExpired ? 'text-[#ae453d]' : 'text-primary'
            )}
          >
            {label}
          </span>
        </div>

        {file.expiresAt && (
          <div
            aria-hidden="true"
            className="h-1 overflow-hidden rounded-full bg-[#eceadd]"
          >
            <div
              className={cn(
                'h-full rounded-full',
                isExpireSoon ? 'bg-[#c6665c]' : 'bg-[#648957]'
              )}
              style={{ width: `${remainPercent}%` }}
            />
          </div>
        )}

        <div className="flex justify-between text-[13px] text-[#6e6c5f]">
          <span>{formatDate(file.createdAt)} 생성</span>
          {file.expiresAt && <span>{formatDate(file.expiresAt)} 만료</span>}
        </div>
      </div>

      {/* 연결된 노트 */}
      <div className="flex min-h-15 items-center justify-between text-sm">
        <span className="text-[#6e6c5f]">연결된 노트</span>
        {noteId ? (
          <Link
            href={`/notes/${noteId}`}
            aria-label="연결된 노트로 이동하기"
            className="text-deep hover:text-accent flex min-h-11 items-center gap-0.5 font-medium"
            onClick={() => close()}
          >
            이동하기
            <ArrowUpRight size={16} />
          </Link>
        ) : (
          <span className="text-deep">연결된 노트가 없습니다.</span>
        )}
      </div>
    </div>
  );
}
