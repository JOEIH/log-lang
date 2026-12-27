'use client';

import { FileItem } from '@/types/file';
import FileActionMenu from './FileActionMenu';
import { calculateDDay, formatDate } from '@/lib/utils/date';
import Link from 'next/link';
import Tag from '@/components/common/Tag';
import { cn } from '@/lib/utils';

export default function HomeFileItem({ file }: { file: FileItem }) {
  const { isExpired, label } = calculateDDay(file.expiresAt);

  return (
    <div
      aria-disabled={isExpired}
      className={cn(
        'border-surface bg-card relative flex h-52 w-44 flex-none flex-col items-center overflow-hidden border shadow-md transition-transform',
        isExpired ? 'cursor-default' : 'cursor-pointer hover:scale-[1.01]'
      )}
    >
      {!isExpired && (
        <Link
          href={`/documents/${file.fileId}`}
          className="absolute inset-0"
          aria-label={file.fileName}
        />
      )}

      <div
        className={cn(
          'flex min-h-0 w-full flex-1 flex-col gap-2 p-3.5',
          isExpired && 'opacity-30'
        )}
      >
        <Tag
          item={label}
          classname="bg-deep/50"
        />
        <div className="overflow-hidden font-medium">{file.fileName}</div>
      </div>

      <div className="border-t-surface relative z-10 flex w-full items-center justify-between border-t py-2.25 pr-1 pl-3">
        <div className="text-xs text-[#6E6C5F]">
          {formatDate(file.createdAt)}
        </div>
        <FileActionMenu
          fileId={file.fileId}
          fileName={file.fileName}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="xs"
        />
      </div>
    </div>
  );
}
