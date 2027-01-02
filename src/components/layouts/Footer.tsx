'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const isUserPage = /^\/(user|documents|notes)\/[^/]+$/.test(pathname);

  if (isUserPage) return null;

  return (
    <footer className="border-line h-full w-full border-t text-sm text-[#6F6C5C]">
      <div className="mx-auto flex max-w-230 flex-col items-center justify-around gap-3 px-4 py-6 md:flex-row md:justify-between">
        <nav
          aria-label="하단 메뉴"
          className="flex w-full justify-around md:w-fit md:gap-4"
        >
          <Link
            href="/privacy"
            className="hover:text-primary hover:font-medium hover:underline"
          >
            개인정보처리방침
          </Link>
          <Link
            href="/terms"
            className="hover:text-primary hover:font-medium hover:underline"
          >
            이용약관
          </Link>
          <a
            href="https://open.kakao.com/o/sljIQ23i"
            className="hover:text-primary hover:font-medium hover:underline"
            target="_blank"
          >
            카카오톡 문의하기
          </a>
          <a
            href="https://github.com/JOEIH/log-lang"
            target="_blank"
            className="hover:text-primary hover:font-medium hover:underline"
          >
            GitHub
          </a>
        </nav>

        <span className="w-fit">© 2027 LogLang</span>
      </div>
    </footer>
  );
}
