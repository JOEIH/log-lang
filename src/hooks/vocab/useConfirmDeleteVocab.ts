import { getHighlightCount } from '@/lib/utils/supabase/queries/client/position';
import { useDeleteVocab } from './useDeleteVocab';
import { useModalStore } from '@/lib/store/useModalStore';
import { ReactNode } from 'react';

export const useConfirmDeleteVocab = (icon: ReactNode) => {
  const { open } = useModalStore();
  const { mutateAsync: deleteVocab } = useDeleteVocab();

  const isMultipleHighlight = async (vocabId: string): Promise<boolean> => {
    const count = await getHighlightCount(vocabId);
    return count >= 2;
  };

  const handleDeleteClick = async (vocabId: string) => {
    const needConfirm = await isMultipleHighlight(vocabId);
    if (needConfirm) {
      open({
        type: 'confirm',
        props: {
          icon,
          title: '단어 삭제',
          description:
            '이 단어는 여러 위치에 저장되어 있습니다.\n단어를 삭제하면 모든 파일에서 해당 단어가 삭제됩니다.\n정말 삭제하시겠어요?',
          confirmButtonText: '삭제',
          confirmButtonPendingText: '삭제중...',
          confirmButtonVariant: 'destructive',
          onConfirmAction: async () => {
            await deleteVocab(vocabId);
          },
          isCancel: true
        }
      });
    } else {
      await deleteVocab(vocabId);
    }
  };

  return { handleDeleteClick };
};
