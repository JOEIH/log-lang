'use client';

import React from 'react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';
import { Grid2x2, Rows3 } from 'lucide-react';

export type ViewMode = 'list' | 'grid';

const VIEW_OPTIONS = [
  { value: 'list', label: '행 보기', Icon: Rows3 },
  { value: 'grid', label: '그리드 보기', Icon: Grid2x2 }
] as const;

export default function ViewToggle({
  view,
  onViewToggle
}: {
  view: ViewMode;
  onViewToggle: (view: ViewMode) => void;
}) {
  return (
    <div
      className="bg-surface border-surface flex w-fit gap-1 rounded-md border p-1"
      role="group"
      aria-label="보기 방식"
    >
      {VIEW_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = view === value;
        return (
          <Button
            key={value}
            variant="ghost"
            onClick={() => onViewToggle(value)}
            aria-pressed={isActive}
            className={cn(
              'flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-[13px] transition-colors',
              isActive
                ? 'bg-card text-deep hover:bg-card font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-mute hover:text-ink font-normal hover:bg-transparent'
            )}
          >
            <Icon
              size={16}
              strokeWidth={1.8}
              aria-hidden
            />
            {label}
          </Button>
        );
      })}
    </div>
  );
}
