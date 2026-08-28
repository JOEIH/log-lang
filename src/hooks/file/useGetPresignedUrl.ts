import { useQuery } from '@tanstack/react-query';

export const useGetPresignedUrl = (fileId: string) => {
  return useQuery({
    queryKey: ['presignedUrl', fileId],
    queryFn: async () => {
      const res = await fetch(`/api/file/${fileId}/presigned-url`);
      if (!res.ok) {
        const { error } = await res
          .json()
          .catch(() => ({ error: '파일 조회 실패' }));
        throw new Error(error ?? '파일 조회 실패');
      }
      const { presignedUrl } = await res.json();
      return presignedUrl;
    },
    enabled: !!fileId, // fileId가 있을 때만 호출
    staleTime: 1000 * 60 * 55 // presigned URL 만료 시간보다 짧게 설정: 55분
  });
};
