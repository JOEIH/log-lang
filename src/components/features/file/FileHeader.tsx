'use client';

import { Button } from '@/components/ui/button';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { ArrowLeft, NotebookPen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import FileActionMenu from './FileActionMenu';

export default function FileHeader({ fileId }: { fileId: string }) {
  const router = useRouter();
  const { data: file } = useGetFileDetail(fileId);

  const noteId = file?.notes[0]?.id ?? null;

  return (
    <header className="flex h-16 flex-none items-center justify-between bg-white px-4">
      <button
        onClick={() => router.back()}
        aria-label="뒤로가기"
        className="hover:text-primary box-border cursor-pointer rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100"
      >
        <ArrowLeft
          size={24}
          strokeWidth={1.5}
        />
      </button>

      <p>{file.fileName}</p>

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          disabled={!noteId}
          className="cursor-pointer"
          onClick={() => router.push(`/notes/${noteId}`)}
        >
          <NotebookPen size={32} />
        </Button>

        <FileActionMenu
          fileId={fileId}
          fileName={file.fileName}
        />
      </div>
    </header>
  );
}
