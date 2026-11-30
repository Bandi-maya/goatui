"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiffLine {
  type: "add" | "del" | "context";
  content: string;
}

export interface DiffHunkViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Hunk header, e.g. "@@ -12,5 +12,6 @@". */
  header?: string;
  lines?: DiffLine[];
  /** Starting line number on the old side. */
  oldStart?: number;
  /** Starting line number on the new side. */
  newStart?: number;
}

const DEMO_LINES: DiffLine[] = [
  { type: "context", content: "export function greet(name: string) {" },
  { type: "del", content: "  return 'hi ' + name" },
  { type: "add", content: "  return `hello ${name}`" },
  { type: "context", content: "}" },
];

/** One diff hunk with old/new line numbers and add/del tones. */
export const DiffHunkView = React.forwardRef<HTMLDivElement, DiffHunkViewProps>(function DiffHunkView(
  { className, header = "@@ -1,4 +1,4 @@", lines = DEMO_LINES, oldStart = 1, newStart = 1, ...props }, ref
) {
  let oldNo = oldStart;
  let newNo = newStart;
  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-lg border border-border font-mono text-[12px]", className)} {...props}>
      {header && <div className="border-b border-border bg-muted/50 px-3 py-1 text-muted-foreground">{header}</div>}
      <table className="w-full border-collapse">
        <tbody>
          {lines.map((l, i) => {
            const oldCell = l.type === "add" ? "" : String(oldNo++);
            const newCell = l.type === "del" ? "" : String(newNo++);
            return (
              <tr
                key={i}
                className={cn(
                  l.type === "add" && "bg-success/10",
                  l.type === "del" && "bg-destructive/10"
                )}
              >
                <td className="w-10 select-none border-r border-border/50 px-2 text-right tabular-nums text-muted-foreground/70">{oldCell}</td>
                <td className="w-10 select-none border-r border-border/50 px-2 text-right tabular-nums text-muted-foreground/70">{newCell}</td>
                <td className="whitespace-pre-wrap break-words px-3 py-0.5">
                  <span aria-hidden="true" className={cn("mr-2 inline-block w-3", l.type === "add" ? "text-success" : l.type === "del" ? "text-destructive" : "text-transparent")}>
                    {l.type === "add" ? "+" : l.type === "del" ? "-" : " "}
                  </span>
                  <span className={cn(l.type === "add" && "text-success", l.type === "del" && "text-destructive")}>{l.content}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});
