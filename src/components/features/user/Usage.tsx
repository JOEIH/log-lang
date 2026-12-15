'use client';

import { useGetUsage } from '@/hooks/user/useGetUsage';
import { MONTHLY_USAGE_LIMIT } from '@/lib/constants/translate';

export function UsageBar() {
  const { data } = useGetUsage();
  const percentage = Math.min(
    Math.max((data.usedChars / MONTHLY_USAGE_LIMIT) * 100, 0),
    100
  );

  return (
    <div className="bg-secondary flex min-h-20 w-[40%] min-w-70 flex-col gap-2 rounded-md p-3">
      <p className="text-sm text-white">이번 달 번역 사용량</p>
      <div className="text-sm font-semibold text-white">
        <span className="text-2xl">{Math.round(percentage)}</span>%
      </div>
      <div className="bg-primary-foreground h-2 w-full overflow-hidden rounded-full">
        <div
          className="bg-accent h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-right text-xs text-gray-300">
        {data.usedChars} / {MONTHLY_USAGE_LIMIT}
      </p>
    </div>
  );
}
