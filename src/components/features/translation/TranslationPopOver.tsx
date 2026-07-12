import { useTranslate } from '@/hooks/useTranslate';
import { flip, offset, shift, useFloating } from '@floating-ui/react';
import { useEffect, useState } from 'react';
import LanguageList from './LanguageList';
import { useTranslationStore } from '@/lib/store/useTranslationStore';

interface TranslationPopOverProps {
  selectedRect: DOMRect;
  selectedText: string;
  onClose: () => void;
}

export default function TranslationPopOver({
  selectedRect,
  selectedText,
  onClose
}: TranslationPopOverProps) {
  const { targetLang } = useTranslationStore();
  const { refs, floatingStyles } = useFloating({
    placement: 'bottom',
    middleware: [offset(8), flip(), shift({ padding: 8 })]
  });
  const [result, setResult] = useState<{
    translatedText: string;
    detectedSourceLang: string;
    forLang: string; // 어떤 targetLang에 관한 결과인지 저장
  } | null>(null);
  const { mutateAsync, isPending, isError } = useTranslate();
  const displayResult = result?.forLang === targetLang ? result : null;

  useEffect(() => {
    refs.setPositionReference({
      getBoundingClientRect: () => selectedRect
    });
  }, [selectedRect, refs]);

  const handleSubmit = async () => {
    const data = await mutateAsync({ sourceText: selectedText, targetLang });
    setResult({ ...data, forLang: targetLang });
  };

  return (
    <div
      ref={(node) => refs.setFloating(node)}
      style={floatingStyles}
      data-popover
      className="z-100 max-w-300 rounded-lg bg-gray-300 p-3"
    >
      <div className="flex w-70 flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1.5 text-sm text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900">
          {selectedText}
        </div>

        {/* 번역 언어 선택 */}
        <LanguageList />

        {!isPending && !isError && !displayResult && (
          <button onClick={handleSubmit}>번역하기</button>
        )}

        {isPending && <div>로딩중...</div>}
        {isError && (
          <div className="flex flex-col gap-2 text-red-500">
            오류가 발생했습니다. 다시 시도해주세요.{' '}
            <button onClick={handleSubmit}>다시 시도</button>
          </div>
        )}

        {displayResult && (
          <>
            <hr className="border-neutral-200 dark:border-neutral-700" />
            <div className="flex min-h-16 flex-col gap-1">
              <span className="text-[11px] text-neutral-400">번역 결과</span>
              <span className="text-lg leading-snug font-medium text-neutral-900 dark:text-neutral-100">
                {displayResult.translatedText}
              </span>
              <span className="text-[11px] text-neutral-400">
                감지된 언어: {displayResult.detectedSourceLang}
              </span>
            </div>

            <div className="flex justify-end">
              <button className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 bg-transparent px-3.5 text-sm text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-100 dark:hover:bg-neutral-700">
                <i
                  className="ti ti-bookmark text-[15px]"
                  aria-hidden="true"
                />
                단어장에 저장
              </button>
            </div>
          </>
        )}
      </div>
      <button onClick={onClose}>닫기</button>
    </div>
  );
}
