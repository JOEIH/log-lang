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
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import React, { useMemo } from 'react';

interface LanguageListProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  setError: React.Dispatch<
    React.SetStateAction<{ field: string; message: string } | null>
  >;
}

export default function LanguageList({
  isOpen,
  setIsOpen,
  query,
  setQuery,
  setError
}: LanguageListProps) {
  const parentId = useFloatingParentNodeId();
  const nodeId = useFloatingNodeId(parentId!);
  const { refs, floatingStyles } = useFloating({
    nodeId,
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: 'bottom-start',
    middleware: [
      offset(4),
      flip(),
      shift({ padding: 8 }),
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`
          });
        }
      })
    ],
    whileElementsMounted: autoUpdate
  });
  const { setTargetLang } = useTranslationStore();
  const { data, isPending } = useGetLanguage();

  const filteredTargetLangs = useMemo(() => {
    const targetLanguages = data?.targetLanguages ?? [];
    return targetLanguages.filter((lang) =>
      lang.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [data?.targetLanguages, query]);

  const handleSearchLang = (lang: string) => {
    if (query.length === 0) return;
    setQuery(lang);
  };

  return (
    <FloatingNode id={nodeId}>
      <div
        className="relative flex w-full flex-col items-center gap-0.5"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="w-full pl-1 align-baseline text-sm text-gray-400">
          번역할 언어:
        </p>
        <div
          className="flex w-full flex-1 items-center border-b p-2"
          ref={(node) => refs.setReference(node)}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="언어 검색"
            onFocus={() => {
              setIsOpen(true);
              setError(null);
            }}
            className="flex-1 focus:ring-0 focus:outline-none"
          />
          <div className="flex items-center gap-1">
            {query.length > 0 && (
              <>
                <button
                  onClick={() => setQuery('')}
                  aria-label="검색어 지우기"
                  className="hover:text-primary cursor-pointer text-gray-400"
                >
                  <X size={16} />
                </button>
                <div className="h-2.5 w-px bg-gray-300" />
              </>
            )}
            <button
              className="hover:text-primary cursor-pointer text-gray-400"
              aria-label="언어 목록 열기"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <div className="mr-0.5 h-2.5 w-px bg-gray-300" />
            <button
              onClick={() => handleSearchLang(query)}
              aria-label="검색하기"
              className="hover:text-primary cursor-pointer text-gray-400"
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        {isOpen && (
          <FloatingPortal>
            <ul
              ref={(node) => refs.setFloating(node)}
              style={floatingStyles}
              className="z-1000 max-h-48 w-full overflow-y-auto rounded-sm border border-neutral-200 bg-white"
              data-lang-list
              onClick={(e) => e.stopPropagation()}
            >
              {!isPending ? (
                filteredTargetLangs.map((lang) => (
                  <li
                    key={lang.lang}
                    onClick={() => {
                      setTargetLang(lang);
                      setQuery(lang.name);
                      setIsOpen(false);
                    }}
                    className="cursor-pointer px-2 py-2.5 hover:bg-gray-300"
                  >
                    {lang.name}
                  </li>
                ))
              ) : (
                <div>로딩중...</div>
              )}
            </ul>
          </FloatingPortal>
        )}
      </div>
    </FloatingNode>
  );
}
