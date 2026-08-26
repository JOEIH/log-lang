'use client';

import { Button } from '@/components/ui/button';
import { useHandleLogout } from '@/hooks/auth/useHandleLogout';

export default function LogOutButton() {
  const { handleLogout } = useHandleLogout();
  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
    >
      로그아웃
    </Button>
  );
}
