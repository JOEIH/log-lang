import { ErrorClass } from '@/lib/error';
import { removeFiles } from '@/lib/r2';
import { deleteUserAccount } from '@/lib/utils/supabase/queries/server/auth';
import { createServerSupabaseClient } from '@/lib/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function DELETE(_request: Request) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('잘못된 요청입니다.');

  // 해당 사용자가 업로드한 파일의 r2_key 확보
  const { data: files } = await supabase
    .from('files')
    .select('r2_key')
    .eq('user_id', user.id);

  try {
    await deleteUserAccount();
  } catch (error) {
    console.error('❌ 회원 탈퇴 실패: ', error);
    const message =
      error instanceof ErrorClass ? error.message : '회원 탈퇴에 실패했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }

  // 계정 삭제 성공 후 세션 정리 (실패해도 탈퇴는 성공 처리)
  try {
    await supabase.auth.signOut();
  } catch (error) {
    console.warn('⚠️ 세션 정리 중 경고: ', error);
  }

  if (files && files.length > 0) {
    // 계정 삭제 성공 후에만 파일 전체 제거
    const keys = files.map((file) => file.r2_key);
    try {
      const failed = await removeFiles(keys);
      if (failed.length > 0) {
        console.error('❌ 일부 r2 오브젝트 정리 실패', failed);
      }
    } catch (error) {
      console.error('❌ r2 오브젝트 정리 일괄 실패', error);
    }
  }

  return NextResponse.json({ success: true });
}
