"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface ReadingChallengeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  monthLabel?: string;
  prompts?: { prompt: string; done?: boolean }[];
}

/** Monthly reading challenge tile: themed prompts with check-off state. */
export const ReadingChallengeTile = React.forwardRef<HTMLDivElement, ReadingChallengeTileProps>(function ReadingChallengeTile(
  {
    className,
    title = "December Challenge",
    monthLabel = "3 of 5 prompts done",
    prompts = [
      { prompt: "A book with a map in it", done: true },
      { prompt: "A debut novel", done: true },
      { prompt: "A story told in letters", done: true },
      { prompt: "A mystery set by the sea" },
      { prompt: "A book under 200 pages" },
    ],
    ...props
  },
  ref
) {
  const done = prompts.filter((p) => p.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{title}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{done} of {prompts.length}</p>
      </div>
      <ul className="mt-2 space-y-1.5" aria-label={title}>
        {prompts.map((p) => (
          <li key={p.prompt} className="flex items-start gap-2">
            <span
              className={cn(
                "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full",
                p.done ? "bg-success/15 text-success" : "border border-dashed border-border bg-transparent"
              )}
              aria-hidden="true"
            >
              {p.done && <TickIcon size={9} />}
            </span>
            <p className={cn("min-w-0 break-words text-xs leading-relaxed", p.done ? "text-muted-foreground line-through" : "text-foreground")}>{p.prompt}</p>
          </li>
        ))}
      </ul>
      <p className="sr-only">{monthLabel}</p>
    </div>
  );
});
