import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { useModalStore } from '@/lib/store/useModalStore';
import { toast } from '../ui/toast';
import { ErrorClass } from '@/lib/error';
import { Spinner } from '../ui/spinner';

export interface ConfirmModalProps {
  icon: React.ReactNode;
  title?: string;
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
  icon,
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
        'relative flex h-[36vh] max-h-80 min-h-72 w-[30vw] max-w-160 min-w-80 flex-col items-center justify-center gap-2 rounded-sm bg-white p-5',
        classname
      )}
    >
      {icon}
      {title && <header>{title}</header>}
      <div className="w-full whitespace-pre-wrap">{description}</div>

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
