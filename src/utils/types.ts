export type EntryType = 'input' | 'output';

export interface EntryItem {
  type: EntryType;
  value: string;
}
