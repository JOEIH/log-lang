import { Highlight } from '@/types/word';
import { createBrowserSupabaseClient } from '../../client';
import { ErrorClass } from '@/lib/error';
import { toCamelKey } from '@/lib/utils/toCamelCase';

// 하이라이트 조회
export async function getHighlight(fileId: string): Promise<Highlight[]> {
  const supabase = await createBrowserSupabaseClient();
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
    throw new ErrorClass('하이라이트 조회에 실패했습니다.');
  }

  return toCamelKey(data);
}

// 단어 삭제 시 사용 - 경고용 개수 확인
export async function getHighlightCount(vocabId: string): Promise<number> {
  const supabase = await createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { count, error } = await supabase
    .from('word_position')
    .select('id', { count: 'exact', head: true })
    .eq('vocab_id', vocabId)
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 하이라이트 개수 조회 실패: ', error);
    throw new ErrorClass('하이라이트 개수 조회에 실패했습니다.');
  }

  return count ?? 0;
}
