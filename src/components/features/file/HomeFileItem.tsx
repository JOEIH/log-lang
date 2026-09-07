'use client';

import { FileItem } from '@/types/file';
import FileActionMenu from './FileActionMenu';
import { calculateDDay } from '@/lib/utils/date';
import Link from 'next/link';

export default function HomeFileItem({ file }: { file: FileItem }) {
  return (
    <div className="relative flex min-h-0 min-w-40 cursor-pointer flex-col gap-2 rounded-sm p-1 hover:bg-black/10">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />
      <div className="flex-1 rounded-sm bg-white p-3">{file.fileName}</div>

      <div className="relative z-10 flex justify-between">
        <span>{file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨'}</span>
        <FileActionMenu
          fileId={file.fileId}
          fileName={file.fileName}
        />
      </div>
    </div>
  );
}
