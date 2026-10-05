import { LanguageData } from '@/types/deepl';
import { useQuery } from '@tanstack/react-query';

export const useGetLanguage = () => {
  return useQuery({
    queryKey: ['languages'],
    queryFn: async () => {
      const response = await fetch('/api/translate/languages');
      if (!response.ok) {
        throw new Error('언어 목록을 가져오는 데 실패했습니다.');
      }
      return response.json() as Promise<LanguageData[]>;
    },
    staleTime: Infinity,
    select: (data) => ({
      sourceLanguages: data?.filter((lang) => lang.usable_as_source),
      targetLanguages: data?.filter((lang) => lang.usable_as_target)
    })
  });
};
