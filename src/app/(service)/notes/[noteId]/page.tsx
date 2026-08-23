import { getNoteDetail } from '@/lib/utils/supabase/queries/server/note';

export default async function Note({
  params
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;
  const data = await getNoteDetail(noteId);

  return (
    <div>
      <div>{data.note.title}</div>
      <div>
        {data.vocabs.map((voca) => (
          <div
            key={voca.id}
            className="flex gap-4"
          >
            <span>{voca.sourceText}</span>
            <span>{voca.translatedText}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
