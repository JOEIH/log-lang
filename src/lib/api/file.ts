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
  if (!res.ok) {
    const errorData = await res.json();
    // 서버가 보낸 에러 메세지가 있으면 우선적으로 사용
    throw new Error(errorData.error || 'presigned URL 발급 실패');
  }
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
  if (!res.ok) {
    // 개발자용 에러 확인 문구
    const errorText = await res.text();
    console.error('🚨 R2 업로드 실패 원인:', errorText);
    throw new Error('파일 업로드에 실패했습니다. 잠시 후 다시 시도해 주세요.');
  }
};
