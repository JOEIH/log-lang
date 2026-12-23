'use client';

import { useGetHomeFiles } from '@/hooks/file/useGetHomeFiles';
import { FilePlusCorner, Plus } from 'lucide-react';
import HomeFileItem from './HomeFileItem';
import { useModalStore } from '@/lib/store/useModalStore';
import HomeSectionHeader from '@/components/common/HomeHeader';
import { Button } from '@/components/ui/button';

export default function HomeFiles() {
  const { data: files } = useGetHomeFiles();
  const { open } = useModalStore();

  return (
    <section className="flex flex-col gap-6">
      <HomeSectionHeader
        header="저장한 파일"
        link="/documents"
        title="파일 페이지로"
      />

      <div className="flex h-full items-center gap-3.5">
        {files.length > 0 ? (
          <div className="flex h-full min-w-0 flex-1 gap-3.5 overflow-x-auto pt-1 pb-2">
            <button
              aria-label="새 파일 추가"
              className="hover:text-accent hover:bg-surface-strong/80 bg-surface text-line flex h-52 w-40 flex-none cursor-pointer flex-col items-start justify-between border px-1 py-2 text-sm font-medium"
              onClick={() => open({ type: 'file-upload' })}
            >
              <FilePlusCorner
                size={80}
                strokeWidth={1}
              />
              <div className="w-full px-2 py-1 text-right">새 파일 추가</div>
            </button>

            {files.map((file) => (
              <HomeFileItem
                key={file.fileId}
                file={file}
              />
            ))}
          </div>
        ) : (
          <div className="bg-surface border-line flex w-full flex-col items-start gap-5.5 rounded-lg border-[1.5px] border-dashed px-8 py-7.5 md:flex-row md:items-center">
            <div className="border-line bg-card text-muted flex h-16.5 w-13.5 items-end justify-center rounded-lg border p-2.25 font-mono text-xs">
              PDF
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <p className="text-deep text-[17px] font-bold">
                첫 파일을 올려보세요
              </p>
              <p className="text-muted text-sm">
                PDF 파일에서 모르는 문장을 드래그하고 원하는 언어로 번역할 수
                있어요.
                <br />
                10MB 이하의 PDF 파일을 지원해요.
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => open({ type: 'file-upload' })}
              aria-label="파일 추가 버튼"
              className="cursor-pointer px-3 py-4.5 font-semibold"
            >
              <Plus />
              파일 추가
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
