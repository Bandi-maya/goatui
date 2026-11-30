"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiffViewerProps {
  /** Original text. */
  before: string;
  /** Changed text. */
  after: string;
  /** Header label such as a file name. */
  filename?: string;
  className?: string;
}

type Row = { kind: "same" | "add" | "del"; text: string; a?: number; b?: number };

/** Line diff by longest common subsequence. Exported for reuse and tests. */
export function diffLines(before: string, after: string): Row[] {
  const a = before.split("\n"), b = after.split("\n");
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: Row[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out.push({ kind: "same", text: a[i], a: i + 1, b: j + 1 }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ kind: "del", text: a[i], a: i + 1 }); i++; }
    else { out.push({ kind: "add", text: b[j], b: j + 1 }); j++; }
  }
  while (i < a.length) { out.push({ kind: "del", text: a[i], a: i + 1 }); i++; }
  while (j < b.length) { out.push({ kind: "add", text: b[j], b: j + 1 }); j++; }
  return out;
}

/** Unified diff viewer. Added and removed lines are marked with a sign and a label, not by color alone. */
function DiffViewer({ before, after, filename, className }: DiffViewerProps) {
  const rows = React.useMemo(() => diffLines(before, after), [before, after]);
  const adds = rows.filter((r) => r.kind === "add").length, dels = rows.filter((r) => r.kind === "del").length;
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)}>
      <figcaption className="flex items-center justify-between border-b border-border px-4 py-2 text-xs">
        <span className="truncate font-mono text-muted-foreground">{filename ?? "diff"}</span>
        <span aria-label={`${adds} additions, ${dels} deletions`} className="tabular-nums"><span className="text-success">+{adds}</span> <span className="text-destructive">-{dels}</span></span>
      </figcaption>
      <pre tabIndex={0} aria-label="Diff" className="overflow-x-auto py-2 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <code className="font-mono">
          {rows.map((r, i) => (
            <span key={i} className={cn("flex px-4", r.kind === "add" && "bg-success/10", r.kind === "del" && "bg-destructive/10")}>
              <span aria-hidden="true" className="w-10 shrink-0 text-muted-foreground select-none tabular-nums">{r.a ?? ""}</span>
              <span aria-hidden="true" className="w-10 shrink-0 text-muted-foreground select-none tabular-nums">{r.b ?? ""}</span>
              <span className="w-5 shrink-0 select-none" aria-hidden="true">{r.kind === "add" ? "+" : r.kind === "del" ? "-" : " "}</span>
              <span className="sr-only">{r.kind === "add" ? "Added: " : r.kind === "del" ? "Removed: " : ""}</span>
              <span className="whitespace-pre">{r.text || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

export { DiffViewer };
