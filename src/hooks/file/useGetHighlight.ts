import { getHighlight } from '@/lib/utils/supabase/queries/client/position';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetHighlightOption = (fileId: string) => ({
  queryKey: ['highlight', fileId]
});

export const useGetHighlight = (fileId: string) => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetHighlightOption(fileId),
      queryFn: async () => await getHighlight(fileId)
    })
  );
};
