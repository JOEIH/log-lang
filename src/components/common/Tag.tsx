import { cn } from '@/lib/utils';

export default function Tag({
  item,
  classname
}: {
  item: string;
  classname?: string;
}) {
  return (
    <div
      className={cn(
        'bg-deep w-fit flex-none rounded-xs px-1.25 py-0.5 text-[11px] text-white',
        classname
      )}
    >
      {item}
    </div>
  );
}
