'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Github from '@/assets/icon/GitHub_Invertocat_Black.svg';

export default function Header() {
  const pathname = usePathname();
  const isDetailPage = /^\/(documents|notes)\/[^/]+$/.test(pathname);

  if (isDetailPage) return null;

  return (
    <header className="bg-background border-b-line flex h-14 w-full flex-none items-center justify-between border border-b px-4">
      <div className="flex items-center gap-2">
        <Link
          href="/home"
          className="font-serif text-lg font-semibold"
        >
          LogLang
        </Link>
      </div>
      <Link
        aria-label="서비스 레포지토리 이동"
        href={'https://github.com/JOEIH/log-lang'}
        target="_blank"
        className="border-line rounded-md border p-1.5 hover:bg-black/10"
      >
        <Github
          width={20}
          height={20}
        />
      </Link>
    </header>
  );
}
