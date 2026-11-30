"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface UnpackBox {
  box: string;
  why: string;
}

/** Which boxes to open first at the new place, and why. */
export interface UnpackPriorityRowProps extends React.HTMLAttributes<HTMLDivElement> {
  boxes?: UnpackBox[];
}

export const UnpackPriorityRow = React.forwardRef<HTMLDivElement, UnpackPriorityRowProps>(
  function UnpackPriorityRow(
    {
      className,
      boxes = [
        { box: "First-night bag", why: "bedding, chargers, medicines" },
        { box: "Kitchen box 1", why: "kettle, pan, two plates" },
        { box: "Bathroom box", why: "towels, toiletries" },
      ],
      ...props
    },
    ref
  ) {
    const [opened, setOpened] = React.useState<string[]>([]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Open these first</p>
        <ol className="mt-3 space-y-1.5">
          {boxes.map((b, i) => {
            const done = opened.includes(b.box);
            return (
              <li key={b.box}>
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => setOpened(done ? opened.filter((x) => x !== b.box) : [...opened, b.box])}
                  className="flex w-full items-center gap-2.5 rounded-md border border-transparent bg-transparent px-2 py-1.5 text-left transition-colors hover:border-border"
                >
                  <span
                    className={cn(
                      "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium tabular-nums",
                      done ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
                    )}
                  >
                    {done ? "\u2713" : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate text-sm", done ? "text-muted-foreground line-through" : "text-foreground")}>
                      {b.box}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{b.why}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">
          {opened.length}/{boxes.length} opened. Everything else can wait till the weekend.
        </p>
      </div>
    );
  }
);

export default UnpackPriorityRow;
