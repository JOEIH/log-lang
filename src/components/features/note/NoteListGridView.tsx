import { OverviewNote } from '@/types/note';
import NoteListGridItem from './NoteListGridItem';

export default function NoteListGridView({ data }: { data: OverviewNote[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-4 py-2">
      {data.length === 0 ? (
        <div>파일과 연결된 노트를 생성해보세요!</div>
      ) : (
        <>
          {data.map((item) => (
            <NoteListGridItem
              key={item.id}
              note={item}
            />
          ))}
        </>
      )}
    </div>
  );
}
