import { formatDate } from '@/lib/utils/date';
import { FileListItem } from '@/types/file';
import Link from 'next/link';

export default function FileListRowItem({ file }: { file: FileListItem }) {
  return (
    <Link
      href={`/documents/${file.id}`}
      className="flex w-full gap-4 border border-gray-500 p-2"
    >
      <div className="flex-1">{file.fileName}</div>
      <div>{formatDate(file.createdAt)}</div>
    </Link>
  );
}
