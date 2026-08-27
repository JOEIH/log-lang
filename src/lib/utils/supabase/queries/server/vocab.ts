import { toCamelKey } from '@/lib/utils/toCamelCase';
import { createServerSupabaseClient } from '../../server';
import { Vocab } from '@/types/vocab';
import { ErrorClass } from '@/lib/error';

// 단어장 조회
export async function getVocabs(cursor: string | null): Promise<Vocab[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  let query = supabase
    .from('user_vocabs')
    .select(
      'id, file_id, source_text, translated_text, target_lang, created_at, note_id, word_position_id'
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(30);

  if (cursor) {
    query = query.lt('created_at', cursor);
  }

  const { data, error } = await query;

  if (error) {
    console.error('❌ 단어장 조회 실패: ', error);
    throw new ErrorClass('단어장 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
