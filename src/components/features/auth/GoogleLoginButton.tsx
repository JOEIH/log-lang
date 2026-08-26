'use client';

import { googleLogin } from '@/lib/utils/supabase/queries/client/auth';

export default function GoogleLoginButton() {
  //   const handleLogin = async () => {
  //     const supabase = createBrowserSupabaseClient();
  //     const { error } = await supabase.auth.signInWithOAuth({
  //       provider: 'google',
  //       options: {
  //         redirectTo: `${location.origin}/auth/callback`
  //       }
  //     });

  //     if (error) {
  //       console.error('failed google login');
  //       return;
  //     }
  //   };

  return (
    <button
      className="border border-black"
      onClick={googleLogin}
    >
      구글 로그인
    </button>
  );
}
