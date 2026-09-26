import { FileItem } from '@/types/file';
import FileListRowItem from './FileListRowItem';

export default function FileListRowView({ data }: { data: FileItem[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(230px,2.4fr)_minmax(88px,.9fr)_minmax(76px,.6fr)_auto]">
      {/* 제목 행 */}
      <div className="bg-surface border-line text-muted sticky top-0 z-20 col-span-full grid grid-cols-subgrid items-center gap-2.5 border-b px-4.5 py-2.75 text-[13px] whitespace-nowrap">
        <div>파일 이름</div>
        <div className="hidden justify-self-center md:block">만료 기한</div>
        <div className="hidden justify-self-center md:block">생성일</div>
      </div>

      {/* 아이템 행 */}
      {data.length === 0 ? (
        <div>파일을 업로드해보세요!</div>
      ) : (
        <>
          {data.map((item) => (
            <FileListRowItem
              key={item.fileId}
              file={item}
            />
          ))}
        </>
      )}
    </div>
  );
}
