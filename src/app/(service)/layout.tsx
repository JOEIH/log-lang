import AppSideBar from '@/components/layouts/AppSideBar';
import GlobalModal from '@/components/modal/GlobalModal';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toast';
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
    <div className="flex h-screen w-screen">
      <GlobalModal />
      <SidebarProvider>
        <AppSideBar />
        <SidebarTrigger className="fixed top-4 left-4 z-50 cursor-pointer" />
        <main className="mx-10 h-full w-full max-w-300 px-8">{children}</main>
      </SidebarProvider>
      <Toaster />
    </div>
  );
}
