import LogOutButton from '@/components/features/auth/LogoutButton';
import DeleteAccount from '@/components/features/auth/DeleteAccount';
import UserInfo from '@/components/features/user/UserInfo';
import { UsageBar } from '@/components/features/user/Usage';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { BaseGetUsageOption } from '@/hooks/user/useGetUsage';
import { getMonthlyUsage } from '@/lib/utils/supabase/queries/server/usage';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';

export default async function MyPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    ...BaseGetUsageOption(),
    queryFn: () => getMonthlyUsage()
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="m-auto flex h-full flex-col items-center justify-center gap-12">
        <UserInfo />
        <QuerySuspenseBoundary>
          <UsageBar />
        </QuerySuspenseBoundary>

        <div className="flex flex-col gap-2">
          <LogOutButton />
          <DeleteAccount />
        </div>
      </div>
    </HydrationBoundary>
  );
}
