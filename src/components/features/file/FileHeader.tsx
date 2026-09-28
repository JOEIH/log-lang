'use client';

import { Button } from '@/components/ui/button';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { ArrowLeft, NotebookPen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import FileActionMenu from './FileActionMenu';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function FileHeader({ fileId }: { fileId: string }) {
  const router = useRouter();
  const { data: file } = useGetFileDetail(fileId);

  const noteId = file?.notes[0]?.id ?? null;

  return (
    <header className="bg-background border-line flex h-16 flex-none items-center justify-between gap-2.5 border-b px-4">
      <SidebarTrigger className="border-line hover:bg-surface text-deep h-8 w-8 cursor-pointer rounded-md border" />
      <hr className="bg-line ml-1 hidden h-5 w-px border-transparent md:block" />
      <Button
        variant="ghost"
        onClick={() => {
          if (window.history.length > 1) router.back();
          else router.push('/documents');
        }}
        aria-label="뒤로가기"
        className="hover:text-primary text-ink box-border cursor-pointer px-2 transition-colors"
      >
        <ArrowLeft size={24} />
      </Button>

      <p className="-ml-0.5 w-full truncate text-[17px]">{file.fileName}</p>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          aria-label="파일 목록 페이지로 이동"
          onClick={() => router.push('/documents')}
          className="text-muted h-9 cursor-pointer"
        >
          파일 목록
        </Button>
        <Button
          variant="outline"
          disabled={!noteId}
          className="text-deep flex cursor-pointer gap-2 rounded-md border px-3 py-4"
          onClick={() => router.push(`/notes/${noteId}`)}
        >
          <NotebookPen />
          노트
        </Button>

        <FileActionMenu
          fileId={fileId}
          fileName={file.fileName}
          buttonVariant="outline"
          btnCustom="px-3 py-4"
          btnSize="sm"
        />
      </div>
    </header>
  );
}
