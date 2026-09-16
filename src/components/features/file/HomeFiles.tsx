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
    <section className="flex flex-col gap-3">
      <HomeSectionHeader
        header="저장한 파일"
        link="/documents"
        title="파일 페이지로"
      />

      <div className="flex h-full items-center gap-3.5">
        {files.length > 0 ? (
          <>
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
              {files.map((file) => (
                <HomeFileItem
                  key={file.fileId}
                  file={file}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="bg-surface border-line flex w-full items-center gap-5.5 rounded-lg border-[1.5px] border-dashed px-8 py-7.5">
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
