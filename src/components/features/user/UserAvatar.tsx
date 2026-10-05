import { cn } from '@/lib/utils';

const SIZE = {
  sm: 'size-7 text-sm',
  lg: 'size-18 text-[30px]'
} as const;

export function UserAvatar({
  email,
  size = 'sm',
  className
}: {
  email?: string | null;
  size?: keyof typeof SIZE;
  className?: string;
}) {
  const initial = email?.trim().charAt(0).toUpperCase() || '?';

  return (
    <span
      aria-hidden
      className={cn(
        'bg-deep text-on-deep outline-accent/60 grid shrink-0 place-items-center rounded-full font-semibold outline-[1.5px] outline-offset-2 select-none',
        SIZE[size],
        className
      )}
    >
      {initial}
    </span>
  );
}
