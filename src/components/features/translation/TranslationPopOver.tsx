import { useTranslate } from '@/hooks/useTranslate';
import {
  flip,
  FloatingOverlay,
  offset,
  shift,
  useDismiss,
  useFloating,
  useInteractions
} from '@floating-ui/react';
import { useEffect, useState } from 'react';
import LanguageList from './LanguageList';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import SaveWordForm from '../save-word/SaveWordForm';
import { WordPosition } from '@/types/word';

interface TranslationPopOverProps {
  fileId: string;
  selectedRect: DOMRect;
  selectedText: string;
  wordPosition: WordPosition;
  onClose: () => void;
}

export default function TranslationPopOver({
  fileId,
  selectedRect,
  selectedText,
  wordPosition,
  onClose
}: TranslationPopOverProps) {
  const { targetLang } = useTranslationStore();
  const { refs, floatingStyles, context } = useFloating({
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
  const dismiss = useDismiss(context);
  const { getFloatingProps } = useInteractions([dismiss]);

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
    <FloatingOverlay
      lockScroll
      style={{ background: 'transparent', zIndex: 100 }}
    >
      <div
        ref={(node) => refs.setFloating(node)}
        style={floatingStyles}
        data-popover
        className="z-100 max-w-300 rounded-lg bg-gray-300 p-3"
        {...getFloatingProps()}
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
                <SaveWordForm
                  params={{
                    fileId: fileId,
                    sourceText: selectedText,
                    translatedText: displayResult.translatedText,
                    targetLang: displayResult.forLang,
                    position: wordPosition
                  }}
                />
              </div>
            </>
          )}
        </div>
        <button onClick={onClose}>닫기</button>
      </div>
    </FloatingOverlay>
  );
}
