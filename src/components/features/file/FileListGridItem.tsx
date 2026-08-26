import { formatDate } from '@/lib/utils/date';
import { FileListItem } from '@/types/file';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';

export default function FileListGridItem({ file }: { file: FileListItem }) {
  return (
    <div className="relative flex min-h-32 w-full justify-between gap-4 rounded-md border p-4">
      <Link
        href={`/documents/${file.id}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
        <div className="line-clamp-2 min-h-0 flex-1 wrap-break-word">
          {file.fileName}
        </div>
        <p className="text-sm text-gray-400">{formatDate(file.createdAt)}</p>
      </div>

      <div className="relative z-10">
        <FileActionMenu
          fileName={file.fileName}
          fileId={file.id}
        />
      </div>
    </div>
  );
}
