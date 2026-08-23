import NoteListView from '@/components/features/note/NoteListView';
import { getAllNotes } from '@/lib/utils/supabase/queries/server/note';

export default async function NotePage() {
  const notes = await getAllNotes();
  return <NoteListView notes={notes} />;
}
