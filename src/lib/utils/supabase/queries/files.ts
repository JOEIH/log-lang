import { createBrowserSupabaseClient } from '../client';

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

  if (error) throw error;
  return uploadedData;
}
