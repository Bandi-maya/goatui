"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CodeAnnotationRowProps extends React.HTMLAttributes<HTMLDivElement> {
  marker?: number;
  code?: string;
  note?: string;
}

/** Annotated code line: numbered marker, the line itself and a walkthrough note. */
export const CodeAnnotationRow = React.forwardRef<HTMLDivElement, CodeAnnotationRowProps>(function CodeAnnotationRow(
  {
    className,
    marker = 2,
    code = "const total = badges.reduce((sum, b) => sum + b.xp, 0);",
    note = "reduce folds the array into one value; 0 is the starting sum.",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold tabular-nums text-primary-foreground"
        aria-hidden="true"
      >
        {marker}
      </span>
      <div className="min-w-0 flex-1">
        <pre className="whitespace-pre-wrap break-words rounded-md bg-muted/60 px-2.5 py-1.5 font-mono text-xs leading-relaxed text-foreground"><code>{code}</code></pre>
        <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
    </div>
  );
});
