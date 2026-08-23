import { NoteDetail, OverviewNote } from '@/types/note';
import { createServerSupabaseClient } from '../../server';
import { toCamelKey } from '@/lib/utils/toCamelCase';

// 노트 전체 조회
export async function getAllNotes(): Promise<OverviewNote[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('notes')
    .select('id, title, file_id, created_at, updated_at')
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 노트 조회 실패: ', error);
    throw new Error('노트 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}

// 노트 상세 조회
export async function getNoteDetail(noteId: string): Promise<NoteDetail> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase.rpc('get_note_detail', {
    p_note_id: noteId
  });

  if (error) {
    console.error('❌ 노트 상세 조회 실패: ', error);
    throw new Error('노트 상세 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? {};
}
