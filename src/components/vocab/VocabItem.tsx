'use client';

import { Vocab } from '@/types/vocab';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { useUpdateIsKnow } from '@/hooks/vocab/useUpdateIsKnow';
import { Trash2 } from 'lucide-react';
import { useDeleteVocab } from '@/hooks/vocab/useDeleteVocab';
import { getHighlightCount } from '@/lib/utils/supabase/queries/client/position';
import { useModalStore } from '@/lib/store/useModalStore';

export default function VocabItem({ props }: { props: Vocab }) {
  const router = useRouter();
  const { open } = useModalStore();
  const { mutate: updateIsKnow } = useUpdateIsKnow();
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
          icon: <Trash2 />,
          description:
            '이 단어는 여러 위치에 저장되어 있습니다.\n단어를 삭제하면 모든 파일에서 해당 단어가 삭제됩니다.\n정말 삭제하시겠어요?',
          confirmButtonText: '삭제',
          confirmButtonPendingText: '삭제중...',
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

  return (
    <div
      key={props.id}
      className="flex items-center gap-4 py-1"
    >
      <input
        type="checkbox"
        checked={props.isKnow}
        onChange={(e) =>
          updateIsKnow({ vocabId: props.id, isKnow: e.target.checked })
        }
      />

      <div
        className={`relative flex flex-1 items-center ${props.isKnow ? 'text-gray-300' : ''}`}
      >
        <div className="flex-3">{props.sourceText}</div>
        <div className="flex-3">{props.translatedText}</div>

        <div className="flex flex-1 items-center justify-end gap-2">
          {props.fileId && (
            <Button
              variant="outline"
              onClick={() => router.push(`/documents/${props.fileId}`)}
              disabled={props.isKnow}
            >
              파일
            </Button>
          )}
          {props.noteId && (
            <Button
              variant="outline"
              onClick={() => router.push(`/notes/${props.noteId}`)}
              disabled={props.isKnow}
            >
              노트
            </Button>
          )}
          <Button
            variant="ghost"
            className="cursor-pointer"
            onClick={() => handleDeleteClick(props.id)}
            aria-label="단어 삭제"
          >
            <Trash2 size={16} />
          </Button>
        </div>
        {props.isKnow && (
          <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-gray-300" />
        )}
      </div>
    </div>
  );
}
