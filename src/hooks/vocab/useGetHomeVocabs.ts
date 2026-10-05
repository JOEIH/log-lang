import { getHomeVocabs } from '@/lib/utils/supabase/queries/client/vocab';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetHomeVocabsOption = () => ({
  queryKey: ['vocab', 'home']
});

export const useGetHomeVocabs = () => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetHomeVocabsOption(),
      queryFn: async () => await getHomeVocabs()
    })
  );
};
