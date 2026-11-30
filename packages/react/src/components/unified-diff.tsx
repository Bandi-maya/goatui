"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UnifiedDiffProps extends React.HTMLAttributes<HTMLDivElement> {
  before: string;
  after: string;
  /** File name shown in the header. */
  fileName?: string;
}

type Row = { t: "same" | "add" | "del"; a?: number; b?: number; text: string };

function diff(x: string[], y: string[]): Row[] {
  const n = x.length, m = y.length;
  const L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const rows: Row[] = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (x[i] === y[j]) { rows.push({ t: "same", a: i + 1, b: j + 1, text: x[i] }); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) { rows.push({ t: "del", a: i + 1, text: x[i] }); i++; }
    else { rows.push({ t: "add", b: j + 1, text: y[j] }); j++; }
  }
  while (i < n) { rows.push({ t: "del", a: i + 1, text: x[i] }); i++; }
  while (j < m) { rows.push({ t: "add", b: j + 1, text: y[j] }); j++; }
  return rows;
}

/** A line diff between two strings with old and new line numbers, +/- counts, and an option to collapse unchanged lines. */
const UnifiedDiff = React.forwardRef<HTMLDivElement, UnifiedDiffProps>(({ before, after, fileName, className, ...props }, ref) => {
  const [fold, setFold] = React.useState(false);
  const rows = React.useMemo(() => diff(before.split("\n"), after.split("\n")), [before, after]);
  const adds = rows.filter((r) => r.t === "add").length, dels = rows.filter((r) => r.t === "del").length;
  const shown = fold ? rows.filter((r) => r.t !== "same") : rows;
  return (
    <div ref={ref} className={cn("w-[36rem] max-w-full overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-1">
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">{fileName ?? "diff"}</span>
        <span className="font-mono text-xs tabular-nums text-emerald-500" aria-label={adds + " additions"}>+{adds}</span>
        <span className="font-mono text-xs tabular-nums text-destructive" aria-label={dels + " deletions"}>-{dels}</span>
        <button type="button" aria-pressed={fold} onClick={() => setFold(!fold)} className="inline-flex h-11 items-center rounded-full px-3 text-xs active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{fold ? "Show all" : "Changes only"}</button>
      </div>
      <div className="overflow-x-auto"><table className="w-full border-collapse font-mono text-xs"><tbody>
        {shown.map((r, i) => (
          <tr key={i} className={cn(r.t === "add" && "bg-emerald-500/10", r.t === "del" && "bg-destructive/10")}>
            <td className="w-10 select-none px-2 text-right tabular-nums text-muted-foreground">{r.a ?? ""}</td>
            <td className="w-10 select-none px-2 text-right tabular-nums text-muted-foreground">{r.b ?? ""}</td>
            <td className="w-5 select-none text-center">{r.t === "add" ? "+" : r.t === "del" ? "-" : ""}</td>
            <td className="whitespace-pre pr-4 leading-6 text-foreground">{r.text || " "}</td>
          </tr>
        ))}
      </tbody></table></div>
    </div>
  );
});
UnifiedDiff.displayName = "UnifiedDiff";

export { UnifiedDiff };
