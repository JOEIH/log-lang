import { getAllFiles } from '@/lib/utils/supabase/queries/client/files';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const getAllFilesQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['file', 'list'],
    queryFn: async ({ pageParam }) => await getAllFiles(pageParam),
    initialPageParam: null as string | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage) =>
      lastPage.length < 15 ? undefined : lastPage[lastPage.length - 1].createdAt
  });
};

export const useGetAllFile = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getAllFilesQueryOptions());
  return { data: data.pages.flat(), ...rest };
};
