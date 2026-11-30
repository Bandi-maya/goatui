export type NoteDiffKind = "same" | "add" | "del";
export interface NoteDiffPart { text: string; kind: NoteDiffKind }

/** Word diff by longest common subsequence. Whitespace is kept inside the parts. Adjacent parts of one kind are merged. */
export function noteDiff(before: string, after: string): NoteDiffPart[] {
  const a = before.split(/(\s+)/).filter(Boolean);
  const b = after.split(/(\s+)/).filter(Boolean);
  const dp: number[][] = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: NoteDiffPart[] = [];
  const push = (text: string, kind: NoteDiffKind) => {
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.text += text;
    else out.push({ text, kind });
  };
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { push(a[i], "same"); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) push(a[i++], "del");
    else push(b[j++], "add");
  }
  while (i < a.length) push(a[i++], "del");
  while (j < b.length) push(b[j++], "add");
  return out;
}

/** Counts of added and removed words in a diff. */
export function noteDiffStats(parts: readonly NoteDiffPart[]): { added: number; removed: number } {
  const n = (k: NoteDiffKind) => parts.filter((p) => p.kind === k).reduce((s, p) => s + p.text.split(/\s+/).filter(Boolean).length, 0);
  return { added: n("add"), removed: n("del") };
}

export interface NotePerson { id: string; name: string; handle?: string }

/** People whose name or handle contains the query. Name-prefix matches come first. A leading @ is ignored. */
export function noteFilterPeople<T extends NotePerson>(people: readonly T[], query: string): T[] {
  const q = query.trim().replace(/^@/, "").toLowerCase();
  if (!q) return [...people];
  const hit = (p: T) => p.name.toLowerCase().includes(q) || (p.handle ?? "").toLowerCase().includes(q);
  const starts = (p: T) => p.name.toLowerCase().startsWith(q);
  return people.filter(hit).sort((x, y) => Number(starts(y)) - Number(starts(x)));
}

export type NoteDueState = "overdue" | "today" | "soon" | "later";

/** Due state by calendar day: before today is overdue, within 2 days is soon. */
export function noteDueState(due: Date, now: Date = new Date()): NoteDueState {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((day(due) - day(now)) / 86_400_000);
  return diff < 0 ? "overdue" : diff === 0 ? "today" : diff <= 2 ? "soon" : "later";
}

/** Add a tag: trims, drops a leading #, ignores blanks and case-insensitive duplicates. */
export function noteAddTag(tags: readonly string[], raw: string): string[] {
  const t = raw.trim().replace(/^#+/, "").trim();
  if (!t || tags.some((x) => x.toLowerCase() === t.toLowerCase())) return [...tags];
  return [...tags, t];
}

/** Number of lines in a code string. An empty string is 0 and one trailing newline is not counted. */
export function noteLineCount(code: string): number {
  if (!code) return 0;
  return code.replace(/\n$/, "").split("\n").length;
}

/** Host name of a url without www, or the input when it does not parse. */
export function noteHost(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; }
}
