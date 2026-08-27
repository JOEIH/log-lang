import { FileItem, FileListItem, FileListRow, FileRow } from '@/types/file';
import { createServerSupabaseClient } from '../../server';
import { ErrorClass } from '@/lib/error';
import { Cursor } from '@/types/common';

// 파일 목록 조회
export async function getAllFiles(
  cursor: Cursor | null
): Promise<FileListItem[]> {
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

  return (data ?? []).map((row: FileListRow) => ({
    id: row.file_id,
    fileName: row.file_name,
    fileSize: row.file_size,
    fileType: row.file_type,
    expiresAt: row.expires_at,
    createdAt: row.created_at
  }));
}

// 개별 파일 조회
export async function getFile(fileId: string): Promise<FileItem> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('files')
    .select('*')
    .eq('file_id', fileId)
    .eq('user_id', user.id)
    .single<FileRow>();

  if (error) throw error;

  return {
    id: data.file_id,
    userId: data.user_id,
    fileName: data.file_name,
    fileSize: data.file_size,
    fileType: data.file_type,
    r2Key: data.r2_key,
    expiresAt: data.expires_at,
    createdAt: data.created_at
  };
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
