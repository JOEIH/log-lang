import { Button } from '@/components/ui/button';
import { useConfirmDeleteVocab } from '@/hooks/vocab/useConfirmDeleteVocab';
import { useUpdateIsKnow } from '@/hooks/vocab/useUpdateIsKnow';
import { NoteVocab } from '@/types/note';
import { Trash2 } from 'lucide-react';

export default function NoteVocabItem({ vocab }: { vocab: NoteVocab }) {
  const { mutate: updateIsKnow } = useUpdateIsKnow();
  const { handleDeleteClick } = useConfirmDeleteVocab(<Trash2 />);

  return (
    <div
      key={vocab.id}
      className="flex items-center gap-4 py-1"
    >
      <input
        type="checkbox"
        checked={vocab.isKnow}
        onChange={(e) =>
          updateIsKnow({ vocabId: vocab.id, isKnow: e.target.checked })
        }
      />

      <div
        className={`relative flex flex-1 items-center ${vocab.isKnow ? 'text-gray-300' : ''}`}
      >
        <div className="flex-3">{vocab.sourceText}</div>
        <div className="flex-3">{vocab.translatedText}</div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button
            variant="ghost"
            className="cursor-pointer"
            onClick={() => handleDeleteClick(vocab.id)}
            aria-label="단어 삭제"
          >
            <Trash2 size={16} />
          </Button>
        </div>
        {vocab.isKnow && (
          <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-gray-300" />
        )}
      </div>
    </div>
  );
}
