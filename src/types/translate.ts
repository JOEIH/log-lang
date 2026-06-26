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
