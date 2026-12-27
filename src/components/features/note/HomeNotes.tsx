'use client';

import { useGetHomeNotes } from '@/hooks/note/useGetHomeNotes';
import HomeNoteItem from './HomeNoteItem';
import HomeSectionHeader from '@/components/common/HomeHeader';
import { NotebookPen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useModalStore } from '@/lib/store/useModalStore';

export default function HomeNotes() {
  const { data: notes } = useGetHomeNotes();
  const { open } = useModalStore();

  return (
    <div className="flex flex-col gap-6">
      <HomeSectionHeader
        header="나의 노트"
        link="/notes"
        title="노트 페이지로"
        icon={<NotebookPen size={18} />}
      />

      <div className="flex flex-col gap-2 overflow-hidden pb-10 md:px-1">
        {notes.length > 0 ? (
          notes.map((note) => (
            <HomeNoteItem
              key={note.id}
              note={note}
            />
          ))
        ) : (
          <div className="border-line bg-card flex flex-col items-center justify-center gap-2.5 rounded-xl border px-5.5 pt-9 pb-10">
            <p className="text-deep font-bold">아직 노트가 없어요</p>
            <p className="text-muted text-center text-sm">
              번역한 단어를 노트에 저장하면 노트가 자동으로 생성돼요. <br />
              파일에서 모르는 문장을 번역하고 노트에 저장해보세요.
            </p>
            <Button
              variant="secondary"
              onClick={() => open({ type: 'file-upload' })}
              className="text-background bg-accent cursor-pointer rounded-lg px-2.5 py-5 text-sm font-semibold"
            >
              파일 올려서 시작하기
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
