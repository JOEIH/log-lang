'use client';

import { useGetHomeFiles } from '@/hooks/file/useGetHomeFiles';
import { Plus } from 'lucide-react';
import HomeFileItem from './HomeFileItem';
import { useModalStore } from '@/lib/store/useModalStore';

export default function HomeFiles() {
  const { data: files } = useGetHomeFiles();
  const { open } = useModalStore();

  return (
    <div className="flex max-h-120 items-center gap-3 bg-gray-300 p-4">
      <button
        aria-label="새 파일 추가"
        className="flex h-40 w-40 flex-none cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-gray-200 bg-white p-4"
        onClick={() => open({ type: 'file-upload' })}
      >
        <Plus
          size={40}
          strokeWidth={1}
        />
        파일 추가
      </button>

      <div className="flex h-full min-w-0 flex-1 overflow-x-auto">
        {files.map((file) => (
          <HomeFileItem
            key={file.fileId}
            file={file}
          />
        ))}
      </div>
    </div>
  );
}
