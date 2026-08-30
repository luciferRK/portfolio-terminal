import { create } from "zustand";
import type { HistoryStore } from "../types";

export const useHistoryStore = create<HistoryStore>((set, get) => ({
  entries: [],
  addEntry: (type, value) => {
    set({
      entries: [
        ...get().entries, {
          type,
          value
        }
      ]
    })
  },
  setEntries: (entries) => set({ entries })
}))
