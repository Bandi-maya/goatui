"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrosspostTarget {
  id: string;
  name: string;
  members: number;
}

const DEFAULT_TARGETS: CrosspostTarget[] = [
  { id: "c1", name: "r/indianfood", members: 1204000 },
  { id: "c2", name: "r/Chennai", members: 96400 },
];

/** Crosspost picker: choose a community to share this post into. */
export interface CrosspostRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCrosspost"> {
  postTitle?: string;
  targets?: CrosspostTarget[];
  onCrosspost?: (id: string) => void;
}

export const CrosspostRow = React.forwardRef<HTMLDivElement, CrosspostRowProps>(
  function CrosspostRow(
    {
      className,
      postTitle = "Best biryani in Ambattur, fight me",
      targets = DEFAULT_TARGETS,
      onCrosspost,
      ...props
    },
    ref
  ) {
    const [done, setDone] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Crosspost</h4>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">"{postTitle}"</p>
        <ul className="mt-3 space-y-2">
          {targets.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-2 text-sm">
              <span className="min-w-0">
                <span className="block truncate text-foreground">{t.name}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">
                  {t.members.toLocaleString("en-IN")} members
                </span>
              </span>
              {done === t.id ? (
                <span role="status" className="shrink-0 text-xs font-medium text-success">Posted</span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDone(t.id);
                    onCrosspost?.(t.id);
                  }}
                  className="shrink-0 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  Crosspost
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default CrosspostRow;
