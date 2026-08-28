'use client';

import { Vocab } from '@/types/vocab';
import { Button } from '../../ui/button';
import { useRouter } from 'next/navigation';
import { useUpdateIsKnow } from '@/hooks/vocab/useUpdateIsKnow';
import { Trash2 } from 'lucide-react';
import { useConfirmDeleteVocab } from '@/hooks/vocab/useConfirmDeleteVocab';

export default function VocabItem({ props }: { props: Vocab }) {
  const router = useRouter();
  const { mutate: updateIsKnow } = useUpdateIsKnow();
  const { handleDeleteClick } = useConfirmDeleteVocab(<Trash2 />);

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
          <Button
            variant="outline"
            onClick={() => router.push(`/documents/${props.fileId}`)}
            disabled={!props.fileId}
          >
            파일
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push(`/notes/${props.noteId}`)}
            disabled={!props.noteId}
          >
            노트
          </Button>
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
