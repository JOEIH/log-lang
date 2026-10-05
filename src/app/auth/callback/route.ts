import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  // 구글 로그인 완료 후의 리다이렉트 처리
  // 1. next가 포함된 파라미터 url이면 해당 경로로 이동
  // 2. next값이 null이거나 undefined면 기본값인 /home으로 이동
  let next = searchParams.get('next') ?? '/home';

  // 3. next값이 외부 url이면 /start 로 덮어씌워서 오픈 리다이렉트 공격 방지
  // 외부 도메인(https://...) 및 프로토콜 상대 경로(//...) 공격을 모두 방어
  if (
    !next.startsWith('/') ||
    next.startsWith('//') ||
    next.startsWith('/\\')
  ) {
    next = '/home';
  }

  if (code) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const forwardHost = request.headers.get('x-forwarded-host');
      const isLocalEnv = process.env.NODE_ENV === 'development';
      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardHost) {
        return NextResponse.redirect(`https://${forwardHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
