'use client';

import { useGetUserInfo } from '@/hooks/user/useGetUserInfo';
import { formatDate } from '@/lib/utils/date';
import { UserAvatar } from './UserAvatar';

export default function UserInfo() {
  const { data: userInfo } = useGetUserInfo();

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <UserAvatar
        email={userInfo.maskedEmail}
        size="lg"
      />

      <div className="flex flex-col items-center justify-center gap-1">
        <p className="text-deep text-lg font-semibold tabular-nums">
          {userInfo.maskedEmail}
        </p>
        <p className="text-muted text-sm">
          {formatDate(userInfo.createdAt)} 가입
        </p>
      </div>
    </div>
  );
}
