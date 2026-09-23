import {
  NoteDetail,
  NoteList,
  OverviewNote,
  RowNoteListData
} from '@/types/note';
import { createBrowserSupabaseClient } from '../../client';
import { ErrorClass } from '@/lib/error';
import { toCamelKey } from '@/lib/utils/toCamelCase';
import { Cursor } from '@/types/common';

// 노트 전체 조회
export async function getAllNotes(cursor: Cursor | null): Promise<NoteList> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const isFirstPage = !cursor;

  let query = supabase
    .from('notes')
    .select(
      'id, title, created_at, updated_at, vocabCount:user_vocabs(count)',
      isFirstPage ? { count: 'exact' } : undefined
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(15);

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},id.lt.${cursor.id})`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('❌ 노트 조회 실패: ', error);
    throw new ErrorClass('노트 조회에 실패했습니다.');
  }

  const notesData = (toCamelKey(data) ?? []) as RowNoteListData[];

  return {
    notes: notesData.map((note) => ({
      ...note,
      vocabCount: note.vocabCount?.[0]?.count ?? 0
    })),
    totalCount: count ?? 0
  };
}

// 노트 삭제
export async function deleteNote(noteId: string): Promise<null> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { error } = await supabase
    .from('notes')
    .delete()
    .eq('id', noteId)
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 노트 삭제 실패: ', error);
    throw new ErrorClass('노트 삭제에 실패했습니다.');
  }
  return null;
}

// 노트 상세 조회
export async function getNoteDetail(noteId: string): Promise<NoteDetail> {
  const supabase = createBrowserSupabaseClient();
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

// 홈 화면 조회
export async function getHomeNotes(): Promise<OverviewNote[]> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('notes')
    .select('id, title, created_at, updated_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(8);

  if (error) {
    console.error('❌ 노트 조회 실패: ', error);
    throw new ErrorClass('노트 조회에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
