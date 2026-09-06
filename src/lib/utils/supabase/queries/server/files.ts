import { FileItem } from '@/types/file';
import { createServerSupabaseClient } from '../../server';
import { ErrorClass } from '@/lib/error';
import { Cursor } from '@/types/common';
import { toCamelKey } from '@/lib/utils/toCamelCase';

// 파일 목록 조회
export async function getAllFiles(cursor: Cursor | null): Promise<FileItem[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  let query = supabase
    .from('files')
    .select('file_id, file_name, file_size, file_type, expires_at, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('file_id', { ascending: false })
    .limit(15);

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},file_id.lt.${cursor.id})`
    );
  }

  const { data, error } = await query;

  if (error) throw new ErrorClass('파일 목록 호출에 실패했습니다.');

  return toCamelKey(data) ?? [];
}

// 개별 파일 조회
export async function getFile(fileId: string): Promise<FileItem> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('files')
    .select(
      'file_id, file_name, file_size, file_type, expires_at, created_at, notes(id)'
    )
    .eq('file_id', fileId)
    .eq('user_id', user.id)
    .single();

  if (error || !data) {
    console.error('❌ 파일 조회 실패: ', error);
    throw new Error('파일 조회에 실패했습니다.');
  }
  return toCamelKey(data);
}

// DB에서 파일 삭제
export async function deleteFile(fileId: string): Promise<null> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { error } = await supabase
    .from('files')
    .delete()
    .eq('file_id', fileId)
    .eq('user_id', user.id);

  if (error) {
    console.error('❌ 파일 삭제 실패: ', error);
    throw new Error('파일 삭제에 실패했습니다.');
  }
  return null;
}

// 홈 화면 최근 업로드한 파일 8개 조회
export async function getHomeFiles(): Promise<FileItem[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('files')
    .select('file_id, file_name, file_size, file_type, expires_at, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('file_id', { ascending: false })
    .limit(8);

  if (error) {
    console.error('❌ 파일 조회 실패: ', error);
    throw new ErrorClass('파일 호출에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
