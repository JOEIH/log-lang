import { getFile } from '@/lib/utils/supabase/queries/client/files';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetFileDetailOption = (fileId: string) => ({
  queryKey: ['file', 'detail', fileId]
});

export const useGetFileDetail = (fileId: string) => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetFileDetailOption(fileId),
      queryFn: async () => await getFile(fileId)
    })
  );
};
