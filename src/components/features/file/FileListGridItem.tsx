import { calculateDDay, formatDate } from '@/lib/utils/date';

import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';
import Tag from '@/components/common/Tag';
import { cn } from '@/lib/utils';

export default function FileListGridItem({ file }: { file: FileItem }) {
  const { isExpired, label } = calculateDDay(file.expiresAt);

  return (
    <div
      aria-disabled={isExpired}
      className={cn(
        'border-surface bg-card relative flex min-h-48 w-full flex-col justify-between gap-4 overflow-hidden border shadow-md hover:scale-[1.01]',
        isExpired
          ? 'cursor-default'
          : 'cursor-pointer hover:transition-transform'
      )}
    >
      {!isExpired && (
        <Link
          href={`/documents/${file.fileId}`}
          className="absolute inset-0"
          aria-label={file.fileName}
        />
      )}

      <div className={cn('flex flex-col gap-2 p-4', isExpired && 'opacity-30')}>
        <Tag
          item={label}
          classname="bg-deep/50"
        />

        <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
          <div className="line-clamp-2 min-h-0 flex-1 font-medium wrap-break-word">
            {file.fileName}
          </div>
          <p className="text-muted text-xs">
            {file.notes[0] ? '연결된 노트 있음' : '연결된 노트 없음'}
          </p>
        </div>
      </div>

      <div className="border-t-surface relative z-10 flex w-full items-center justify-between border-t py-2 pr-1 pl-3">
        <div className="text-xs text-[#6E6C5F]">
          {formatDate(file.createdAt)}
        </div>
        <FileActionMenu
          fileName={file.fileName}
          fileId={file.fileId}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="xs"
        />
      </div>
    </div>
  );
}
