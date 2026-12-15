import { getMonthlyUsage } from '@/lib/utils/supabase/queries/client/usage';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetUsageOption = () => ({
  queryKey: ['usage', 'monthly']
});

export const useGetUsage = () => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetUsageOption(),
      queryFn: async () => await getMonthlyUsage()
    })
  );
};
