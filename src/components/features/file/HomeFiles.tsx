'use client';

import { useGetHomeFiles } from '@/hooks/file/useGetHomeFiles';
import { ChevronRight, Plus } from 'lucide-react';
import HomeFileItem from './HomeFileItem';
import { useModalStore } from '@/lib/store/useModalStore';
import Link from 'next/link';

export default function HomeFiles() {
  const { data: files } = useGetHomeFiles();
  const { open } = useModalStore();

  return (
    <div className="flex max-h-120 items-center gap-3 bg-gray-100 p-4">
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
        {files.length > 0 ? (
          files.map((file) => (
            <HomeFileItem
              key={file.fileId}
              file={file}
            />
          ))
        ) : (
          <div>저장한 파일이 없습니다.</div>
        )}
      </div>

      <Link
        href={'/documents'}
        aria-label="파일 목록 페이지로 이동"
        className="flex flex-col items-center justify-center gap-1 rounded-full p-2 hover:bg-gray-200"
        title="파일 페이지로"
      >
        <ChevronRight
          size={40}
          strokeWidth={1}
        />
        <span>더 보기</span>
      </Link>
    </div>
  );
}
