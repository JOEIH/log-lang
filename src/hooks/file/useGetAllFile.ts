import { getAllFiles } from '@/lib/utils/supabase/queries/client/files';
import { Cursor } from '@/types/common';
import { FileItem } from '@/types/file';
import {
  infiniteQueryOptions,
  useSuspenseInfiniteQuery
} from '@tanstack/react-query';

export const BaseGetAllFilesOptions = {
  queryKey: ['file', 'list'],
  initialPageParam: null as Cursor | null, // 첫 페이지는 커서 없이 조회
  getNextPageParam: (lastPage: FileItem[]) => {
    if (lastPage.length < 15) return undefined;
    const lastItem: FileItem = lastPage[lastPage.length - 1];
    return { createdAt: lastItem.createdAt, id: lastItem.fileId };
  }
};

export const useGetAllFile = () => {
  const { data, ...rest } = useSuspenseInfiniteQuery(
    infiniteQueryOptions({
      ...BaseGetAllFilesOptions,
      queryFn: async ({ pageParam }) => await getAllFiles(pageParam)
    })
  );
  return { data: data.pages.flat(), ...rest };
};
