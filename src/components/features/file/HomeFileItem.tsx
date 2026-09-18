'use client';

import { FileItem } from '@/types/file';
import FileActionMenu from './FileActionMenu';
import { calculateDDay } from '@/lib/utils/date';
import Link from 'next/link';

export default function HomeFileItem({ file }: { file: FileItem }) {
  return (
    <div className="border-line bg-card relative flex h-53.5 w-44 flex-none cursor-pointer flex-col items-center overflow-hidden rounded-[14px] border hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <div className="flex min-h-0 w-full flex-1 flex-col gap-2 p-3.5">
        <div className="bg-surface text-muted w-fit rounded-sm px-1.25 py-0.5 text-[9.5px]">
          {file.fileType.split('/')[1].toUpperCase() ?? 'PDF'}
        </div>
        <div className="overflow-hidden font-medium">{file.fileName}</div>
      </div>

      <div className="bg-surface border-line relative z-10 flex w-full items-center justify-between rounded-b-xl border-t py-2.25 pr-1 pl-3">
        <span className="text-muted font-mono text-xs">
          {file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨'}
        </span>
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
