import { Vocab } from './vocab';

// 노트 목록 반환받는 시점 row 데이터
export interface RawNoteListData {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  vocabCount: { count: number }[];
}

export interface OverviewNote {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  vocabCount: number;
}

export type NoteVocab = Omit<Vocab, 'fileId' | 'noteId'>;
export type NoteDetailType = OverviewNote & { fileId: string };

export interface NoteDetail {
  note: NoteDetailType;
  vocabs: NoteVocab[];
}

export interface NoteList {
  notes: OverviewNote[];
  totalCount: number;
}
