import { create } from 'zustand';

interface SideBarState {
  isOpen: boolean;
  open: (prev: boolean) => void;
  close: () => void;
}

export const useSideBarState = create<SideBarState>((set) => ({
  isOpen: true,
  open: (prev) => set({ isOpen: !prev }),
  close: () => set({ isOpen: false })
}));
