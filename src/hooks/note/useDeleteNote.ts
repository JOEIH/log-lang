import { toast } from '@/components/ui/toast';
import { deleteNote } from '@/lib/utils/supabase/queries/client/note';

import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (noteId: string) => await deleteNote(noteId),
    onSuccess: () => {
      toast.add({ type: 'success', description: '노트가 삭제되었습니다.' });
      queryClient.invalidateQueries({ queryKey: ['note', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['note', 'home'] });
    }
  });
};
