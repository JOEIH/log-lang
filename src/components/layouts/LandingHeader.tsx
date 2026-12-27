'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = document.getElementById('landing-scroll');
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 8);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b bg-[#FBFBF9]/90 backdrop-blur-md transition-colors',
        scrolled ? 'border-line' : 'border-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-290 items-center gap-3 px-[clamp(18px,4vw,40px)]">
        <Link
          href="/"
          className="flex items-center gap-2.5"
        >
          <Image
            src="/icons/logo.svg"
            alt=""
            width={24}
            height={24}
            className="shrink-0"
          />
          <span className="text-deep font-serif text-[19px] font-extrabold tracking-[-0.01em]">
            LogLang
          </span>
        </Link>
        <div className="flex-1" />
        <Link
          href="/login"
          className="bg-deep text-on-deep flex h-9.5 items-center rounded-[10px] px-4 text-sm font-semibold transition-colors hover:bg-[#252D1C]"
        >
          로그인
        </Link>
      </div>
    </header>
  );
}
