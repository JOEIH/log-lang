'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Github from '@/assets/icon/GitHub_Invertocat_Black.svg';
import { SidebarTrigger, useSidebar } from '../ui/sidebar';
import { Home } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const isDetailPage = /^\/(documents|notes)\/[^/]+$/.test(pathname);
  const isNotHome = pathname !== '/home';
  const { open: isOpenSidebar } = useSidebar();

  if (isDetailPage) return null;

  return (
    <header className="bg-background border-b-line flex h-14.25 w-full flex-none items-center justify-between border border-b px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger
          className={`border-line hover:bg-surface text-deep h-8 w-8 cursor-pointer rounded-md border ${isOpenSidebar ? 'bg-line hover:bg-line' : ''}`}
        />
        <Link
          href="/home"
          className="font-serif text-lg font-semibold"
        >
          LogLang
        </Link>
      </div>

      <div className="flex items-center gap-1">
        {isNotHome && (
          <Link
            aria-label="홈으로 이동"
            href={'/home'}
            className="border-line hover:bg-surface text-muted hover:text-deep rounded-md border p-2"
          >
            <Home size={16} />
          </Link>
        )}
        <Link
          aria-label="서비스 레포지토리 이동"
          href={'https://github.com/JOEIH/log-lang'}
          target="_blank"
          className="border-line hover:bg-surface rounded-md border p-1.5"
        >
          <Github
            width={20}
            height={20}
          />
        </Link>
      </div>
    </header>
  );
}
