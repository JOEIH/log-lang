import LogOutButton from '@/components/features/auth/LogoutButton';
import DeleteAccount from '@/components/features/auth/DeleteAccount';
import UserInfo from '@/components/features/user/UserInfo';
import { UsageBar } from '@/components/features/user/Usage';
import { getQueryClient } from '@/lib/utils/getQueryClient';
import { BaseGetUsageOption } from '@/hooks/user/useGetUsage';
import { getMonthlyUsage } from '@/lib/utils/supabase/queries/server/usage';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import QuerySuspenseBoundary from '@/components/common/QuerySuspenseBoundary';
import Link from 'next/link';

export default async function MyPage() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery({
    ...BaseGetUsageOption(),
    queryFn: () => getMonthlyUsage()
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="mx-auto flex w-full max-w-100 flex-col gap-4 px-4 py-12 md:py-16">
        <UserInfo />

        <div className="mt-8 w-full">
          <QuerySuspenseBoundary>
            <UsageBar />
          </QuerySuspenseBoundary>
        </div>

        <div className="divide-line border-line mt-4 divide-y">
          <Link
            href="/terms"
            className="flex min-h-12 items-center"
          >
            이용약관
          </Link>
          <Link
            href="/privacy"
            className="flex min-h-12 items-center"
          >
            개인정보처리방침
          </Link>
        </div>

        <div className="mt-4 flex w-full flex-col items-center gap-2.5">
          <LogOutButton />
          <DeleteAccount />
        </div>
      </div>
    </HydrationBoundary>
  );
}
