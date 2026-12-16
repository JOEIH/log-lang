import { ConfirmModalProps } from '@/components/common/ConfirmModal';
import { create } from 'zustand';

type ModalPayload =
  | { type: 'file-upload' }
  | { type: 'confirm'; props: ConfirmModalProps }
  | { type: 'file-info'; props: { fileId: string } }
  | {
      type: 'error';
      props: {
        title: string;
        description: string;
        classname?: string;
      };
    }
  | {
      type: 'warn';
      props: {
        title?: string;
        description: string;
        classname?: string;
      };
    };

interface ModalState {
  modal: ModalPayload | null;
  open: (payload: ModalPayload) => void;
  close: () => void;
  isPending: boolean;
  setPending: (pending: boolean) => void;
}

export const useModalStore = create<ModalState>((set) => ({
  modal: null,
  open: (payload) => set({ modal: payload }),
  close: () => set({ modal: null }),
  isPending: false,
  setPending: (pending) => set({ isPending: pending })
}));
