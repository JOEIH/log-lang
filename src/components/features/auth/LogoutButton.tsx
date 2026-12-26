'use client';

import { Button } from '@/components/ui/button';
import { useHandleLogout } from '@/hooks/auth/useHandleLogout';

export default function LogOutButton() {
  const { handleLogout } = useHandleLogout();
  return (
    <Button
      variant="outline"
      onClick={handleLogout}
      className="text-primary border-line bg-card w-full cursor-pointer rounded-sm border px-1 py-5.5 text-left transition-colors"
    >
      로그아웃
    </Button>
  );
}
