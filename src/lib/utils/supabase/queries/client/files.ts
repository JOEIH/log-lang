import { MAX_SIZE } from '@/lib/constants/file';
import { createBrowserSupabaseClient } from '../../client';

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
