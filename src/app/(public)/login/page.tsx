import GoogleLoginButton from '@/components/features/auth/GoogleLoginButton';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function Login() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) redirect('/home'); // 이미 로그인한 유저는 서비스로

  return <GoogleLoginButton />;
}
