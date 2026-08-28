import { formatDate } from '@/lib/utils/date';
import Link from 'next/link';
import FileActionMenu from './FileActionMenu';
import { FileItem } from '@/types/file';

export default function FileListRowItem({ file }: { file: FileItem }) {
  return (
    <div className="hover:bg-surface relative box-border flex w-full items-center gap-2 rounded-full border border-transparent px-4 py-2 transition-colors">
      <Link
        href={`/documents/${file.fileId}`}
        className="absolute inset-0"
        aria-label={file.fileName}
      />

      <p className="flex-1">{file.fileName}</p>
      <p className="text-sm text-gray-400">{formatDate(file.createdAt)}</p>

      <div className="relative z-10 ml-2">
        <FileActionMenu
          fileName={file.fileName}
          fileId={file.fileId}
        />
      </div>
    </div>
  );
}
