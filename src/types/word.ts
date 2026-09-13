import { Rect } from '@floating-ui/react';

export interface PositionWithPage {
  page: number;
  rects: Rect[];
}

// 하이라이트 위치 및 번역 결과 조회
export interface Highlight {
  id: string;
  sourceText: string;
  translatedText: string;
  targetLang: string;
  position: PositionWithPage;
  createdAt: string;
}

// 단어 저장 params
export interface SaveWordParams {
  fileId: string;
  sourceText: string;
  sourceLang: string;
  translatedText: string;
  targetLang: string;
  position: PositionWithPage;
  saveToNote: boolean;
}

// 단어 저장 후 반환타입
export interface SaveWordResult {
  noteId: string | null;
}
