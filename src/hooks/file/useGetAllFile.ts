import { getAllFiles } from '@/lib/utils/supabase/queries/client/files';
import { Cursor } from '@/types/common';
import { FileListItem } from '@/types/file';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const getAllFilesQueryOptions = () => {
  return infiniteQueryOptions({
    queryKey: ['file', 'list'],
    queryFn: async ({ pageParam }) => await getAllFiles(pageParam),
    initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
    getNextPageParam: (lastPage: FileListItem[]) => {
      if (lastPage.length < 15) return undefined;
      const lastItem: FileListItem = lastPage[lastPage.length - 1];
      return { createdAt: lastItem.createdAt, id: lastItem.id };
    }
  });
};

export const useGetAllFile = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(getAllFilesQueryOptions());
  return { data: data.pages.flat(), ...rest };
};
