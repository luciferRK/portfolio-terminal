import { useShallow } from "zustand/shallow";
import type { HistoryActions } from "../types";
import { useHistoryStore } from "./history.store";

export const useEntries = () => useHistoryStore((state) => state.entries);

export const useHistoryActions = (): HistoryActions =>
  useHistoryStore(
    useShallow((s) => ({
      setEntries: s.setEntries,
      addEntry: s.addEntry,
    })),
  );
