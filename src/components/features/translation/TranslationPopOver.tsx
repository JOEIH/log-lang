import { useTranslate } from '@/hooks/useTranslate';
import { FloatingNode, Rect } from '@floating-ui/react';
import React, { useState } from 'react';
import LanguageList from './LanguageList';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import SaveWordForm from '../save-word/SaveWordForm';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { ErrorClass } from '@/lib/error';

interface TranslationPopOverProps {
  nodeId: string | undefined;
  fileId: string;
  selectedText: string | null;
  wordPosition: { page: number; rects: Rect[] } | null;
  onClose: () => void;
  floatingRef: (node: HTMLElement | null) => void;
  floatingStyles: React.CSSProperties;
  getFloatingProps: (
    userProps?: React.HTMLProps<HTMLElement>
  ) => Record<string, unknown>;
}

export default function TranslationPopOver({
  nodeId,
  fileId,
  selectedText,
  wordPosition,
  onClose,
  floatingRef,
  floatingStyles,
  getFloatingProps
}: TranslationPopOverProps) {
  const { targetLang } = useTranslationStore();
  const [result, setResult] = useState<{
    translatedText: string;
    detectedSourceLang: string;
    forLang: string; // 어떤 targetLang에 관한 결과인지 저장
  } | null>(null);
  const { mutateAsync, isPending } = useTranslate();
  const displayResult = result?.forLang === targetLang ? result : null;

  const [isOpenLangList, setIsOpenLangList] = useState<boolean>(false);
  const { targetLangName } = useTranslationStore();
  const [query, setQuery] = useState<string>(targetLangName);
  const [error, setError] = useState<{ field: string; message: string } | null>(
    null
  );

  const handleSubmit = async () => {
    if (query === '')
      return setError({ field: 'lang', message: '검색 언어를 설정해주세요.' });
    if (!selectedText)
      return setError({ field: 'lang', message: '번역할 대상이 없습니다.' });

    try {
      setError(null);
      const data = await mutateAsync({ sourceText: selectedText, targetLang });
      setResult({ ...data, forLang: targetLang });
    } catch (error) {
      if (error instanceof ErrorClass) {
        setError({ field: 'translate', message: error.message });
      } else {
        setError({
          field: 'translate',
          message: '알 수 없는 오류가 발생했습니다.'
        });
      }
    }
  };

  return (
    <FloatingNode id={nodeId}>
      <div
        ref={floatingRef}
        style={floatingStyles}
        data-popover
        className="bg-primary-foreground z-100 max-w-300 overflow-y-scroll rounded-lg"
        {...getFloatingProps()}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpenLangList(false);
        }}
      >
        <div className="flex max-h-none w-88 flex-col gap-3 rounded-xl border border-neutral-200 p-2 dark:border-neutral-700 dark:bg-neutral-800">
          <div className="flex h-full flex-1 flex-col gap-4 rounded-md border border-gray-300 bg-white p-2">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-2 text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900">
              {selectedText}
            </div>

            {/* 번역 언어 선택 */}
            <div className="flex flex-col gap-1">
              <LanguageList
                isOpen={isOpenLangList}
                setIsOpen={setIsOpenLangList}
                query={query}
                setQuery={setQuery}
                setError={setError}
              />
              {error?.field === 'lang' && (
                <p className="ml-0.5 text-sm text-red-600">{error.message}</p>
              )}
            </div>

            <div className="-mt-2 flex h-10 w-full flex-none items-center gap-1">
              <Button
                variant="ghost"
                onClick={onClose}
                className="h-full flex-1 cursor-pointer rounded-sm"
                aria-label="번역 모달 닫기"
              >
                닫기
              </Button>
              <Button
                disabled={isPending || !query || result?.forLang === targetLang}
                onClick={handleSubmit}
                className="flex h-full flex-4 cursor-pointer items-center gap-1 rounded-sm"
                aria-label="번역하기"
              >
                {isPending ? (
                  <>
                    <Spinner />
                    번역중
                  </>
                ) : (
                  <>
                    <Languages />
                    번역하기
                  </>
                )}
              </Button>
            </div>
            {error?.field === 'translate' && (
              <div className="ml-0.5 text-sm text-red-600">{error.message}</div>
            )}
          </div>

          {displayResult && (
            <>
              <div className="flex min-h-16 flex-none flex-col gap-1 rounded-md border border-gray-300 bg-white p-2">
                <div className="flex items-center gap-1 text-[12px] text-neutral-400">
                  <span>번역 결과</span>
                  <span>
                    &#91;감지된 언어: {displayResult.detectedSourceLang}&#93;
                  </span>
                </div>
                <span className="text-lg leading-snug font-medium text-neutral-900 dark:text-neutral-100">
                  {displayResult.translatedText}
                </span>
                <div className="flex justify-end">
                  {selectedText && wordPosition && (
                    <SaveWordForm
                      params={{
                        fileId: fileId,
                        sourceText: selectedText,
                        sourceLang: displayResult.detectedSourceLang,
                        translatedText: displayResult.translatedText,
                        targetLang: displayResult.forLang,
                        position: wordPosition
                      }}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </FloatingNode>
  );
}
