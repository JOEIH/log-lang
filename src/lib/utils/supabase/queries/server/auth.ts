import { ErrorClass } from '@/lib/error';
import {
  createAdminSupabaseClient,
  createServerSupabaseClient
} from '../../server';

// 회원 탈퇴
export async function deleteUserAccount() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('잘못된 요청입니다.');

  const supabaseAdmin = await createAdminSupabaseClient();
  const { error } = await supabaseAdmin.auth.admin.deleteUser(user.id);

  if (error) {
    console.error('❌ 회원 탈퇴 실패: ', error);
    throw new ErrorClass('회원 탈퇴에 실패했습니다.');
  }
}
