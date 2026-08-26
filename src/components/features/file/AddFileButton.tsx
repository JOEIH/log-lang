import { Button } from '@/components/ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { Plus } from 'lucide-react';

export default function AddFileButton() {
  const { open } = useModalStore();
  return (
    <Button
      variant="outline"
      className="mt-4 cursor-pointer rounded-sm px-3 py-6"
      onClick={() => open({ type: 'file-upload' })}
    >
      <Plus />
      새로운 파일 추가
    </Button>
  );
}
