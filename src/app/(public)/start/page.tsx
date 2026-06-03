import Link from 'next/link';

export default function Start() {
  return (
    <div>
      시작 페이지
      <Link href={'/login'}>로그인 페이지로 이동</Link>
    </div>
  );
}
