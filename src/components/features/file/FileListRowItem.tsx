import { formatDate } from '@/lib/utils/date';
import { FileListItem } from '@/types/file';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';

export default function FileListRowItem({ file }: { file: FileListItem }) {
  return (
    <div className="hover:bg-surface relative box-border flex w-full items-center gap-2 rounded-full border border-transparent px-4 py-2 transition-colors">
      <Link
        href={`/documents/${file.id}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <p className="flex-1">{file.fileName}</p>
      <p className="text-sm text-gray-400">{formatDate(file.createdAt)}</p>

      <div className="relative z-10 ml-2">
        <FileActionMenu
          fileName={file.fileName}
          fileId={file.id}
        />
      </div>
    </div>
  );
}
