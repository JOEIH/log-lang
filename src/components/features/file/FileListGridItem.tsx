import { formatDate } from '@/lib/utils/date';
import { FileListItem } from '@/types/file';
import Link from 'next/link';

export default function FileListGridItem({ file }: { file: FileListItem }) {
  return (
    <Link
      href={`/documents/${file.id}`}
      className="flex flex-col border p-4"
    >
      <div>{file.fileName}</div>
      <p>{formatDate(file.createdAt)}</p>
    </Link>
  );
}
