import { TranslationItem } from './deepl';
import { PositionWithPage } from './word';

export type textType = 'word' | 'sentence';

export interface DeepLResponse {
  translations: TranslationItem[];
}

// global 사전에서 단어, 언어 쌍 검색 시 사용
export interface DictionaryLookupParams {
  sourceText: string;
  targetLang: string;
}

// 사전에 존재하는 단어 반환
export interface DictionaryRow {
  translationResult: TranslationItem;
  sourceLang: string;
}

// global 사전에 데이터 삽입
export interface DictionaryInsertParams extends DictionaryLookupParams {
  sourceLang: string;
  translationResult: TranslationItem;
}

// 번역 결과
export interface TranslatedResult {
  translatedText: string;
  detectedSourceLang: string;
  forLang: string; // 어떤 targetLang에 관한 결과인지 저장
  wordPosition: PositionWithPage | null;
  sourceText: string;
}
