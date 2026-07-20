import { SaveWordParams, SaveWordResult } from '@/types/word';
import { createBrowserSupabaseClient } from '../../client';
import { ErrorClass } from '@/lib/error';

// 단어 저장 함수
export async function saveWord({
  params
}: {
  params: SaveWordParams;
}): Promise<SaveWordResult> {
  const supabase = createBrowserSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new ErrorClass('로그인이 필요합니다.');

  if (!params.saveToNote && !params.saveToVocab) {
    throw new ErrorClass('저장 옵션을 한 개 이상 선택해주세요.');
  }

  const { data, error } = await supabase.rpc('save_word', {
    p_file_id: params.fileId,
    p_source_text: params.sourceText,
    p_translated_text: params.translatedText,
    p_target_lang: params.targetLang,
    p_position: params.position,
    p_save_to_note: params.saveToNote,
    p_save_to_vocab: params.saveToVocab
  });

  if (error) {
    console.error('❌ 단어 저장 실패: ', error);
    throw new ErrorClass('단어 저장에 실패했습니다.', error.code);
  }

  return { noteId: data };
}
