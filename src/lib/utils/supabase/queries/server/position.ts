import { ErrorClass } from '@/lib/error';
import { createServerSupabaseClient } from '../../server';
import { toCamelKey } from '@/lib/utils/toCamelCase';
import { Highlight } from '@/types/word';

// 하이라이트 조회
export async function getHighlight(fileId: string): Promise<Highlight[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('word_position')
    .select(
      'id, source_text, translated_text, target_lang, position, created_at'
    )
    .eq('file_id', fileId)
    .eq('user_id', user.id);

  if (error || !data) {
    console.error('❌ 하이라이트 조회 실패: ', error);
    throw new Error('하이라이트 조회에 실패했습니다.');
  }

  return toCamelKey(data);
}
