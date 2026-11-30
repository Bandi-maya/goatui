"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ScreenfixResult = "pass" | "fail";

export interface ScreenfixTest {
  id: string;
  /** Test as written, for example Touch. */
  name: string;
  /** Result before the repair, left out if not run. */
  before?: ScreenfixResult;
  /** Result after the repair, left out if not run. */
  after?: ScreenfixResult;
}

export interface ScreenfixTestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Function tests with results before and after. */
  tests: ScreenfixTest[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

const WORD = { pass: "Pass", fail: "Fail" } as const;

/** A function tests row. Each test with its result before and after in words (Pass, Fail, Not run), a tick for a pass and a cross for a fail, and a line counting the passes after the repair (3 of 5 tests pass after repair). Results are props from the bench, nothing is advised. */
const ScreenfixTestRow = React.forwardRef<HTMLDivElement, ScreenfixTestRowProps>(({ tests, className, ...props }, ref) => {
  const n = tests.filter((t) => t.after === "pass").length;
  const cell = (r?: ScreenfixResult) => <span className={cn("inline-flex w-16 items-center gap-1 text-xs font-semibold", r ? "text-foreground" : "text-muted-foreground")}>{r === "pass" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : r === "fail" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{r ? WORD[r] : "Not run"}</span>;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="mb-1 flex justify-end gap-2 text-[10px] text-muted-foreground"><span className="w-16">Before</span><span className="w-16">After</span></div>
      <ul className="flex flex-col gap-1">
        {tests.map((t) => <li key={t.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", t.after === "fail" ? "border-dashed border-border" : "border-border")}><span className="text-sm font-semibold">{t.name}</span><span className="flex gap-2">{cell(t.before)}{cell(t.after)}</span></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(tests.length, "test")} pass after repair</p>
    </div>
  );
});
ScreenfixTestRow.displayName = "ScreenfixTestRow";

export { ScreenfixTestRow };
