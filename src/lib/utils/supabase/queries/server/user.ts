import { ErrorClass } from '@/lib/error';
import { createServerSupabaseClient } from '../../server';
import { toCamelKey } from '@/lib/utils/toCamelCase';
import { UserInfo } from '@/types/user';

export async function getUserInfo(): Promise<UserInfo> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase.rpc('get_user_info');

  if (error) {
    console.error('❌ 내 정보 조회 실패: ', error);

    if (error.code === '42501') {
      throw new ErrorClass('로그인이 필요합니다.');
    }
    if (error.code === 'P0002') {
      throw new ErrorClass('사용자 정보를 찾을 수 없습니다.');
    }
    throw new ErrorClass('내 정보 조회에 실패했습니다.');
  }

  if (!data) {
    console.error('❌ 내 정보 조회 실패: data가 비어있음');
    throw new ErrorClass('내 정보 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
