import { FileItem } from '@/types/file';
import FileListGridItem from './FileListGridItem';

export default function FileListGridView({ data }: { data: FileItem[] }) {
  return (
    <div className="mx-6 grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-4 py-2">
      {data.map((item) => (
        <FileListGridItem
          key={item.fileId}
          file={item}
        />
      ))}
    </div>
  );
}
