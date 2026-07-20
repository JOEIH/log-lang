import { ErrorClass } from '@/lib/error';
import { saveWord } from '@/lib/utils/supabase/queries/client/word';
import { SaveWordParams } from '@/types/word';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useSaveWord = (fileId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: SaveWordParams) => saveWord({ params }),
    onSuccess: (result) => {
      if (result.noteId) {
        queryClient.invalidateQueries({ queryKey: ['note', result.noteId] });
      }
      queryClient.invalidateQueries({ queryKey: ['highlighted', fileId] });
      queryClient.invalidateQueries({ queryKey: ['vocab'] });
    },
    onError: (error: ErrorClass) => {
      // TODO: 나중에 토스트에러로 교체
      console.error('단어 저장 실패: ', error.message, error.code);
    }
  });
};
