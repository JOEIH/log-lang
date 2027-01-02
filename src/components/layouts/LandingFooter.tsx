'use client';

import Link from 'next/link';

export function LandingFooter() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto flex max-w-290 flex-wrap items-center gap-x-5 gap-y-2.5 px-[clamp(18px,4vw,40px)] py-6 text-sm text-[#6F6C5C]">
        <Link
          href="/terms"
          className="hover:text-primary hover:font-medium hover:underline"
        >
          이용약관
        </Link>
        <Link
          href="/privacy"
          className="hover:text-primary hover:font-medium hover:underline"
        >
          개인정보처리방침
        </Link>
        <div className="flex-1" />
        <span>© 2027 LogLang</span>
      </div>
    </footer>
  );
}
