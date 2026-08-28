'use client';

import { Button } from '@/components/ui/button';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { Info, NotebookPen } from 'lucide-react';
import { useModalStore } from '@/lib/store/useModalStore';
import { useRouter } from 'next/navigation';

export default function FileHeader({ fileId }: { fileId: string }) {
  const router = useRouter();
  const { data: file } = useGetFileDetail(fileId);
  const { open } = useModalStore();

  const noteId = file?.notes[0]?.id ?? null;

  return (
    <header className="flex h-16 flex-none items-center justify-between bg-white px-4">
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
        <Button
          variant="outline"
          className="cursor-pointer"
          onClick={() => open({ type: 'file-info', props: { fileId: fileId } })}
        >
          <Info size={32} />
        </Button>
      </div>
    </header>
  );
}
