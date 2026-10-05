import { Spinner } from '@/components/ui/spinner';
import { useGetLanguage } from '@/hooks/useGetLanguages';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import {
  autoUpdate,
  flip,
  FloatingNode,
  FloatingPortal,
  offset,
  shift,
  size,
  useFloating,
  useFloatingNodeId,
  useFloatingParentNodeId
} from '@floating-ui/react';
import { Check, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';

interface LanguageListProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onChangeQuery: React.Dispatch<React.SetStateAction<string>>;
  setError: React.Dispatch<
    React.SetStateAction<{ field: string; message: string } | null>
  >;
}

export default function LanguageList({
  isOpen,
  setIsOpen,
  onChangeQuery,
  setError
}: LanguageListProps) {
  const parentId = useFloatingParentNodeId();
  const nodeId = useFloatingNodeId(parentId!);
  const { refs, floatingStyles } = useFloating({
    nodeId,
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: 'bottom',
    middleware: [
      offset(4),
      flip(),
      shift({ padding: 8 }),
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width + 150}px`
          });
        }
      })
    ],
    whileElementsMounted: autoUpdate
  });
  const { setTargetLang, targetLang, targetLangName } = useTranslationStore();
  const { data, isPending } = useGetLanguage();
  const [text, setText] = useState(targetLangName);

  const filteredTargetLangs = useMemo(() => {
    const targetLanguages = data?.targetLanguages ?? [];
    if (text.length === 0) return targetLanguages;
    return targetLanguages.filter((lang) =>
      lang.name.toLowerCase().includes(text.toLowerCase())
    );
  }, [data?.targetLanguages, text]);

  const handleSearchLang = (searchText: string) => {
    if (searchText.trim().length === 0) return;
    setText(searchText);
  };

  return (
    <FloatingNode id={nodeId}>
      <button
        aria-label="언어 리스트 모달 열기"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        ref={(node) => refs.setReference(node)}
        className={`flex cursor-pointer items-center justify-between gap-1 rounded-lg px-2 py-1 ${isOpen ? 'bg-surface' : ''} h-9.5 w-full transition-colors`}
      >
        <span className="text-muted mr-1 font-mono text-[10px]">
          {targetLang}
        </span>
        <span className="truncate text-sm">{targetLangName}</span>
        {isOpen ? (
          <ChevronUp
            size={16}
            className="flex-none text-gray-500"
            strokeWidth={1.7}
          />
        ) : (
          <ChevronDown
            size={16}
            className="flex-none text-gray-500"
            strokeWidth={1.7}
          />
        )}
      </button>

      {isOpen && (
        <FloatingPortal>
          <div
            className="bg-card border-line z-1000 flex min-h-0 w-full max-w-[min(248px,calc(100vw-32px))] flex-1 flex-col gap-1 overflow-hidden rounded-lg border p-1.5 shadow-[0_18px_44px_rgba(0,0,0,0.2)]"
            style={floatingStyles}
            ref={(node) => refs.setFloating(node)}
          >
            <div className="border-line flex w-full flex-none items-center rounded-sm border px-2.25">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSearchLang(text);
                }}
                aria-label="검색하기"
                className="text-muted cursor-pointer"
              >
                <Search size={14} />
              </button>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="언어 검색"
                onFocus={() => {
                  setError(null);
                }}
                onClick={(e) => e.stopPropagation()}
                className="text-deep focus:border-accent placeholder-ink min-h-0 min-w-0 flex-1 px-2.25 py-1 text-sm transition-colors focus:ring-0 focus:outline-none"
              />
              <div className="text-muted flex items-center gap-1">
                {text.length > 0 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setText('');
                      }}
                      aria-label="검색어 지우기"
                      className="hover:text-primary cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
              </div>
            </div>
            <ul
              className="flex max-h-60 min-h-0 w-full flex-1 flex-col gap-0.5 overflow-y-auto rounded-sm border border-neutral-200 bg-white px-1 py-1"
              data-lang-list
              onClick={(e) => e.stopPropagation()}
            >
              {!isPending ? (
                filteredTargetLangs.length !== 0 ? (
                  filteredTargetLangs.map((lang) => (
                    <li
                      key={lang.lang}
                      className={`flex ${targetLang === lang.lang ? 'bg-surface font-medium' : ''} hover:bg-surface/50 cursor-pointer items-center justify-between rounded-sm px-1 text-sm`}
                      onClick={() => {
                        setTargetLang(lang);
                        onChangeQuery(lang.name);
                        setText(lang.name);
                        setIsOpen(false);
                      }}
                    >
                      <div className="text-deep ml-2 flex items-center">
                        {lang.name}
                        <span className="text-muted ml-2 font-mono text-[10px] font-semibold">
                          {lang.lang}
                        </span>
                      </div>
                      {targetLang === lang.lang && (
                        <Check
                          size={16}
                          strokeWidth={3}
                          className="text-accent"
                        />
                      )}
                    </li>
                  ))
                ) : (
                  <div className="text-muted flex items-center justify-center px-1 py-3 text-sm">
                    언어가 존재하지 않습니다.
                  </div>
                )
              ) : (
                <div className="flex items-center justify-center p-3">
                  <Spinner />
                </div>
              )}
            </ul>
          </div>
        </FloatingPortal>
      )}
    </FloatingNode>
  );
}
