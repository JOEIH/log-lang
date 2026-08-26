'use client';

import { googleLogin } from '@/lib/utils/supabase/queries/client/auth';

export default function GoogleLoginButton() {
  return (
    <button
      className="border border-black"
      onClick={googleLogin}
    >
      구글 로그인
    </button>
  );
}
