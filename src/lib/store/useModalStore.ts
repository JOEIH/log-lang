import { create } from 'zustand';

type ModalType = 'file-upload';

interface ModalState {
  modal: ModalType | null;
  open: (type: ModalType) => void;
  close: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  modal: null,
  open: (type) => set({ modal: type }),
  close: () => set({ modal: null })
}));
