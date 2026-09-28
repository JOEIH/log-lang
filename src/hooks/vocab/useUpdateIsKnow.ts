import { updateIsKnow } from '@/lib/utils/supabase/queries/client/vocab';
import { NoteDetail, NoteVocab } from '@/types/note';
import { Vocab, VocabList } from '@/types/vocab';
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
      await queryClient.cancelQueries({ queryKey: ['note', 'detail'] });

      const previousVocabList = queryClient.getQueryData<InfiniteData<Vocab[]>>(
        ['vocab', 'list']
      );
      const previousNoteVocab = queryClient.getQueriesData({
        queryKey: ['note', 'detail']
      });

      queryClient.setQueryData<InfiniteData<VocabList>>(
        ['vocab', 'list'],
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              vocabs: page.vocabs.map((vocab: Vocab) =>
                vocab.id === vocabId ? { ...vocab, isKnow } : vocab
              )
            }))
          };
        }
      );

      queryClient.setQueriesData(
        { queryKey: ['note', 'detail'] },
        (old: NoteDetail) => {
          if (!old) return old;
          return {
            ...old,
            vocabs: old.vocabs.map((vocab: NoteVocab) =>
              vocab.id === vocabId ? { ...vocab, isKnow } : vocab
            )
          };
        }
      );

      return { previousVocabList, previousNoteVocab };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousVocabList) {
        queryClient.setQueryData(['vocab', 'list'], context.previousVocabList);
      }
      context?.previousNoteVocab.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['vocab', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['note', 'detail'] });
    }
  });
};
