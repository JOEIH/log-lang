export interface Vocab {
  id: string;
  fileId: string;
  sourceText: string;
  translatedText: string;
  targetLang: string;
  createdAt: string;
  noteId: string;
  isKnow: boolean;
}

export type HomeVocabItemType = Omit<
  Vocab,
  'fileId' | 'targetLang' | 'noteId' | 'isKnow'
>;
