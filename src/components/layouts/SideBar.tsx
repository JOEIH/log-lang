'use client';

import { useModalStore } from '@/lib/store/useModalStore';
import { useSideBarState } from '@/lib/store/useSideBarState';

export default function SideBar() {
  const { isOpen, open: openSideBar } = useSideBarState();
  const { open } = useModalStore();

  return (
    <>
      <button
        onClick={() => openSideBar(isOpen)}
        className="fixed cursor-pointer"
      >
        사이드바 열고닫기
      </button>
      {isOpen && (
        <div className="flex h-screen max-w-100 min-w-60 flex-col bg-amber-200 pt-12">
          <button
            className='py-3" id="file-upload w-30 cursor-pointer rounded-sm border px-3'
            onClick={() => open('file-upload')}
          >
            파일 추가
          </button>
          사이드바
        </div>
      )}
    </>
  );
}
