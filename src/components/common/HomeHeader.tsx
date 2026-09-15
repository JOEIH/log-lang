import Link from 'next/link';

interface HomeSectionHeaderProps {
  header: string;
  link: string;
  title: string;
  linkTitle?: string;
}

export default function HomeSectionHeader({
  header,
  link,
  title,
  linkTitle = '전체보기'
}: HomeSectionHeaderProps) {
  return (
    <header className="flex items-center gap-3">
      <h2 className="text-deep flex-1 font-serif text-xl font-semibold">
        {header}
      </h2>
      <Link
        href={link}
        className="flex flex-none items-center gap-1 text-sm hover:underline"
        title={title}
      >
        <span className="opacity-50">{linkTitle} &rarr;</span>
      </Link>
    </header>
  );
}
