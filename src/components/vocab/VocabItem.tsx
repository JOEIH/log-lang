'use client';

import { Vocab } from '@/types/vocab';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

export default function VocabItem({ props }: { props: Vocab }) {
  const router = useRouter();

  return (
    <div
      key={props.id}
      className="flex gap-4"
    >
      <div className="flex-3">{props.sourceText}</div>
      <div className="flex-3">{props.translatedText}</div>

      <div className="flex flex-1 gap-2">
        {props.fileId && (
          <Button
            variant="outline"
            onClick={() => router.push(`/documents/${props.fileId}`)}
          >
            파일
          </Button>
        )}
        {props.noteId && (
          <Button
            variant="outline"
            onClick={() => router.push(`/notes/${props.noteId}`)}
          >
            노트
          </Button>
        )}
      </div>
    </div>
  );
}
