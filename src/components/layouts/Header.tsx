'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarTrigger, useSidebar } from '../ui/sidebar';
import { Home } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();
  const isDetailPage = /^\/(documents|notes)\/[^/]+$/.test(pathname);
  const isNotHome = pathname !== '/home';
  const { open: isOpenSidebar } = useSidebar();

  if (isDetailPage) return null;

  return (
    <header className="bg-background border-line flex h-14.25 w-full flex-none items-center justify-between gap-1 border-b px-4">
      <div className="flex items-center gap-2">
        <SidebarTrigger
          className={`hover:bg-line text-ink h-8 w-8 cursor-pointer rounded-md ${isOpenSidebar ? 'bg-line' : ''}`}
        />
        <Link
          href="/home"
          className="font-serif text-lg font-semibold"
        >
          LogLang
        </Link>
      </div>

      {isNotHome && (
        <Link
          aria-label="홈으로 이동"
          href={'/home'}
          className="hover:bg-line text-ink rounded-md p-2"
        >
          <Home size={18} />
        </Link>
      )}
    </header>
  );
}
