"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintCheckResult = "pass" | "warn" | "fail";

export interface PrintCheck {
  id: string;
  /** What was checked, for example Resolution. */
  label: string;
  /** Result of the check, set by the parent. */
  result: PrintCheckResult;
  /** Detail text, for example 1200 x 800 px, enough for 10 x 15 cm. */
  detail?: string;
}

export interface PrintCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** File name. */
  file: string;
  /** Checks run on the file, with their results. */
  checks: PrintCheck[];
}

const CW: Record<PrintCheckResult, string> = { pass: "Passed", warn: "Review", fail: "Failed" };

/** A file upload check row. The file name and each check with its result in words (Passed, Review, Failed) and a mark, a tick for passed and a cross for failed, with a dashed frame for review. A line counts them (2 passed, 1 to review, 0 failed). Results come from the parent, the row checks no file. */
const PrintCheckRow = React.forwardRef<HTMLDivElement, PrintCheckRowProps>(({ file, checks, className, ...props }, ref) => {
  const c = (r: PrintCheckResult) => checks.filter((x) => x.result === r).length;
  const worst = c("fail") > 0 ? "border-destructive" : c("warn") > 0 ? "border-dashed border-warning" : checks.length > 0 ? "border-success" : "border-border";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", worst, className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{file}</p>
      <ul className="mt-1 flex flex-col gap-1">{checks.map((k) => <li key={k.id} className="flex items-start justify-between gap-2 text-xs"><span className="min-w-0"><span className="block font-semibold text-foreground">{k.label}</span>{k.detail && <span className="break-words text-muted-foreground">{k.detail}</span>}</span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{k.result === "pass" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{k.result === "fail" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{CW[k.result]}</span></li>)}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{c("pass")} passed, {c("warn")} to review, {c("fail")} failed</p>
    </div>
  );
});
PrintCheckRow.displayName = "PrintCheckRow";

export { PrintCheckRow };
