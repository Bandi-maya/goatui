"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ChevronDownIcon, TickIcon } from "../lib/select-shared";

export type TestStatus = "pass" | "fail" | "skip";

export interface TestResultRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  status?: TestStatus;
  /** e.g. "12ms". */
  duration?: string;
  /** Failure stack trace; shown in an expandable panel when present. */
  stack?: string;
  defaultExpanded?: boolean;
}

const ICON: Record<TestStatus, React.ReactNode> = {
  pass: <TickIcon size={10} />,
  fail: (
    <svg viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  ),
  skip: <span className="size-1.5 rounded-full bg-current" />,
};

const TONE: Record<TestStatus, string> = {
  pass: "border-success/40 bg-success/10 text-success",
  fail: "border-destructive/40 bg-destructive/10 text-destructive",
  skip: "border-border text-muted-foreground",
};

const LABEL: Record<TestStatus, string> = { pass: "Passed", fail: "Failed", skip: "Skipped" };

/** Test result row with an expandable stack trace for failures. */
export const TestResultRow = React.forwardRef<HTMLDivElement, TestResultRowProps>(function TestResultRow(
  { className, name = "parses ANSI colors", status = "fail", duration = "12ms", stack = "Expected: token span\nReceived: raw escape\n  at parseAnsi (terminal-block.tsx:38)", defaultExpanded = false, ...props }, ref
) {
  const [open, setOpen] = React.useState(defaultExpanded);
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border/60", className)} {...props}>
      <div className="flex items-center gap-3 px-2 py-1.5">
        <span aria-label={LABEL[status]} className={cn("flex size-5 shrink-0 items-center justify-center rounded-full border", TONE[status])}>
          {ICON[status]}
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-foreground">{name}</span>
        <span className="shrink-0 tabular-nums text-xs text-muted-foreground">{duration}</span>
        {stack ? (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`Toggle stack trace for ${name}`}
            onClick={() => setOpen((o) => !o)}
            className={cn("shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground", FOCUS_RING)}
          >
            <ChevronDownIcon className={cn("size-3.5 transition-transform duration-150 ease-out motion-reduce:transition-none", open && "rotate-180")} />
          </button>
        ) : null}
      </div>
      {stack && open && (
        <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-words border-t border-border/60 bg-muted/40 px-3 py-2 font-mono text-[11px] leading-relaxed text-destructive">
          {stack}
        </pre>
      )}
    </div>
  );
});
