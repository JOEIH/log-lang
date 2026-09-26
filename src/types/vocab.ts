export interface Vocab {
  id: string;
  fileId: string;
  sourceText: string;
  sourceLang: string;
  translatedText: string;
  targetLang: string;
  createdAt: string;
  noteId: string;
  isKnow: boolean;
}

export type HomeVocabItemType = Omit<Vocab, 'fileId' | 'noteId'>;

export interface VocabList {
  vocabs: Vocab[];
  totalCount: number;
}
