'use client';

import { useGetUserInfo } from '@/hooks/user/useGetUserInfo';
import { formatDate } from '@/lib/utils/date';

export default function UserInfo() {
  const { data: userInfo } = useGetUserInfo();

  return (
    <div className="grid grid-cols-[auto_1fr] grid-rows-2 p-4">
      <InfoRow
        label="가입 이메일"
        value={userInfo.maskedEmail}
        isFirst={true}
      />
      <InfoRow
        label="가입일"
        value={formatDate(userInfo.createdAt)}
      />
    </div>
  );
}

function InfoRow({
  label,
  value,
  isFirst = false
}: {
  label: string;
  value: string;
  isFirst?: boolean;
}) {
  return (
    <div
      className={`col-span-2 grid grid-cols-subgrid ${isFirst ? '' : 'border-t border-gray-300'}`}
    >
      <span className="col-start-1 border-r border-gray-300 px-4 py-2">
        {label}
      </span>
      <span className="col-start-2 px-4 py-2">{value}</span>
    </div>
  );
}
