import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import AppSideBar from '@/components/layouts/AppSideBar';
import Header from '@/components/layouts/Header';
import GlobalModal from '@/components/modal/GlobalModal';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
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
    <SidebarProvider className="h-full min-h-0">
      <GlobalModal />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <QuerySuspenseBoundary>
          <AppSideBar />
        </QuerySuspenseBoundary>
      </HydrationBoundary>
      <SidebarInset>
        <main className="flex h-full min-h-0 w-full min-w-0 flex-1 flex-col">
          <Header />
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-none">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
