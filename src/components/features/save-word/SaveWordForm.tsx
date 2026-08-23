import { useSaveWord } from '@/hooks/useSaveWord';
import { SaveWordParams } from '@/types/word';
import { useState } from 'react';

export default function SaveWordForm({
  params
}: {
  params: Omit<SaveWordParams, 'saveToNote'>;
}) {
  const { mutate: saveWord } = useSaveWord();
  const [selected, setSelected] = useState<boolean>(true);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-4">
        <div>
          <label>
            <input
              type="checkbox"
              checked={selected}
              onChange={(e) => setSelected(e.target.checked)}
            />
            노트에 저장
          </label>
        </div>
        <button
          className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 bg-transparent px-3.5 text-sm text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-700"
          onClick={() =>
            saveWord({
              ...params,
              saveToNote: selected
            })
          }
        >
          <i
            className="ti ti-bookmark text-[15px]"
            aria-hidden="true"
          />
          저장하기
        </button>
      </div>
      <p>&#8251; 노트에 저장을 선택하지 않을 경우, 단어장에만 저장됩니다.</p>
    </div>
  );
}
