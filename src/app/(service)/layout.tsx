import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import AppSideBar from '@/components/layouts/AppSideBar';
import GlobalModal from '@/components/modal/GlobalModal';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { BaseGetUserInfoOption } from '@/hooks/user/useGetUserInfo';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { getUserInfo } from '@/lib/utils/supabase/queries/server/user';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

export default async function ServiceLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const queryClient = getQueryClient();
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // 비로그인 유저는 login 페이지로 리다이렉트
  if (!user) {
    redirect('/login');
  }

  await queryClient.prefetchQuery({
    ...BaseGetUserInfoOption(),
    queryFn: () => getUserInfo()
  });

  return (
    <div className="flex h-screen w-screen">
      <GlobalModal />

      <SidebarProvider>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <QuerySuspenseBoundary>
            <AppSideBar />
          </QuerySuspenseBoundary>
        </HydrationBoundary>
        <SidebarTrigger className="fixed top-4 left-4 z-50 cursor-pointer" />
        <main className="h-full w-full min-w-0 overflow-y-auto">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
