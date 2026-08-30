import type { EntryItem, EntryType } from "../utils/types";


export interface HistoryState {
  entries: Array<EntryItem>;
}

export interface HistoryActions {
  addEntry: (type: EntryType, value: string) => void;
  setEntries: (entries: Array<EntryItem>) => void;
}

export type HistoryStore = HistoryState & HistoryActions;
