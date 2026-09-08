import LogOutButton from '@/components/features/auth/LogoutButton';
import DeleteAccount from '@/components/features/auth/DeleteAccount';
import UserInfo from '@/components/features/user/UserInfo';

export default function MyPage() {
  return (
    <div className="m-auto flex h-full flex-col items-center justify-center gap-12">
      <UserInfo />

      <div className="flex flex-col gap-2">
        <LogOutButton />
        <DeleteAccount />
      </div>
    </div>
  );
}
