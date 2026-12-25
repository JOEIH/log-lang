import { Button } from '@/components/ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { cn } from '@/lib/utils';
import { FilePlusCorner } from 'lucide-react';

export default function AddFileButton({
  classname,
  labelClassName
}: {
  classname?: string;
  labelClassName?: string;
}) {
  const { open } = useModalStore();
  return (
    <Button
      variant="secondary"
      aria-label="새로운 파일 추가"
      onClick={() => open({ type: 'file-upload' })}
      className={cn(
        'flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 text-sm group-data-[collapsible=icon]:size-9 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:rounded-md group-data-[collapsible=icon]:px-0 hover:brightness-120',
        classname
      )}
    >
      <FilePlusCorner
        className="size-4.5 shrink-0"
        strokeWidth={1.8}
      />
      <span
        className={cn('group-data-[collapsible=icon]:hidden', labelClassName)}
      >
        새로운 파일 추가
      </span>
    </Button>
  );
}
