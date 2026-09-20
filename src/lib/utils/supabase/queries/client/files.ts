import { MAX_SIZE } from '@/lib/constants/file';
import { createBrowserSupabaseClient } from '../../client';
import { FileItem, FileList } from '@/types/file';
import { ErrorClass } from '@/lib/error';
import { Cursor } from '@/types/common';
import { toCamelKey } from '@/lib/utils/toCamelCase';

// 파일 업로드
export async function insertFile({
  fileName,
  fileSize,
  fileType,
  r2Key
}: {
  fileName: string;
  fileSize: number;
  fileType: string;
  r2Key: string;
}) {
  const supabase = createBrowserSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) throw new Error('로그인이 필요합니다.');

  if (fileSize >= MAX_SIZE)
    throw new Error('10MB 이상의 파일은 업로드할 수 없습니다.');

  const { data: uploadedData, error } = await supabase
    .from('files')
    .insert({
      user_id: userData.user.id,
      file_name: fileName,
      file_size: fileSize,
      file_type: fileType,
      r2_key: r2Key
    })
    .select('file_id')
    .single();

  if (error) {
    console.error('❌ 파일 업로드 실패: ', error);
  }
  if (!uploadedData) throw new Error('파일 저장에 실패했습니다.');
  return uploadedData;
}

// 파일 목록 조회
export async function getAllFiles(cursor: Cursor | null): Promise<FileList> {
  const supabase = createBrowserSupabaseClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) throw new ErrorClass('로그인이 필요합니다.');

  // 커서가 없는 첫 페이지에서만 총 개수 조회
  const isFirstPage = !cursor;

  let query = supabase
    .from('files')
    .select(
      'file_id, file_name, file_size, file_type, expires_at, created_at, notes(id)',
      isFirstPage ? { count: 'exact' } : undefined
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .order('file_id', { ascending: false })
    .limit(15);

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},file_id.lt.${cursor.id})`
    );
  }

  const { data, error, count } = await query;

  if (error) throw new ErrorClass('파일 목록 호출에 실패했습니다.');

  return { files: toCamelKey(data) ?? [], totalCount: count ?? 0 };
}

// 개별 파일 조회
export async function getFile(fileId: string): Promise<FileItem> {
  const supabase = createBrowserSupabaseClient();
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

// 홈 화면 최근 업로드한 파일 8개 조회
export async function getHomeFiles(): Promise<FileItem[]> {
  const supabase = createBrowserSupabaseClient();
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
    .limit(6);

  if (error) {
    console.error('❌ 파일 조회 실패: ', error);
    throw new ErrorClass('파일 호출에 실패했습니다.');
  }

  return toCamelKey(data) ?? [];
}
