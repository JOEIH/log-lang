export interface RawVocab {
  id: string;
  fileId: string;
  sourceText: string;
  sourceLang: string;
  translatedText: string;
  targetLang: string;
  createdAt: string;
  noteId: string;
  isKnow: boolean;
  fileName: { fileName: string } | null;
}

export interface Vocab extends Omit<RawVocab, 'fileName'> {
  fileName: string | null;
}

export type HomeVocabItemType = Omit<Vocab, 'fileId' | 'noteId'>;

export interface VocabList {
  vocabs: Vocab[];
  totalCount: number;
}
