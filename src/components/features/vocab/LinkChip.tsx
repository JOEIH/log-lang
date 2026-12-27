import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function LinkChip({
  href,
  title,
  icon,
  linkText,
  isDisabled = false
}: {
  href: string;
  title: string;
  icon: React.ReactNode;
  linkText: string;
  isDisabled?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : undefined}
      title={title}
      className={cn(
        'group text-ink hover:text-primary flex max-w-full min-w-0 items-center gap-1.5 py-0.5 text-[13px] transition-colors',
        isDisabled && 'pointer-events-none opacity-40'
      )}
    >
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 truncate underline-offset-3 group-hover:underline">
        {linkText}
      </span>
    </Link>
  );
}
