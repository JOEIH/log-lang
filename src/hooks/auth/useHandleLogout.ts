import { toast } from '@/components/ui/toast';
import { ErrorClass } from '@/lib/error';
import { logout } from '@/lib/utils/supabase/queries/client/auth';
import { useRouter } from 'next/navigation';

export const useHandleLogout = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.add({
        type: 'success',
        description: '로그아웃되었습니다.'
      });
      router.replace('/start');
    } catch (error) {
      const message =
        error instanceof ErrorClass
          ? error.message
          : '로그아웃에 실패했습니다.';
      toast.add({
        type: 'error',
        description: message
      });
    }
  };

  return {
    handleLogout
  };
};
