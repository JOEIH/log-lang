import { Vocab } from './vocab';

export interface OverviewNote {
  id: string;
  title: string;
  fileId: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteDetail {
  note: OverviewNote;
  vocabs: Omit<Vocab, 'fileId' | 'noteId'>[];
}
