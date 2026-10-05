import { useModalStore } from '@/lib/store/useModalStore';
import { cn } from '@/lib/utils';
import { CircleAlert, X } from 'lucide-react';
import { Button } from '../ui/button';

interface ErrorModalProps {
  title: string;
  description: string;
  classname?: string;
}

export default function ErrorModal({
  title,
  description,
  classname
}: ErrorModalProps) {
  const { close } = useModalStore();

  return (
    <div
      className={cn(
        'bg-card border-line relative flex min-h-72 w-[30vw] max-w-100 min-w-80 flex-col rounded-xl',
        'max-h-[calc(100dvh-48px)] min-h-60',
        classname
      )}
    >
      <button
        onClick={close}
        aria-label="모달 닫기"
        className="text-muted hover:text-deep mt-5 mr-5 mb-2 cursor-pointer self-end"
      >
        <X
          size={18}
          strokeWidth={1.7}
        />
      </button>

      {/* 본문 - 스크롤 영역 */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-6.5 pt-1 pb-5.5">
        <div className="flex items-center justify-center">
          <div className="bg-warn/10 text-warn flex items-center justify-center rounded-full p-4">
            <CircleAlert />
          </div>
        </div>
        {title && (
          <header className="text-center font-serif text-xl font-semibold">
            {title}
          </header>
        )}
        <div className="text-ink mb-1 w-full text-center text-[15px] whitespace-pre-wrap">
          {description}
        </div>
      </div>

      {/* 버튼 */}
      <footer className="border-line bg-card flex w-full items-center justify-center gap-2.25 rounded-b-xl border-t px-5 py-3.5">
        <Button
          variant="destructive"
          onClick={close}
          className="h-11 flex-1 cursor-pointer"
        >
          확인
        </Button>
      </footer>
    </div>
  );
}
