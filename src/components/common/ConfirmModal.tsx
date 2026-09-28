import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { toast } from '../ui/toast';
import { ErrorClass } from '@/lib/error';
import { Spinner } from '../ui/spinner';
import { X } from 'lucide-react';

export interface ConfirmModalProps {
  icon: React.ReactNode;
  title?: string;
  description: string;
  content?: React.ReactNode;
  confirmButtonText: string;
  confirmButtonPendingText?: string;
  onConfirmAction: () => void | Promise<void>;
  onCancelAction?: () => void;
  confirmButtonVariant?: 'default' | 'destructive';
  isCancel: boolean;
  classname?: string;
}

export default function ConfirmModal({
  icon,
  title,
  description,
  content,
  confirmButtonText,
  confirmButtonPendingText,
  isCancel,
  classname,
  onConfirmAction,
  onCancelAction,
  confirmButtonVariant
}: ConfirmModalProps) {
  const { close, setPending, isPending } = useModalStore();

  const handleConfirm = async () => {
    try {
      setPending(true);
      await onConfirmAction();
      close();
    } catch (error) {
      const message =
        error instanceof ErrorClass
          ? error.message
          : '처리 중 오류가 발생했습니다.';
      toast.add({
        type: 'error',
        description: message
      });
    } finally {
      setPending(false);
    }
  };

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
        <div className="flex items-center justify-center">{icon}</div>
        {title && (
          <header className="text-center font-serif text-xl font-semibold">
            {title}
          </header>
        )}
        <div className="text-ink mb-1 w-full text-center text-[15px] whitespace-pre-wrap">
          {description}
        </div>
        {content && <section>{content}</section>}
      </div>

      {/* 버튼 */}
      <footer className="border-line bg-card flex w-full items-center justify-center gap-2.25 rounded-b-xl border-t px-5 py-3.5">
        {isCancel && (
          <Button
            variant="outline"
            onClick={() => {
              onCancelAction?.();
              close();
            }}
            disabled={isPending}
            className="h-11 flex-1 cursor-pointer"
          >
            취소
          </Button>
        )}
        <Button
          variant={confirmButtonVariant ?? 'default'}
          onClick={handleConfirm}
          disabled={isPending}
          className="h-11 flex-1 cursor-pointer font-semibold"
        >
          {isPending ? (
            <div className="flex items-center gap-2">
              <Spinner /> <span>{confirmButtonPendingText ?? '처리중...'}</span>
            </div>
          ) : (
            (confirmButtonText ?? '확인')
          )}
        </Button>
      </footer>
    </div>
  );
}
