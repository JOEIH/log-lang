import { calculateDDay, formatDate } from '@/lib/utils/date';

import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';

export default function FileListGridItem({ file }: { file: FileItem }) {
  return (
    <div className="border-line bg-card transition-[transform, box-shadow] relative flex min-h-59 w-full cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-xl border hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <div className="flex flex-col gap-2 p-4">
        <div className="bg-surface text-muted w-fit rounded-sm px-1.25 py-0.5 text-[9.5px]">
          {file.fileType.split('/')[1].toUpperCase() ?? 'PDF'}
        </div>

        <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
          <div className="line-clamp-2 min-h-0 flex-1 wrap-break-word">
            {file.fileName}
          </div>
          <p className="text-muted font-mono text-xs">
            {formatDate(file.createdAt)}
          </p>
        </div>
      </div>

      <div className="bg-surface border-line relative z-10 flex w-full items-center justify-between rounded-b-xl border-t py-2 pr-1 pl-3">
        <span className="text-muted font-mono text-xs">
          {file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨'}
        </span>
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
