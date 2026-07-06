import {
  DictionaryInsertParams,
  DictionaryLookupParams,
  DictionaryRow
} from '@/types/translate';
import { createServerSupabaseClient } from '../../server';
import { toCamelKey } from '@/lib/utils/toCamelCase';

// global-dictionary에서 단어 존재 여부 확인
export async function findGlobalDictionaryEntry({
  sourceText,
  targetLang
}: DictionaryLookupParams): Promise<DictionaryRow | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from('global_dictionary')
    .select('translation_result, source_lang')
    .eq('source_text', sourceText)
    .eq('target_lang', targetLang)
    .single();

  // PGRST116: 에러가 아닌 없음 상태
  if (error && error.code !== 'PGRST116') throw error;

  // 사전에 단어가 있으면 데이터 반환, 없으면 null 반환
  return data ? toCamelKey(data) : null;
}

// global_dictionary에 단어 삽입
export async function insertGlobalDictionaryEntry({
  props
}: {
  props: DictionaryInsertParams;
}): Promise<void> {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.from('global_dictionary').insert({
    source_text: props.sourceText,
    source_lang: props.sourceLang,
    target_lang: props.targetLang.toLowerCase(),
    translation_result: props.translationResult
  });

  if (error) throw error;
}
