import { ErrorClass } from '@/lib/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useDeleteAccount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await fetch('/auth/delete-user', { method: 'DELETE' });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new ErrorClass(body?.error ?? '회원 탈퇴에 실패했습니다.');
      }
    },
    onSuccess: () => {
      queryClient.clear();
      window.location.href = '/start';
    }
  });
};
