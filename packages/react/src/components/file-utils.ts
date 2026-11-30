/** 1536000 becomes "1.5 MB". 1000 steps. Bad numbers read 0 B. */
export function fileFormatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const u = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(u.length - 1, Math.floor(Math.log10(bytes) / 3));
  const v = bytes / 1000 ** i;
  return `${i === 0 || v >= 100 ? Math.round(v) : Math.round(v * 10) / 10} ${u[i]}`;
}

/** Lowercase extension without the dot. "a.tar.gz" gives "gz". No extension or a leading dot only gives "". */
export function fileExtension(name: string): string {
  const i = name.lastIndexOf(".");
  return i <= 0 || i === name.length - 1 ? "" : name.slice(i + 1).toLowerCase();
}

/** Whole days left before a trashed item is deleted. Never below 0. */
export function fileDaysLeft(deletedAt: Date, retentionDays = 30, now: Date = new Date()): number {
  const end = deletedAt.getTime() + retentionDays * 86_400_000;
  return Math.max(0, Math.ceil((end - now.getTime()) / 86_400_000));
}

export interface FileRenameResult { from: string; to: string; conflict: boolean }

/**
 * Preview a bulk rename. Pattern tokens: {name} (base name), {ext} (with dot, or empty), {n} (counter from `start`, padded by `pad`).
 * A name conflicts when two results match (case-insensitive) or a result is empty. An empty pattern keeps names.
 */
export function fileRenamePreview(names: readonly string[], pattern: string, opts: { start?: number; pad?: number } = {}): FileRenameResult[] {
  const start = opts.start ?? 1, pad = Math.max(1, opts.pad ?? 1);
  const out = names.map((from, i) => {
    const dot = from.lastIndexOf(".");
    const hasExt = dot > 0;
    const base = hasExt ? from.slice(0, dot) : from;
    const ext = hasExt ? from.slice(dot) : "";
    const to = pattern.trim() === "" ? from : pattern.replace(/\{name\}/g, base).replace(/\{ext\}/g, ext).replace(/\{n\}/g, String(start + i).padStart(pad, "0"));
    return { from, to, conflict: false };
  });
  const seen = new Map<string, number>();
  for (const r of out) { const k = r.to.toLowerCase(); seen.set(k, (seen.get(k) ?? 0) + 1); }
  return out.map((r) => ({ ...r, conflict: r.to.trim() === "" || (seen.get(r.to.toLowerCase()) ?? 0) > 1 }));
}

/** Best field id for a CSV header, or "" when nothing fits. Compares letters and digits only, case-insensitive. */
export function fileSuggestField(header: string, fields: readonly { id: string; label: string }[]): string {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const h = norm(header);
  if (!h) return "";
  return (fields.find((f) => norm(f.id) === h) ?? fields.find((f) => norm(f.label) === h))?.id ?? "";
}

/** Initials, at most two letters. */
export function fileInitials(name: string): string {
  const p = name.trim().split(/\s+/).filter(Boolean);
  return p.length === 0 ? "?" : (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}
