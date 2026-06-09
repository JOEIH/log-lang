import { FileItem, FileListItem, FileListRow, FileRow } from '@/types/file';
import { createServerSupabaseClient } from '../../server';

// 파일 목록 조회
export async function getAllFiles(): Promise<FileListItem[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('files')
    .select('file_id, file_name, file_size, file_type, expires_at,created_at')
    .eq('user_id', user.id);

  if (error) throw error;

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
