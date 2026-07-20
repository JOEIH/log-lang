// file 내에서 번역 단어 위치
export interface WordPosition {
  page: number;
  x: number; // 페이지 너비 대비 비율(0-1)
  y: number; // 페이지 높이 대비 비율
  width: number;
  height: number;
}

// 단어 저장 params
export interface SaveWordParams {
  fileId: string;
  sourceText: string;
  translatedText: string;
  targetLang: string;
  position: WordPosition;
  saveToNote: boolean;
  saveToVocab: boolean;
}

// 단어 저장 후 반환타입
export interface SaveWordResult {
  noteId: string | null;
}
