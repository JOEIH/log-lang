import { OverviewNote } from '@/types/note';
import NoteListGridItem from './NoteListGridItem';

export default function NoteListGridView({ data }: { data: OverviewNote[] }) {
  return (
    <div className="mx-6 grid grid-cols-[repeat(auto-fill,minmax(196px,1fr))] gap-4 py-2">
      {data.map((item) => (
        <NoteListGridItem
          key={item.id}
          note={item}
        />
      ))}
    </div>
  );
}
