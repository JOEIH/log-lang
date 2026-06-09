'use client';

import { FileListItem } from '@/types/file';
import { useState } from 'react';
import FileListRowItem from './FileListRowItem';
import FileListGridItem from './FileListGridItem';

export default function FileListView({ data }: { data: FileListItem[] }) {
  const [view, setView] = useState<'list' | 'grid'>('list');

  return (
    <div className="w-full">
      <nav className="flex gap-2">
        <button
          onClick={() => setView('list')}
          className="cursor-pointer"
        >
          행 보기
        </button>
        <button
          onClick={() => setView('grid')}
          className="cursor-pointer"
        >
          그리드 보기
        </button>
      </nav>

      {data.length === 0 ? (
        <div>파일을 업로드해보세요!</div>
      ) : view === 'list' ? (
        <div className="flex flex-col gap-2">
          {data.map((item) => (
            <FileListRowItem
              key={item.id}
              file={item}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {data.map((item) => (
            <FileListGridItem
              key={item.id}
              file={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}
