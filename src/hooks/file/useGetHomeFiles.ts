import { getHomeFiles } from '@/lib/utils/supabase/queries/client/files';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetHomeFilesOption = () => ({
  queryKey: ['file', 'home']
});

export const useGetHomeFiles = () => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetHomeFilesOption(),
      queryFn: async () => await getHomeFiles()
    })
  );
};
