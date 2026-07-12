import { useGetLanguage } from '@/hooks/useGetLanguages';
import { useTranslationStore } from '@/lib/store/useTranslationStore';
import { useMemo, useState } from 'react';

export default function LanguageList() {
  const { targetLangName, setTargetLang } = useTranslationStore();
  const { data, isPending } = useGetLanguage();

  const [query, setQuery] = useState<string>(targetLangName);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const filteredTargetLangs = useMemo(() => {
    const targetLanguages = data?.targetLanguages ?? [];
    return targetLanguages.filter((lang) =>
      lang.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [data?.targetLanguages, query]);

  return (
    <div className="relative flex gap-2">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="언어 검색"
        onFocus={() => setIsOpen(true)}
        className="rounded-sm border"
      />
      <button onClick={() => setIsOpen(!isOpen)}>열기</button>

      {isOpen && (
        <ul className="absolute top-full left-0 z-1000 max-h-48 w-full overflow-y-auto rounded-lg border border-neutral-200 bg-white">
          {!isPending ? (
            filteredTargetLangs.map((lang) => (
              <li
                key={lang.lang}
                onClick={() => {
                  setTargetLang(lang);
                  setQuery(lang.name);
                  setIsOpen(false);
                }}
                className="cursor-pointer hover:bg-gray-300"
              >
                {lang.name}
              </li>
            ))
          ) : (
            <div>로딩중...</div>
          )}
        </ul>
      )}
    </div>
  );
}
