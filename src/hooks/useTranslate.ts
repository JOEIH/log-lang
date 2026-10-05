import { ApiError } from '@/lib/error';
import { getTranslationErrorMessage } from '@/lib/utils/getErrorMessage';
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
        const { code: rawCode, ...meta } = body ?? {};
        const code = rawCode ?? 'UNKNOWN';

        throw new ApiError(getTranslationErrorMessage(code, meta), {
          code,
          status: response.status,
          meta
        });
      }

      return response.json();
    }
  });
};
