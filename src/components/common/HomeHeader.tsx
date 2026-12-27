import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface HomeSectionHeaderProps {
  header: string;
  link: string;
  title: string;
  linkTitle?: string;
  icon?: React.ReactNode;
}

export default function HomeSectionHeader({
  header,
  link,
  title,
  linkTitle = '전체보기',
  icon
}: HomeSectionHeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        {icon}
        <div className="text-primary relative isolate w-fit text-[21px] leading-snug font-medium tracking-tight before:absolute before:-inset-x-1 before:bottom-px before:-z-10 before:h-[45%] before:-skew-y-1 before:bg-[#f1e8be] before:content-['']">
          {header}
        </div>
      </div>
      <Link
        href={link}
        title={title}
        className="hover:text-deep hover:bg-sidebar/8 group text-secondary -mr-1.5 flex flex-none items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] no-underline transition-colors hover:no-underline"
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
