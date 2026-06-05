// 서버 파일 타입
export interface FileRow {
  file_id: string;
  user_id: string;
  file_name: string;
  file_size: number;
  file_type: string;
  r2_key: string;
  expires_at: string | null;
  created_at: string;
}

// 클라이언트 파일 타입
export interface FileItem {
  id: string;
  userId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  r2Key: string;
  expiresAt: string | null;
  createdAt: string;
}
