import { calculateDDay, formatDate } from '@/lib/utils/date';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';
import { cn } from '@/lib/utils';

export default function FileListRowItem({ file }: { file: FileItem }) {
  const { isExpired, label } = calculateDDay(file.expiresAt);
  const formattedCreatedAt = formatDate(file.createdAt);

  return (
    <div
      aria-disabled={isExpired}
      className={cn(
        'border-line relative col-span-full grid grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-3.5',
        isExpired ? 'cursor-default' : 'hover:bg-surface cursor-pointer'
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
          'flex min-w-0 flex-col justify-center gap-1',
          isExpired && 'opacity-30'
        )}
      >
        <p className="min-w-0 truncate">{file.fileName}</p>
        <div className="text-muted flex items-center gap-1.5 text-sm md:hidden">
          <span>만료 기한 {label}</span>
          <span>·</span>
          <span>{formattedCreatedAt} 생성</span>
        </div>
      </div>

      <p
        className={cn(
          'text-muted hidden min-w-0 justify-self-center font-mono text-sm md:block',
          isExpired && 'opacity-30'
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          'text-muted hidden min-w-0 justify-self-center font-mono text-sm md:block',
          isExpired && 'opacity-30'
        )}
      >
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
