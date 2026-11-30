"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MarkdownPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Markdown source. Supports headings, paragraphs, bold, italic, inline code, fenced code, lists and links. Raw HTML is shown as text. */
  source: string;
}

function inline(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = []; const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g; let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("`")) out.push(<code key={k++} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith("**")) out.push(<strong key={k++}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    else { const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!; const safe = /^(https?:|mailto:|#|\/)/.test(mm[2]); out.push(safe ? <a key={k++} href={mm[2]} className="font-medium text-foreground underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">{mm[1]}</a> : mm[1]); }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

/** A safe Markdown renderer. It builds React elements directly, never injects HTML, and drops links with unsafe protocols. */
const MarkdownPreview = React.forwardRef<HTMLDivElement, MarkdownPreviewProps>(({ source, className, ...props }, ref) => {
  const blocks: React.ReactNode[] = []; const lines = source.split("\n"); let i = 0, k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```")) { const buf: string[] = []; i++; while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]); i++; blocks.push(<pre key={k++} className="m-0 overflow-x-auto rounded-xl bg-muted p-3 font-mono text-xs leading-5"><code>{buf.join("\n")}</code></pre>); continue; }
    const h = /^(#{1,3})\s+(.*)/.exec(l);
    if (h) { const n = h[1].length; blocks.push(React.createElement("h" + n, { key: k++, className: cn("m-0 font-semibold", n === 1 ? "text-xl" : n === 2 ? "text-lg" : "text-base") }, inline(h[2]))); i++; continue; }
    if (/^\s*[-*]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) { const ordered = /^\s*\d+\./.test(l); const items: React.ReactNode[] = []; while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) { items.push(<li key={i}>{inline(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""))}</li>); i++; } blocks.push(React.createElement(ordered ? "ol" : "ul", { key: k++, className: cn("m-0 pl-5", ordered ? "list-decimal" : "list-disc") }, items)); continue; }
    if (!l.trim()) { i++; continue; }
    const p: string[] = []; while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|```|\s*[-*]\s|\s*\d+\.\s)/.test(lines[i])) p.push(lines[i++]);
    blocks.push(<p key={k++} className="m-0">{inline(p.join(" "))}</p>);
  }
  return <div ref={ref} className={cn("flex w-[32rem] max-w-full flex-col gap-3 text-sm leading-6 text-foreground", className)} {...props}>{blocks}</div>;
});
MarkdownPreview.displayName = "MarkdownPreview";

export { MarkdownPreview };
