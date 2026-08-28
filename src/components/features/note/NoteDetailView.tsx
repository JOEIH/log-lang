'use client';

import { useGetNoteDetail } from '@/hooks/note/useGetNoteDetail';
import NoteHeader from './NoteHeader';
import NoteVocabItem from './NoteVocabItem';

export default function NoteDetailView({ noteId }: { noteId: string }) {
  const { data: note } = useGetNoteDetail(noteId);

  return (
    <div>
      <NoteHeader note={note.note} />
      {note.vocabs.map((voca) => (
        <NoteVocabItem
          key={voca.id}
          vocab={voca}
        />
      ))}
    </div>
  );
}
