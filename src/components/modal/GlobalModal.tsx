'use client';

import { useModalStore } from '@/lib/store/useModalStore';
import FileUploadModal from '../features/file/FileUploadModal';

export default function GlobalModal() {
  const { modal, close } = useModalStore();

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-1000 flex h-full w-full items-center justify-center bg-[rgba(38,38,38,0.5)]"
      onClick={close}
    >
      {modal === 'file-upload' && <FileUploadModal />}
    </div>
  );
}
