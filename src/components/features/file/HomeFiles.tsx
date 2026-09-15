'use client';

import { useGetHomeFiles } from '@/hooks/file/useGetHomeFiles';
import { FilePlusCorner } from 'lucide-react';
import HomeFileItem from './HomeFileItem';
import { useModalStore } from '@/lib/store/useModalStore';
import HomeSectionHeader from '@/components/common/HomeHeader';

export default function HomeFiles() {
  const { data: files } = useGetHomeFiles();
  const { open } = useModalStore();

  return (
    <section className="flex flex-col gap-2">
      <HomeSectionHeader
        header="저장한 파일"
        link="/documents"
        title="파일 페이지로"
      />

      <div className="flex h-full items-center gap-3.5">
        <button
          aria-label="새 파일 추가"
          className="hover:text-accent hover:border-accent text-muted border-line flex h-53.5 w-40 flex-none cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed p-8 font-medium"
          onClick={() => open({ type: 'file-upload' })}
        >
          <FilePlusCorner
            size={30}
            strokeWidth={1.5}
          />
          파일 추가
        </button>

        <div className="flex h-full min-w-0 flex-1 gap-3.5 overflow-x-auto py-3">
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
      </div>
    </section>
  );
}
