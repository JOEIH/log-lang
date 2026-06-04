import SideBar from '@/components/layouts/SideBar';
import GlobalModal from '@/components/modal/GlobalModal';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { redirect } from 'next/navigation';

export default async function ServiceLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 login 페이지로 리다이렉트
  if (!user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-full w-full min-w-full">
      <SideBar />
      <GlobalModal />
      <main className="m-auto">{children}</main>
    </div>
  );
}
