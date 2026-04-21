'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Lang, Role } from './types';

interface YarpState {
  lang: Lang;
  role: Role;
  assistantOpen: boolean;
  setLang: (l: Lang) => void;
  setRole: (r: Role) => void;
  toggleAssistant: () => void;
  closeAssistant: () => void;
}

export const useStore = create<YarpState>()(
  persist(
    (set) => ({
      lang: 'ru',
      role: 'guest',
      assistantOpen: false,
      setLang: (lang) => set({ lang }),
      setRole: (role) => set({ role }),
      toggleAssistant: () => set((s) => ({ assistantOpen: !s.assistantOpen })),
      closeAssistant: () => set({ assistantOpen: false }),
    }),
    {
      name: 'yarp.preferences',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lang: s.lang, role: s.role }),
      // Legacy role 'admin' from earlier versions → 'mef'.
      migrate: (persisted: any) => {
        if (persisted && persisted.role === 'admin') persisted.role = 'mef';
        return persisted;
      },
      version: 2,
    },
  ),
);
