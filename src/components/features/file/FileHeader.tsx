'use client';

import { Button } from '@/components/ui/button';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { ArrowLeft, NotebookPen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import FileActionMenu from './FileActionMenu';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export default function FileHeader({
  fileId,
  children
}: {
  fileId: string;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const { data: file } = useGetFileDetail(fileId);
  const { open: isOpenSidebar } = useSidebar();

  const noteId = file?.notes[0]?.id ?? null;

  return (
    <header className="bg-background border-line flex h-14.25 w-full flex-none items-center gap-1 border-b px-4">
      <div className="flex min-w-0 flex-1 items-center gap-1.5">
        <SidebarTrigger
          aria-label="사이드바 열고 닫기"
          className={cn(
            `border-line text-deep hover:bg-primary/8 hover:text-deep h-8 w-8 flex-none cursor-pointer rounded-md border ${isOpenSidebar ? 'bg-line hover:bg-line' : ''}`
          )}
        />

        <div
          aria-hidden="true"
          className="bg-line ml-1 hidden h-5 w-px flex-none md:block"
        />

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

        <p className="-ml-0.5 w-full min-w-0 truncate">{file.fileName}</p>
      </div>

      <div className="ml-auto flex flex-none items-center gap-1.5">
        {children}
        <Button
          variant="outline"
          disabled={!noteId}
          className="text-deep flex cursor-pointer gap-2 rounded-md border px-3 py-4"
          onClick={() => router.push(`/notes/${noteId}`)}
        >
          <NotebookPen />
          <span className="hidden md:inline">노트</span>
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
