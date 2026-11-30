/** One search suggestion or result. */
export interface SearchEntry {
  id: string;
  label: string;
  /** Secondary text, such as a section or shortcut. */
  hint?: string;
}
