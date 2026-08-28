import { Button } from '@/components/ui/button';
import { useGetFileDetail } from '@/hooks/file/useGetFileDetail';
import { Info } from 'lucide-react';
import { useModalStore } from '@/lib/store/useModalStore';

export default function FileHeader({ fileId }: { fileId: string }) {
  const { data: file } = useGetFileDetail(fileId);
  const { open } = useModalStore();

  return (
    <header className="flex h-16 flex-none items-center justify-between bg-white px-4">
      <p>{file.fileName}</p>
      <Button
        variant="ghost"
        className="cursor-pointer"
        onClick={() => open({ type: 'file-info', props: { fileId: fileId } })}
      >
        <Info size={32} />
      </Button>
    </header>
  );
}
