"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Send the DJ your one song request. */
export interface SongRequestRowProps extends React.HTMLAttributes<HTMLDivElement> {
  dj?: string;
  note?: string;
  placeholder?: string;
}

export const SongRequestRow = React.forwardRef<HTMLDivElement, SongRequestRowProps>(
  function SongRequestRow(
    {
      className,
      dj = "DJ Ravi",
      note = "he takes requests until ten, then it's his list and his list only",
      placeholder = "Artist and song, spelt any old how",
      ...props
    },
    ref
  ) {
    const [value, setValue] = React.useState("");
    const [sent, setSent] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Song request</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {dj}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">One request each: {note}.</p>
        <div className="mt-3 flex items-center gap-2">
          <input
            aria-label="Your song request"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1 rounded-md border border-border bg-muted px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={() => {
              const song = value.trim();
              if (song) setSent(song);
            }}
            className="shrink-0 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/15 active:scale-[0.97] motion-reduce:transition-none"
          >
            Send it in
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent === null
            ? "Slow songs after nine go down very well with this crowd."
            : '"' + sent + '" is in. ' + dj + " has it on the list."}
        </p>
      </div>
    );
  }
);

export default SongRequestRow;
