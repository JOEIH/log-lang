'use client';

import { Button } from '@/components/ui/button';
import { useDeleteAccount } from '@/hooks/auth/useDeleteAccount';
import { useModalStore } from '@/lib/store/useModalStore';
import { CircleAlert } from 'lucide-react';

export default function DeleteAccount() {
  const { open } = useModalStore();
  const { mutateAsync: deleteAccount } = useDeleteAccount();

  return (
    <Button
      variant="link"
      onClick={() =>
        open({
          type: 'confirm',
          props: {
            icon: (
              <div className="bg-warn/10 text-warn flex items-center justify-center rounded-xl p-4">
                <CircleAlert size={20} />
              </div>
            ),
            title: '정말 탈퇴하시겠어요?',
            description:
              '지금까지 저장한 모든 파일과 노트, 단어가 삭제됩니다.\n이 작업은 되돌릴 수 없습니다.',
            confirmButtonText: '탈퇴',
            confirmButtonPendingText: '처리중...',
            onConfirmAction: async () => {
              await deleteAccount();
            },
            isCancel: true,
            confirmButtonVariant: 'destructive'
          }
        })
      }
      aria-label="회원탈퇴"
      className="cursor-pointer text-xs text-gray-400"
    >
      회원탈퇴
    </Button>
  );
}
