import AppSideBar from '@/components/layouts/AppSideBar';
import GlobalModal from '@/components/modal/GlobalModal';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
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
        <main className="h-full w-full min-w-0 overflow-y-auto">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
