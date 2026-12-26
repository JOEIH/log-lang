'use client';

import { useGetUsage } from '@/hooks/user/useGetUsage';
import { MONTHLY_USAGE_LIMIT } from '@/lib/constants/translate';
import { cn } from '@/lib/utils';
import { CircleAlert } from 'lucide-react';

export function UsageBar() {
  const { data } = useGetUsage();
  const percentage = Math.min(
    Math.max((data.usedChars / MONTHLY_USAGE_LIMIT) * 100, 0),
    100
  );
  const percent = Math.min(Math.round(percentage), 100);
  const isNearLimit = percent >= 90;

  return (
    <div className="border-line flex w-full rounded-lg border bg-white">
      {/* 왼쪽: 원 그래프 */}
      <div className="relative flex w-34 flex-none items-center justify-center border-r-[1.5px] border-dashed border-[#c9c6b6] py-5">
        <div className="relative size-23">
          <svg
            viewBox="0 0 100 100"
            className="size-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              strokeWidth="10"
              className="stroke-[#eceadd]"
            />
            {percent > 0 && (
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${percent} 100`}
                className={cn(
                  'transition-all duration-500 ease-out',
                  isNearLimit ? 'stroke-[#ae453d]' : 'stroke-[#648957]'
                )}
              />
            )}
          </svg>
          <p className="text-primary absolute inset-0 flex items-center justify-center text-[22px] font-semibold">
            {percent}
            <span className="text-[13px]">%</span>
          </p>
        </div>

        {/* 위아래 홈 */}
        <div
          aria-hidden="true"
          className="border-line bg-background absolute -top-px -right-3 h-3 w-6 rounded-b-full border border-t-0 border-solid"
        />
        <div
          aria-hidden="true"
          className="border-line bg-background absolute -right-3 -bottom-px h-3 w-6 rounded-t-full border border-b-0 border-solid"
        />
      </div>

      {/* 오른쪽: 사용량 */}
      <div className="flex min-w-0 flex-col justify-center gap-1.5 py-5 pr-5 pl-7">
        <p className="text-ink text-xs font-medium">이번 달 번역 사용량</p>
        <p
          className={cn(
            'text-2xl leading-tight font-semibold',
            isNearLimit ? 'text-[#ae453d]' : 'text-primary'
          )}
        >
          {data.usedChars.toLocaleString()}
        </p>
        <p className="text-[13px] text-[#6e6c5f]">
          / {MONTHLY_USAGE_LIMIT.toLocaleString()}자
        </p>
        {isNearLimit && (
          <div className="flex items-start gap-1">
            <div className="flex flex-col pt-0.5">
              <CircleAlert
                size={12}
                color="#ae453d"
              />
            </div>
            <p className="text-xs text-[#ae453d]">
              이번 달 한도가 얼마 남지 않았어요
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
