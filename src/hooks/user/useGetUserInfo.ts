import { getUserInfo } from '@/lib/utils/supabase/queries/client/user';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

export const BaseGetUserInfoOption = () => ({
  queryKey: ['user']
});

export const useGetUserInfo = () => {
  return useSuspenseQuery(
    queryOptions({
      ...BaseGetUserInfoOption(),
      queryFn: async () => await getUserInfo()
    })
  );
};
