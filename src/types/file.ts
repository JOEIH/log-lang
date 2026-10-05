// 클라이언트 파일 목록 아이템 타입
export interface FileItem {
  fileId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  expiresAt: string | null;
  createdAt: string;
  notes: { id: string }[];
}

export interface FileList {
  files: FileItem[];
  totalCount: number;
}
