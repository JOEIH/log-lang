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

export interface LanguageData {
  lang: string;
  name: string;
  usable_as_source: boolean;
  usable_as_target: boolean;
  status: 'stable' | 'beta' | string;
  features?: {
    formality?: { status: string };
    tag_handling?: { status: string };
    glossary?: { status: string };
  };
}
