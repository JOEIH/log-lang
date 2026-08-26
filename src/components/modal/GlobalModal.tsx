'use client';

import { useModalStore } from '@/lib/store/useModalStore';
import FileUploadModal from '../features/file/FileUploadModal';
import ConfirmModal from '../common/ConfirmModal';

export default function GlobalModal() {
  const { modal, close, isPending } = useModalStore();

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-1000 flex h-full w-full items-center justify-center bg-[rgba(38,38,38,0.5)]"
      onClick={(e) => {
        if (isPending) return;
        if (e.target === e.currentTarget) close();
      }}
    >
      {modal.type === 'file-upload' && <FileUploadModal />}
      {modal.type === 'confirm' && <ConfirmModal {...modal.props} />}
    </div>
  );
}
