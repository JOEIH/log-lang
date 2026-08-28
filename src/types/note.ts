import { Vocab } from './vocab';

export interface OverviewNote {
  id: string;
  title: string;
  fileId: string;
  createdAt: string;
  updatedAt: string;
}

export type NoteVocab = Omit<Vocab, 'fileId' | 'noteId'>;

export interface NoteDetail {
  note: OverviewNote;
  vocabs: NoteVocab[];
}
