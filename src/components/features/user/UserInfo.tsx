'use client';

import { useGetUserInfo } from '@/hooks/user/useGetUserInfo';
import { formatDate } from '@/lib/utils/date';
import { UserAvatar } from './UserAvatar';

export default function UserInfo() {
  const { data: userInfo } = useGetUserInfo();

  return (
    <div className="flex items-center gap-4 px-1">
      <div className="flex-none">
        <UserAvatar
          email={userInfo.maskedEmail}
          size="lg"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-deep truncate text-lg font-semibold tabular-nums">
          {userInfo.maskedEmail}
        </p>
        <p className="text-xs text-[#6e6c5f]">
          {formatDate(userInfo.createdAt)} 가입
        </p>
      </div>
    </div>
  );
}
