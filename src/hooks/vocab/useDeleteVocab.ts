import { toast } from '@/components/ui/toast';
import { deleteVocab } from '@/lib/utils/supabase/queries/client/vocab';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteVocab = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vocabId: string) => await deleteVocab(vocabId),
    onSuccess: () => {
      toast.add({ type: 'success', description: '단어가 삭제되었습니다.' });
      queryClient.invalidateQueries({ queryKey: ['vocab'] });
      queryClient.invalidateQueries({ queryKey: ['file', 'detail'] });
      queryClient.invalidateQueries({ queryKey: ['note', 'detail'] });
    }
  });
};
