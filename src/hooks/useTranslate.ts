import { DictionaryLookupParams } from '@/types/translate';
import { useMutation } from '@tanstack/react-query';

export const useTranslate = () => {
  return useMutation({
    mutationFn: async ({ sourceText, targetLang }: DictionaryLookupParams) => {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: sourceText, targetLang })
      });
      return response.json();
    }
  });
};
