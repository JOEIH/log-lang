import { useModalStore } from '@/lib/store/useModalStore';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

export default function CloseButton({
  ariaLabel,
  classname
}: {
  ariaLabel: string;
  classname?: string;
}) {
  const { close } = useModalStore();

  return (
    <button
      type="button"
      onClick={close}
      aria-label={ariaLabel}
      className={cn(
        `hover:text-deep hover:bg-surface text-ink/80 -mt-2 -mr-2.5 h-fit flex-none cursor-pointer rounded-full p-2`,
        classname
      )}
    >
      <X
        size={22}
        strokeWidth={1.5}
      />
    </button>
  );
}
