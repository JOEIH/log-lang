import { Button } from '@/components/ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { FilePlusCorner } from 'lucide-react';

export default function AddFileButton() {
  const { open } = useModalStore();
  return (
    <Button
      variant="secondary"
      className="flex h-14.5 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 group-data-[collapsible=icon]:h-8.5 group-data-[collapsible=icon]:w-8.5 group-data-[collapsible=icon]:rounded-md"
      onClick={() => open({ type: 'file-upload' })}
    >
      <FilePlusCorner />
      <span className="group-data-[collapsible=icon]:hidden">
        새로운 파일 추가
      </span>
    </Button>
  );
}
