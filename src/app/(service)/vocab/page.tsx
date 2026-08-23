import { getVocabs } from '@/lib/utils/supabase/queries/server/vocab';

export default async function VocabPage() {
  const vocabs = await getVocabs();

  return (
    <div>
      {vocabs.map((item) => (
        <div
          key={item.id}
          className="flex gap-4"
        >
          <span>{item.sourceText}</span>
          <span>{item.translatedText}</span>
        </div>
      ))}
    </div>
  );
}
