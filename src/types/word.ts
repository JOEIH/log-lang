// file 내에서 번역 단어 위치
export interface WordPosition {
  page: number;
  x: number; // 페이지 너비 대비 비율(0-1)
  y: number; // 페이지 높이 대비 비율
  width: number; // 비율
  height: number; // 비율
}

// 하이라이트 위치 및 번역 결과 조회
export interface Highlight {
  id: string;
  sourceText: string;
  translatedText: string;
  targetLang: string;
  position: WordPosition;
  createdAt: string;
}

// 단어 저장 params
export interface SaveWordParams {
  fileId: string;
  sourceText: string;
  translatedText: string;
  targetLang: string;
  position: WordPosition;
  saveToNote: boolean;
}

// 단어 저장 후 반환타입
export interface SaveWordResult {
  noteId: string | null;
}
