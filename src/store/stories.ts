// SIDEYE STORIES progress: which episodes were read and whether the question was right.
// Kept apart from the game save on purpose: stories never touch XP, tokens, streaks or the 3-mistake gate.
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface StoryProgress {
  seen: Record<string, { at: number; right: boolean }>;
  markSeen: (id: string, right: boolean) => void;
}

export const useStories = create<StoryProgress>()(
  persist(
    (set) => ({
      seen: {},
      markSeen: (id, right) => set((s) => ({ seen: { ...s.seen, [id]: { at: Date.now(), right: s.seen[id]?.right || right } } })),
    }),
    { name: 'sideye-stories-v1', version: 1, storage: createJSONStorage(() => localStorage) },
  ),
);
