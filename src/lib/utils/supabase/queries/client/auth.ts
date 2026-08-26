import { ErrorClass } from '@/lib/error';
import { createBrowserSupabaseClient } from '../../client';

// 구글 로그인
export async function googleLogin() {
  const supabase = createBrowserSupabaseClient();
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/auth/callback`
    }
  });

  if (error) {
    console.error('failed google login');
    throw new ErrorClass('구글 로그인 실패');
  }
}

// 로그아웃
export async function logout() {
  const supabase = await createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인 상태가 아닙니다.');

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error('❌ 로그아웃 실패: ', error);
    throw new ErrorClass('로그아웃에 실패했습니다.');
  }
}
