import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useSaveWord } from '@/hooks/useSaveWord';
import { SaveWordParams } from '@/types/word';
import { Bookmark, Check } from 'lucide-react';
import { useState } from 'react';

export default function SaveWordForm({
  params
}: {
  params: Omit<SaveWordParams, 'saveToNote'>;
}) {
  const { mutate: saveWord, isPending, isSuccess, isError } = useSaveWord();
  const [selected, setSelected] = useState<boolean>(true);

  return (
    <div className="mt-1 flex w-full flex-col gap-2 border-t">
      <div className="flex flex-col items-center gap-4">
        <label
          className="flex items-center gap-1"
          id="check-note"
        >
          <input
            type="checkbox"
            id="check-note"
            checked={selected}
            onChange={(e) => setSelected(e.target.checked)}
          />
          노트에 저장
        </label>
        <p className="text-sm text-gray-400">
          &#8251; 노트에 저장을 선택하지 않을 경우, 단어장에만 저장됩니다.
        </p>
      </div>

      <Button
        onClick={() =>
          saveWord({
            ...params,
            saveToNote: selected
          })
        }
        className="flex h-9 cursor-pointer items-center gap-1 rounded-sm"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Spinner />
            저장중...
          </>
        ) : !isError && isSuccess ? (
          <>
            <Check
              className="text-green-500"
              size={14}
            />
            저장 완료
          </>
        ) : (
          <>
            <Bookmark size={14} />
            저장하기
          </>
        )}
      </Button>
    </div>
  );
}
