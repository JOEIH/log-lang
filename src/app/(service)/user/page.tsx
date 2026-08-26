import LogOutButton from '@/components/features/auth/LogoutButton';
import DeleteAccount from '@/components/features/auth/DeleteAccount';

export default function MyPage() {
  return (
    <div className="flex gap-4">
      <DeleteAccount />
      <LogOutButton />
    </div>
  );
}
