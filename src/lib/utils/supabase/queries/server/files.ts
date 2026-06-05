import { FileItem, FileRow } from '@/types/file';
import { createServerSupabaseClient } from '../../server';

// 파일 목록 조회
export async function getAllFiles(): Promise<FileItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('files').select('*');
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
