import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { toast } from '../ui/toast';
import { ErrorClass } from '@/lib/error';
import { Spinner } from '../ui/spinner';

export interface ConfirmModalProps {
  title: string;
  description: string;
  confirmButtonText: string;
  confirmButtonPendingText?: string;
  onConfirmAction: () => void | Promise<void>;
  onCancelAction?: () => void;
  confirmButtonVariant?: 'default' | 'destructive';
  isCancel: boolean;
  classname?: string;
}

export default function ConfirmModal({
  title,
  description,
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
        'relative flex h-[48vh] max-h-110 w-[40vw] max-w-160 flex-col gap-2 rounded-sm bg-white p-5',
        classname
      )}
    >
      <button
        aria-label="닫기"
        onClick={close}
        className="text-secondary hover:bg-surface-strong hover:text-primary absolute top-5 right-5 cursor-pointer rounded-full"
        disabled={isPending}
      >
        <X size={28} />
      </button>

      <header>{title}</header>
      <div>{description}</div>

      {/* 버튼 */}
      <div>
        {isCancel && (
          <Button
            variant="outline"
            onClick={() => {
              onCancelAction?.();
              close();
            }}
            disabled={isPending}
          >
            취소
          </Button>
        )}
        <Button
          variant={confirmButtonVariant ?? 'default'}
          onClick={handleConfirm}
          disabled={isPending}
        >
          {isPending ? (
            <div className="flex items-center gap-2">
              <Spinner /> <span>{confirmButtonPendingText ?? '처리중...'}</span>
            </div>
          ) : (
            (confirmButtonText ?? '확인')
          )}
        </Button>
      </div>
    </div>
  );
}
