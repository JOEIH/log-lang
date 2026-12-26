'use client';

import { useGetNoteDetail } from '@/hooks/note/useGetNoteDetail';
import NoteHeader from './NoteHeader';
import NoteVocabItem from './NoteVocabItem';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import NoteActionMenu from './NoteActionMenu';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export default function NoteDetailView({ noteId }: { noteId: string }) {
  const { data: note } = useGetNoteDetail(noteId);
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [showTitle, setShowTitle] = useState(false);
  const { open: isOpenSidebar } = useSidebar();

  useEffect(() => {
    const target = titleRef.current;
    if (!target) return;
    const io = new IntersectionObserver(
      // titleRef가 스크롤 영역 밖으로 벗어나면 nav에 타이틀 표시
      ([entry]) => setShowTitle(!entry.isIntersecting),
      { root: scrollRef.current, threshold: 0 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden">
      <header className="border-line flex h-14.25 w-full flex-none items-center gap-1 border-b px-4">
        <nav className="flex w-full items-center gap-1.5">
          <div className="flex w-full min-w-0 flex-1 items-center gap-1.5">
            <SidebarTrigger
              className={cn(
                `border-line text-deep hover:bg-primary/8 hover:text-deep h-8 w-8 flex-none cursor-pointer rounded-md border ${isOpenSidebar ? 'bg-line hover:bg-line' : ''}`
              )}
            />

            <hr className="bg-line ml-1 h-5 w-px border-transparent" />

            <Button
              variant="ghost"
              onClick={() => {
                if (window.history.length > 1) router.back();
                else router.push('/notes');
              }}
              aria-label="뒤로가기"
              className="hover:text-primary text-ink box-border cursor-pointer px-2 transition-colors"
            >
              <ArrowLeft size={24} />
            </Button>

            <p
              aria-hidden={!showTitle}
              className={cn(
                'text-deep min-w-0 flex-1 truncate text-sm font-semibold transition-opacity duration-150',
                showTitle ? 'opacity-100' : 'opacity-0'
              )}
            >
              {note.note.title}
            </p>
          </div>

          <NoteActionMenu
            noteId={note.note.id}
            noteName={note.note.title}
            buttonVariant="outline"
            btnCustom="px-3 py-4"
            btnSize="sm"
          />
        </nav>
      </header>

      <main
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto"
      >
        <div className="mx-auto w-full max-w-230 pb-24">
          <div ref={titleRef}>
            <NoteHeader note={note.note} />
          </div>

          <div className="border-line flex border-b bg-white md:rounded-l-sm md:border-r">
            <div
              aria-hidden="true"
              className="binder-holes hidden w-10 flex-none rounded-l-[3px] border-r border-[#e3e1d5] md:block"
            />
            <div className="relative grid grid-cols-[68px_minmax(0,1fr)_48px] gap-x-4 overflow-clip md:grid-cols-[88px_minmax(0,1fr)_minmax(0,1fr)_56px] md:gap-x-6">
              {/* 여백선 */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-16.5 z-10 w-px bg-[#b32f2f]/60 md:left-21.5"
              />

              {/* 제목 행 */}
              <div className="border-line text-sidebar sticky top-0 z-20 col-span-full grid min-h-10.5 grid-cols-subgrid items-center border-b-[1.5px] bg-[#D5D3C8] text-[12.5px] font-medium whitespace-nowrap">
                <div className="justify-self-center">암기</div>
                <div>
                  원문<span className="md:hidden"> · 번역</span>
                </div>
                <div className="hidden md:block">번역</div>
                <div />
              </div>

              {note.vocabs.length > 0 ? (
                note.vocabs.map((voca) => (
                  <NoteVocabItem
                    key={voca.id}
                    vocab={voca}
                  />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center gap-2 px-4 py-16 text-center">
                  <p className="text-deep text-sm font-semibold">
                    저장한 단어가 없습니다
                  </p>
                  <p className="text-ink text-[13px]">
                    원본 파일에서 텍스트를 드래그해 번역하고 저장해 보세요.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
