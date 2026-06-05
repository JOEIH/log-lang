import { FileItem, FileRow } from '@/types/file';
import { createServerSupabaseClient } from '../../server';

// 파일 목록 조회
export async function getAllFiles(): Promise<FileItem[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new Error('로그인이 필요합니다.');

  const { data, error } = await supabase
    .from('files')
    .select('*')
    .eq('user_id', user.id);

  if (error) throw error;

  return (data ?? []).map((row: FileRow) => ({
    id: row.file_id,
    userId: row.user_id,
    fileName: row.file_name,
    fileSize: row.file_size,
    fileType: row.file_type,
    r2Key: row.r2_key,
    expiresAt: row.expires_at,
    createdAt: row.created_at
  }));
}
