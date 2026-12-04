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
        'border-line bg-card relative flex min-h-54 w-full flex-col justify-between gap-4 overflow-hidden rounded-xl border transition-shadow',
        isExpired
          ? 'cursor-default'
          : 'cursor-pointer hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]'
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
        <Tag item={file.fileType.split('/')[1].toUpperCase() ?? 'PDF'} />

        <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
          <div className="line-clamp-2 min-h-0 flex-1 font-medium wrap-break-word">
            {file.fileName}
          </div>
          <p className="text-muted font-mono text-xs">
            {formatDate(file.createdAt)}
          </p>
        </div>
      </div>

      <div className="bg-surface border-line relative z-10 flex w-full items-center justify-between rounded-b-xl border-t py-2 pr-1 pl-3">
        <span className="text-muted font-mono text-xs">{label}</span>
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
