import { HomeVocabItemType, RawVocab, VocabList } from '@/types/vocab';
import { createBrowserSupabaseClient } from '../../client';
import { ErrorClass } from '@/lib/error';
import { toCamelKey } from '@/lib/utils/toCamelCase';
import { Cursor } from '@/types/common';

// 단어장 조회
export async function getVocabs(cursor: Cursor | null): Promise<VocabList> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const isFirstPage = !cursor;

  let query = supabase
    .from('user_vocabs')
    .select(
      'id, file_id, source_text, source_lang, translated_text, target_lang, created_at, note_id, is_know, fileName:files(file_name)',
      isFirstPage ? { count: 'exact' } : undefined
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(30);

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},id.lt.${cursor.id})`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('❌ 단어장 조회 실패: ', error);
    throw new ErrorClass('단어장 조회에 실패했습니다.');
  }

  const vocabList = (toCamelKey(data) ?? []) as RawVocab[];
  const vocabs = vocabList.map((item) => ({
    ...item,
    fileName: item.fileName?.fileName ?? null
  }));

  return { vocabs, totalCount: count ?? 0 };
}

// 단어 삭제
export async function deleteVocab(vocabId: string): Promise<null> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { error } = await supabase
    .from('user_vocabs')
    .delete()
    .eq('id', vocabId)
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 단어 삭제 실패: ', error);
    throw new ErrorClass('단어 삭제에 실패했습니다.');
  }

  return null;
}

// 단어 암기 표시
export async function updateIsKnow(vocabId: string, isKnow: boolean) {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { error } = await supabase
    .from('user_vocabs')
    .update({ is_know: isKnow })
    .eq('id', vocabId)
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 단어 암기 여부 업데이트 실패: ', error);
    throw new ErrorClass('단어 암기 여부 업데이트에 실패했습니다.');
  }

  return null;
}

// 홈 화면 단어 조회
export async function getHomeVocabs(): Promise<HomeVocabItemType[]> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('user_vocabs')
    .select(
      'id, source_text, source_lang, target_lang, translated_text, created_at, is_know'
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(10);

  if (error) {
    console.error('❌ 단어장 조회 실패: ', error);
    throw new ErrorClass('단어장 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
