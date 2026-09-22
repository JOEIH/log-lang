import { FileItem } from '@/types/file';
import FileListGridItem from './FileListGridItem';

export default function FileListGridView({ data }: { data: FileItem[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-4 py-2">
      {data.length === 0 ? (
        <div>파일을 업로드해보세요!</div>
      ) : (
        <>
          {data.map((item) => (
            <FileListGridItem
              key={item.fileId}
              file={item}
            />
          ))}
        </>
      )}
    </div>
  );
}
