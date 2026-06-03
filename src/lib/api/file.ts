// Presigned URL 발급 api
export const getPresignedUrl = async (
  fileName: string,
  fileSize: number,
  fileType: string
) => {
  const res = await fetch('/api/upload-file', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileName, fileSize, fileType })
  });
  if (!res.ok) throw new Error('presigned URL 발급 실패');
  return res.json(); // {presignedUrl, key}
};

// R2 파일 업로드 api
export const putFileToR2 = async (presignedUrl: string, file: File) => {
  // 발급받은 presignedUrl로 접근해서 파일 업로드
  const res = await fetch(presignedUrl, {
    method: 'PUT',
    body: file,
    headers: { 'Content-Type': file.type }
  });
  if (!res.ok) throw new Error('R2 업로드 실패');
};
