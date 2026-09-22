import { calculateDDay, formatDate } from '@/lib/utils/date';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';

export default function FileListRowItem({ file }: { file: FileItem }) {
  return (
    <div className="border-line hover:bg-surface relative col-span-full grid cursor-pointer grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-3.5">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <p className="min-w-0 truncate">{file.fileName}</p>
      <p className="text-muted min-w-0 justify-self-center font-mono text-sm">
        {file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨'}
      </p>
      <p className="text-muted min-w-0 justify-self-center font-mono text-sm">
        {formatDate(file.createdAt)}
      </p>

      <div className="relative z-10 min-w-0">
        <FileActionMenu
          fileName={file.fileName}
          fileId={file.fileId}
          buttonVariant="hover"
          btnCustom="px-2 py-1"
          btnSize="sm"
        />
      </div>
    </div>
  );
}
