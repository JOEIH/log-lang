import { getPresignedUrl, putFileToR2 } from '@/lib/api/file';
import { insertFile } from '@/lib/utils/supabase/queries/files';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useFileUpload = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      // 1. Presigned URL 발급
      const { presignedUrl, key } = await getPresignedUrl(
        file.name,
        file.size,
        file.type
      );

      // 2. R2에 원본 파일 업로드
      await putFileToR2(presignedUrl, file);

      // 3. Supabase에 key 저장
      const res = await insertFile({
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        r2Key: key
      });

      if (!res)
        throw new Error('DB 저장에 실패했습니다. 잠시 후 다시 시도해주세요.');

      return res.file_id;
    },
    onSuccess: () => {
      // 업로드한 파일 목록 데이터 초기화
      queryClient.invalidateQueries({ queryKey: ['pdf-files'] });
    }
  });
};
