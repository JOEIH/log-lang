import { toast } from '@/components/ui/toast';
import { ErrorClass } from '@/lib/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteFile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/file/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new ErrorClass('파일 삭제 실패');
      return res.json();
    },
    onSuccess: () => {
      toast.add({ type: 'success', description: '파일이 삭제되었습니다.' });
      queryClient.invalidateQueries({ queryKey: ['file', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['file', 'home'] });
    }
  });
};
