import { ErrorClass } from '@/lib/error';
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

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new ErrorClass(body?.error ?? '번역 요청에 실패했습니다.');
      }

      return response.json();
    }
  });
};
