'use client';

import { Button } from '@/components/ui/button';
import { useHandleLogout } from '@/hooks/auth/useHandleLogout';

export default function LogOutButton() {
  const { handleLogout } = useHandleLogout();
  return (
    <Button
      variant="outline"
      onClick={handleLogout}
      className="bg-card h-10 min-w-60 cursor-pointer"
    >
      로그아웃
    </Button>
  );
}
