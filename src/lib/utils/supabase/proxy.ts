import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

export async function updateSession(request: NextRequest) {
  // 기본 응답 객체
  let supabaseResponse = NextResponse.next({
    request
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // 유저가 브라우저에서 서버로 요청을 보낼 때 안에 든 쿠키를 가져옴
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          // 1. 이후 실행될 서버 컴포넌트에 새 쿠키 알려줌
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          // 2. 응답 객체 갱신
          supabaseResponse = NextResponse.next({
            request
          });

          //3. 브라우저(로컬)에 새 쿠키 전달
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          );
        }
      }
    }
  );

  // 쿠키 갱신을 위한 필수 코드
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;
  const url = request.nextUrl.clone();
  const { pathname } = request.nextUrl;

  const PUBLIC_PATH = ['/login', '/auth', '/start', '/terms', '/privacy'];

  const isPublic = PUBLIC_PATH.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  // 로그인하지 않은 유저 처리 - 비로그인 유저 접근 차단
  if (!user && !isPublic) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  if (user && pathname.startsWith('/login')) {
    url.pathname = '/home';
    return NextResponse.redirect(url);
  }

  // 쿠키 검사 -> 만약 쿠키가 만료됐으면 쿠키 갱신 -> 새 쿠키가 결합된 응답 객체를 서버 컴포넌트에 전달
  return supabaseResponse;
}
