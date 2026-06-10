// 서버 파일 목록 아이템 타입
export interface FileListRow {
  file_id: string;
  file_name: string;
  file_size: number;
  file_type: string;
  expires_at: string | null;
  created_at: string;
}

// 서버 상세 파일 타입
export interface FileRow extends FileListRow {
  user_id: string;
  r2_key: string;
}

// 클라이언트 파일 목록 아이템 타입
export interface FileListItem {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  expiresAt: string | null;
  createdAt: string;
}

// 클라이언트 상세 파일 타입
export interface FileItem extends FileListItem {
  userId: string;
  r2Key: string;
}
