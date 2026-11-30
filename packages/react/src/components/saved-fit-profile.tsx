"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FitEntry {
  id: string;
  category: string;
  size: string;
  note?: string;
}

export interface SavedFitProfileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  entries?: FitEntry[];
  fitNote?: string;
  onEditSize?: (id: FitEntry["id"], size: string) => void;
}

const DEFAULT_ENTRIES: FitEntry[] = [
  { id: "ft-1", category: "Shirts", size: "M", note: "Relaxed fit" },
  { id: "ft-2", category: "Trousers", size: "32", note: "Short inseam" },
  { id: "ft-3", category: "Shoes", size: "UK 9" },
];

const SavedFitProfile = React.forwardRef<HTMLDivElement, SavedFitProfileProps>(
  (
    {
      className,
      entries = DEFAULT_ENTRIES,
      fitNote = "Sizes apply automatically while you browse.",
      onEditSize,
      ...props
    },
    ref
  ) => {
    const [editing, setEditing] = React.useState<string | null>(null);
    const [draft, setDraft] = React.useState("");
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
        <h3 className="font-serif text-lg text-foreground">Your sizes</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{fitNote}</p>
        <ul className="mt-3 space-y-1.5">
          {entries.map((e) => (
            <li key={e.id} className="flex items-center gap-3 rounded-md border border-border p-2">
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-foreground">{e.category}</span>
                {e.note ? <span className="block text-[11px] text-muted-foreground">{e.note}</span> : null}
              </span>
              {editing === e.id ? (
                <span className="flex shrink-0 items-center gap-1">
                  <input
                    aria-label={`Size for ${e.category}`}
                    value={draft}
                    onChange={(ev) => setDraft(ev.target.value)}
                    className="w-16 rounded-md border border-border bg-background px-1.5 py-1 text-xs text-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onEditSize?.(e.id, draft);
                      setEditing(null);
                    }}
                    className="rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Save
                  </button>
                </span>
              ) : (
                <>
                  <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-primary">
                    {e.size}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(e.id);
                      setDraft(e.size);
                    }}
                    className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    Edit
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
SavedFitProfile.displayName = "SavedFitProfile";

export { SavedFitProfile };
