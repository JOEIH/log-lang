import { useTranslate } from '@/hooks/useTranslate';
import { FloatingNode } from '@floating-ui/react';
import React, { useState } from 'react';
import LanguageList from './LanguageList';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import { Button } from '@/components/ui/button';
import { CircleX, Languages, X } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { ApiError } from '@/lib/error';
import { TranslatedResult } from '@/types/translate';
import { PositionWithPage } from '@/types/word';
import { useModalStore } from '@/lib/store/useModalStore';
import { getTranslationErrorMessage } from '@/lib/utils/getErrorMessage';

interface TranslationPopOverProps {
  nodeId: string | undefined;
  fileId: string;
  selectedText: string | null;
  wordPosition: PositionWithPage | null;
  onClose: () => void;
  floatingRef: (node: HTMLElement | null) => void;
  floatingStyles: React.CSSProperties;
  getFloatingProps: (
    userProps?: React.HTMLProps<HTMLElement>
  ) => Record<string, unknown>;
  onResult: (payload: TranslatedResult) => void;
}

export default function TranslationPopOver({
  nodeId,
  selectedText,
  wordPosition,
  onClose,
  floatingRef,
  floatingStyles,
  getFloatingProps,
  onResult
}: TranslationPopOverProps) {
  const { targetLang } = useTranslationStore();
  const { mutateAsync, isPending: isTranslatePending } = useTranslate();
  const { open } = useModalStore();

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
      const data: TranslatedResult = await mutateAsync({
        sourceText: selectedText,
        targetLang
      });
      onResult({
        ...data,
        sourceText: data.sourceText ?? selectedText,
        forLang: targetLang,
        wordPosition: wordPosition
      });
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === 'MONTHLY_LIMIT_EXCEEDED') {
          return open({
            type: 'error',
            props: {
              title: '사용량 초과',
              description: getTranslationErrorMessage(error.code, error.meta)
            }
          });
        }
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
        className="bg-card border-line z-100 flex max-h-none max-w-[min(400px,100%)] min-w-70 flex-col items-center gap-2 rounded-lg border p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.3)]"
        {...getFloatingProps()}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpenLangList(false);
        }}
      >
        {/* 선택된 텍스트 영역 */}
        <div className="flex w-full flex-col gap-1">
          <div className="flex items-center justify-between">
            <p className="text-muted ml-px w-full text-sm font-semibold">
              선택된 부분
            </p>
            <button
              onClick={onClose}
              aria-label="파일 업로드 모달 닫기"
              className="text-muted hover:text-deep cursor-pointer"
            >
              <X
                size={18}
                strokeWidth={1.7}
              />
            </button>
          </div>
          <div className="text-deep bg-surface flex h-10 items-center rounded-lg px-2.5 py-1 dark:border-neutral-700 dark:bg-neutral-900">
            <p className="min-w-0 truncate">{selectedText}</p>
          </div>
        </div>

        <div className="flex w-full items-center gap-1">
          {/* 번역 언어 선택 */}
          <div className="flex flex-1 flex-col gap-1">
            <LanguageList
              isOpen={isOpenLangList}
              setIsOpen={setIsOpenLangList}
              onChangeQuery={setQuery}
              setError={setError}
            />
          </div>

          <Button
            disabled={isTranslatePending || !query}
            onClick={handleSubmit}
            className="bg-secondary flex h-10 w-24 cursor-pointer items-center gap-1 rounded-lg font-semibold"
            aria-label="번역하기"
          >
            {isTranslatePending ? (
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

        {error && (
          <div className="bg-destructive/8 text-destructive flex w-full items-center gap-1 rounded-sm px-3 py-2 text-right text-sm">
            <CircleX size={14} />
            {error?.field === 'lang' && (
              <p className="ml-0.5 text-sm text-red-600">{error.message}</p>
            )}
            {error?.field === 'translate' && (
              <div className="ml-0.5 text-sm text-red-600">{error.message}</div>
            )}
          </div>
        )}
      </div>
    </FloatingNode>
  );
}
