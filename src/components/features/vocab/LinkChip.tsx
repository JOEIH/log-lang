import Link from 'next/link';

export default function LinkChip({
  href,
  title,
  icon,
  linkText
}: {
  href: string;
  title: string;
  icon: React.ReactNode;
  linkText: string;
}) {
  return (
    <Link
      href={href}
      title={title}
      className="text-ink hover:text-deep bg-surface hover:bg-muted/30 flex h-7 max-w-full min-w-0 items-center gap-1.5 rounded-md pr-2.5 pl-2 text-[13px] transition-colors"
    >
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 truncate">{linkText}</span>
    </Link>
  );
}
