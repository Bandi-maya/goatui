"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon } from "../lib/icons";

export interface Watcher {
  id: string;
  name: string;
  reason?: string;
}

export interface WatchersCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  watchers?: Watcher[];
  watching?: boolean;
  resourceName?: string;
  onToggleWatch?: (watching: boolean) => void;
}

const DEFAULT_WATCHERS: Watcher[] = [
  { id: "w-1", name: "Asha Rao", reason: "Reviewing" },
  { id: "w-2", name: "Dev Patel" },
  { id: "w-3", name: "Lena Kim", reason: "Mentioned" },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const WatchersCard = React.forwardRef<HTMLDivElement, WatchersCardProps>(
  (
    {
      className,
      watchers = DEFAULT_WATCHERS,
      watching = true,
      resourceName = "this document",
      onToggleWatch,
      ...props
    },
    ref
  ) => {
    const [on, setOn] = React.useState(watching);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-lg text-foreground">Watchers</h3>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={`Watch ${resourceName}`}
            onClick={() => {
              const next = !on;
              setOn(next);
              onToggleWatch?.(next);
            }}
            className={cn(
              "relative h-5 w-9 shrink-0 rounded-full transition-colors",
              on ? "bg-primary" : "bg-border"
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all",
                on ? "left-[1.125rem]" : "left-0.5"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {on
            ? `You are notified about changes to ${resourceName}.`
            : `You are not watching ${resourceName}.`}
        </p>
        <ul className="mt-3 space-y-2 border-t border-dashed border-border pt-3">
          {watchers.map((w) => (
            <li key={w.id} className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary"
                aria-hidden
              >
                {initials(w.name)}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{w.name}</span>
              {w.reason ? (
                <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  {w.reason}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
          <EyeIcon className="h-3 w-3" aria-hidden />
          {watchers.length} watching
        </p>
      </div>
    );
  }
);
WatchersCard.displayName = "WatchersCard";

export { WatchersCard };
