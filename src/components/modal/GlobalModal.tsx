'use client';

import { useModalStore } from '@/lib/store/useModalStore';
import FileUploadModal from '../features/file/FileUploadModal';
import ConfirmModal from '../common/ConfirmModal';
import FileInfoModal from '../features/file/FileInfoModal';
import { useRef } from 'react';
import ErrorModal from '../common/ErrorModal';
import WarnModal from '../common/WarnModal';

export default function GlobalModal() {
  const { modal, close, isPending } = useModalStore();
  const isMouseDownOnOverlay = useRef<boolean>(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    isMouseDownOnOverlay.current = e.target === e.currentTarget;
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !isPending &&
      isMouseDownOnOverlay.current &&
      e.target === e.currentTarget
    ) {
      close();
    }
    isMouseDownOnOverlay.current = false;
  };

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-1000 flex h-full w-full items-center justify-center bg-[rgba(38,38,38,0.5)] backdrop-blur-[2px]"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {modal.type === 'file-upload' && <FileUploadModal />}
      {modal.type === 'confirm' && <ConfirmModal {...modal.props} />}
      {modal.type === 'file-info' && (
        <FileInfoModal fileId={modal.props.fileId} />
      )}
      {modal.type === 'error' && <ErrorModal {...modal.props} />}
      {modal.type === 'warn' && <WarnModal {...modal.props} />}
    </div>
  );
}
