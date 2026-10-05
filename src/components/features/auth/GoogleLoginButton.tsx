'use client';

import { googleLogin } from '@/lib/utils/supabase/queries/client/auth';
import GoogleIcon from '@/assets/icon/Google__G__logo.svg';

export default function GoogleLoginButton() {
  return (
    <button
      type="button"
      onClick={googleLogin}
      className="border-line text-deep focus-visible:ring-accent/30 active:bg-surface flex h-12.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border bg-white font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-[background,border-color,box-shadow] hover:border-[#C9C6B4] hover:bg-[#FAF9F4] hover:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.1)] focus-visible:ring-3 focus-visible:outline-none disabled:cursor-default disabled:hover:bg-white"
    >
      <GoogleIcon className="size-6" />
      구글로 계속하기
    </button>
  );
}
