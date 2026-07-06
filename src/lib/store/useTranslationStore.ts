import { LanguageData } from '@/types/deepl';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TranslationStore {
  targetLang: string;
  targetLangName: string;
  setTargetLang: (lang: Pick<LanguageData, 'lang' | 'name'>) => void;
}

export const useTranslationStore = create<TranslationStore>()(
  persist(
    (set) => ({
      targetLang: 'en',
      targetLangName: 'English',
      setTargetLang: (lang) =>
        set({ targetLang: lang.lang, targetLangName: lang.name })
    }),
    { name: 'translation-setting' } // localStorage 저장
  )
);
