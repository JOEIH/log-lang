import { updateIsKnow } from '@/lib/utils/supabase/queries/client/vocab';
import { Vocab } from '@/types/vocab';
import {
  useMutation,
  useQueryClient,
  InfiniteData
} from '@tanstack/react-query';

export const useUpdateIsKnow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      vocabId,
      isKnow
    }: {
      vocabId: string;
      isKnow: boolean;
    }) => await updateIsKnow(vocabId, isKnow),
    onMutate: async ({ vocabId, isKnow }) => {
      await queryClient.cancelQueries({ queryKey: ['vocab', 'list'] });
      const previous = queryClient.getQueryData<InfiniteData<Vocab[]>>([
        'vocab',
        'list'
      ]);
      queryClient.setQueryData<InfiniteData<Vocab[]>>(
        ['vocab', 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page: any) =>
              page.map((vocab: Vocab) =>
                vocab.id === vocabId ? { ...vocab, isKnow } : vocab
              )
            )
          };
        }
      );
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['vocab', 'list'], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vocab', 'list'] });
    }
  });
};
