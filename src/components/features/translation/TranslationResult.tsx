import Tag from '@/components/common/Tag';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useSaveWord } from '@/hooks/useSaveWord';
import { cn } from '@/lib/utils';
import { TranslatedResult } from '@/types/translate';
import { Bookmark, Check, Languages, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface TranslationResultProps {
  fileId: string;
  result: TranslatedResult | null;
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function TranslationResult({
  result,
  fileId,
  onClose
}: TranslationResultProps) {
  const [selectedNote, setSelectedNote] = useState<boolean>(true);
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const {
    mutate: saveWord,
    isPending: isSaveWordPending,
    isError
  } = useSaveWord();

  const handleSave = () => {
    if (!result) return;

    saveWord(
      {
        fileId: fileId,
        sourceText: result.sourceText ?? '',
        sourceLang: result.detectedSourceLang,
        translatedText: result.translatedText,
        targetLang: result.forLang,
        position: result.wordPosition ?? { page: 0, rects: [] },
        saveToNote: selectedNote
      },
      {
        onSuccess: () => {
          setSaved(true);
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setSaved(false), 2000);
        }
      }
    );
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div
      className={cn(
        'bg-card z-200 flex flex-col overflow-hidden',
        //모바일: 하단 바텀시트 고정
        'fixed inset-x-0 bottom-0 max-h-[75vh] rounded-t-2xl border-t shadow-[0_-8px_30px_rgba(0,0,0,0.25)]',
        // md 이상: 일반 flex item으로 복귀, 우측 패널
        'md:border-l-line md:static md:h-full md:max-h-none md:w-[28%] md:max-w-120 md:min-w-90 md:flex-none md:rounded-none md:border-t-0 md:border-l md:shadow-none'
      )}
    >
      <div className="border-line flex flex-none items-center justify-between border-b py-2 pr-3.5 pl-4">
        <p className="text-muted text-sm font-medium">번역</p>
        <button
          onClick={() => onClose(false)}
          aria-label="파일 업로드 모달 닫기"
          className="text-muted hover:text-deep -mr-2 cursor-pointer p-2"
        >
          <X
            size={18}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* 번역 */}
      {result ? (
        <>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4">
            {/* 원문 */}
            <div className="mb-8 flex items-start justify-between pt-4 text-sm text-neutral-400">
              <div className="text-muted mr-2.75">{result.sourceText}</div>
              <Tag item={`${result.detectedSourceLang} → ${result.forLang}`} />
            </div>

            {/* 번역 결과 */}
            <div className="flex flex-col gap-3">
              <span className="bg-surface border-line text-ink w-fit rounded-full border px-2.25 py-1 text-sm">
                번역 결과
              </span>
              <div className="text-lg leading-snug font-medium text-neutral-900 dark:text-neutral-100">
                {result.translatedText}
              </div>
            </div>
            <div className="mt-5 flex justify-end pb-5.5">
              {result.sourceText && result.wordPosition && (
                <label
                  className={`mt-1 flex w-full gap-2 rounded-lg border px-3.5 py-3 ${selectedNote ? 'border-accent bg-accent/10' : 'border-line'} cursor-pointer`}
                >
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    id="check-note"
                    checked={selectedNote}
                    onChange={(e) => setSelectedNote(e.target.checked)}
                  />

                  <div className="peer-checked:bg-accent peer-checked:text-background border-line peer-checked:border-accent mt-0.5 flex h-4.5 w-4.5 flex-none appearance-none items-center justify-center rounded-sm border transition-colors peer-checked:[&>svg]:block">
                    <Check
                      size={12}
                      className="text-background pointer-events-none hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p>노트에 저장</p>

                    {!selectedNote ? (
                      <p className="text-muted text-sm">
                        선택하지 않으면 단어장에만 저장됩니다.
                      </p>
                    ) : (
                      <p className="text-muted text-sm">
                        단어장과 연결된 노트에 저장됩니다.
                      </p>
                    )}
                  </div>
                </label>
              )}
            </div>
          </div>

          {/* 하단 고정 바 */}
          <footer className="border-line bg-background flex w-full flex-none items-center gap-2 border-t px-5 py-3.5">
            <Button
              variant="outline"
              onClick={() => onClose(false)}
              className="text-deep h-11 flex-1 cursor-pointer rounded-lg"
              aria-label="번역 모달 닫기(취소)"
            >
              접기
            </Button>
            <Button
              onClick={() => handleSave()}
              className="bg-secondary flex h-11 w-full flex-6 cursor-pointer items-center gap-1 rounded-lg font-semibold"
              disabled={isSaveWordPending}
            >
              {isSaveWordPending ? (
                <>
                  <Spinner />
                  저장중...
                </>
              ) : !isError && saved ? (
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
                  {selectedNote ? '단어장 + 노트에 저장' : '단어장에 저장'}
                </>
              )}
            </Button>
          </footer>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-16 py-20">
          <div className="bg-surface text-muted mb-2 flex items-center justify-center rounded-lg p-3">
            <Languages size={20} />
          </div>
          <p className="text-deep font-semibold">최근 번역 항목이 없어요</p>
          <div className="text-muted text-center text-sm">
            본문에서 텍스트를 드래그해서 번역하면
            <br />
            번역 결과가 이곳에 표시됩니다.
          </div>
        </div>
      )}
    </div>
  );
}
