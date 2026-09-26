import { calculateDDay, formatDate } from '@/lib/utils/date';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';

export default function FileListRowItem({ file }: { file: FileItem }) {
  const expiredDDay = file.expiresAt ? calculateDDay(file.expiresAt) : '만료됨';
  const formattedCreatedAt = formatDate(file.createdAt);

  return (
    <div className="border-line hover:bg-surface relative col-span-full grid cursor-pointer grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-3.5">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <div className="flex flex-col justify-center gap-1">
        <p className="min-w-0 truncate">{file.fileName}</p>
        <div className="text-muted flex items-center gap-1.5 text-sm md:hidden">
          <span>만료 기한 {expiredDDay}</span>
          <span>·</span>
          <span>{formattedCreatedAt} 생성</span>
        </div>
      </div>

      <p className="text-muted hidden min-w-0 justify-self-center font-mono text-sm md:block">
        {expiredDDay}
      </p>
      <p className="text-muted hidden min-w-0 justify-self-center font-mono text-sm md:block">
        {formattedCreatedAt}
      </p>

      <div className="relative z-10 min-w-0 self-start md:self-center">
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
