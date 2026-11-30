"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The changeover cues. */
export interface ProjectionboothCueRowProps extends React.HTMLAttributes<HTMLDivElement> {
  note?: string;
}

export const ProjectionboothCueRow = React.forwardRef<HTMLDivElement, ProjectionboothCueRowProps>(
  function ProjectionboothCueRow(
    { className, note = 'the changeover cues flash in the top right of the frame; the desk checks both dots are on the print before the show', ...props },
    ref
  ) {
    const [done, setDone] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">The changeover cues</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            top right of frame
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          {note.charAt(0).toUpperCase() + note.slice(1)}.
        </p>
        <button
          type="button"
          aria-pressed={done}
          onClick={() => setDone((v) => !v)}
          className={cn(
            "mt-3 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            done ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {done ? 'Checked' : 'Mark them checked'}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {done
            ? 'Checked; the dots are there and the changeover will land clean.'
            : 'A missed dot is a black screen mid-film.'}
        </p>
      </div>
    );
  }
);

export default ProjectionboothCueRow;
