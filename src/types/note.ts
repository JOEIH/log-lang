import { Vocab } from './vocab';

export interface OverviewNote {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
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
