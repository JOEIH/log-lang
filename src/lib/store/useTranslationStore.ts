import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TranslationStore {
  targetLang: string;
  setTargetLang: (lang: string) => void;
}

export const useTranslationStore = create<TranslationStore>()(
  persist(
    (set) => ({
      targetLang: 'EN',
      setTargetLang: (lang) => set({ targetLang: lang })
    }),
    { name: 'translation-setting' } // localStorage 저장
  )
);
