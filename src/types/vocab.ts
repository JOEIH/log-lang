export interface Vocab {
  id: string;
  fileId: string | null;
  sourceText: string;
  sourceLang: string;
  translatedText: string;
  targetLang: string;
  createdAt: string;
  noteId: string | null;
  isKnow: boolean;
  file: {
    fileName: string | null;
    expiresAt: string | null;
  } | null;
}

export type HomeVocabItemType = Omit<Vocab, 'fileId' | 'noteId'>;

export interface VocabList {
  vocabs: Vocab[];
  totalCount: number;
}
