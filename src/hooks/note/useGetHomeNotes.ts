import { getHomeNotes } from '@/lib/utils/supabase/queries/client/note';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetHomeNotesOption = () => ({
  queryKey: ['note', 'home']
});

export const useGetHomeNotes = () => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetHomeNotesOption(),
      queryFn: async () => await getHomeNotes()
    })
  );
};
