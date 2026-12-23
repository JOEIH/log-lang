import { ArrowRight } from 'lucide-react';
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
      <div className="bg-deep mr-1 h-4.5 w-0.75" />
      <h2 className="text-deep font-myeonjo flex-1 text-[22px] font-semibold">
        {header}
      </h2>
      <Link
        href={link}
        title={title}
        className="hover:text-deep hover:bg-surface group -mr-1.5 flex flex-none items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] text-gray-500 no-underline transition-colors hover:no-underline"
      >
        {linkTitle}
        <ArrowRight
          size={14}
          strokeWidth={1.8}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </header>
  );
}
