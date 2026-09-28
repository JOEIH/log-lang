import GoogleLoginButton from '@/components/features/auth/GoogleLoginButton';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function Login() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) redirect('/home'); // 이미 로그인한 유저는 서비스로

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#FBFBF9] px-5 py-12">
      <div className="mt-[-6vh] flex w-full max-w-90 flex-col items-center gap-10">
        <div className="flex flex-col items-center gap-4.5 text-center">
          <div className="bg-deep text-on-deep grid size-12 place-items-center rounded-[13px] text-[22px] font-bold shadow-[0_6px_16px_-6px_rgba(49,59,38,0.5)]">
            L
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-deep font-serif text-2xl font-semibold tracking-[-0.01em]">
              LogLang에 오신 걸 환영해요
            </h1>
            <p className="text-sm leading-relaxed text-[#6F6C5C]">
              구글 계정으로 바로 시작할 수 있어요.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <GoogleLoginButton />
          <p className="text-muted text-center text-xs leading-[1.7] break-keep">
            계속하면 LogLang의{' '}
            <Link
              href="/terms"
              className="text-ink hover:text-deep underline underline-offset-2"
            >
              이용약관
            </Link>{' '}
            및{' '}
            <Link
              href="/privacy"
              className="text-ink hover:text-deep underline underline-offset-2"
            >
              개인정보처리방침
            </Link>
            에 동의하게 됩니다.
          </p>
        </div>
      </div>
    </main>
  );
}
