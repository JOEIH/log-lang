import { formatDate } from '@/lib/utils/date';
import { FileItem } from '@/types/file';

export default function FileListGridItem({ file }: { file: FileItem }) {
  return (
    <div className="flex flex-col border p-4">
      <div>{file.fileName}</div>
      <p>{formatDate(file.createdAt)}</p>
    </div>
  );
}
