export type textType = 'word' | 'sentence';

// DeepL 반환 타입
export interface TranslationItem {
  detected_source_language: string;
  text: string;
  billed_characters: number;
  model_type_used:
    | 'quality_optimized'
    | 'latency_optimized'
    | 'prefer_quality_optimized';
  tag_handling_version: string;
}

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
