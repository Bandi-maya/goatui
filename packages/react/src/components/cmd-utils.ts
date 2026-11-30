export interface CmdTextPart { text: string; match: boolean }

/** Split text into parts, marking case-insensitive matches of each word in the query. Blank query gives one plain part. Plain text, no regex. */
export function cmdHighlight(text: string, query: string): CmdTextPart[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!text || words.length === 0) return [{ text, match: false }];
  const lower = text.toLowerCase();
  const hit = new Array<boolean>(text.length).fill(false);
  for (const w of words) for (let i = lower.indexOf(w); i !== -1; i = lower.indexOf(w, i + 1)) for (let j = i; j < i + w.length; j++) hit[j] = true;
  const out: CmdTextPart[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = out[out.length - 1];
    if (last && last.match === hit[i]) last.text += text[i];
    else out.push({ text: text[i], match: hit[i] });
  }
  return out;
}

/** 0 results, 1 result, 12 results. */
export function cmdCountLabel(n: number, noun = "result"): string {
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}
