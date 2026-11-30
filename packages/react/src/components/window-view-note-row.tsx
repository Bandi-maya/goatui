"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WindowView {
  room: string;
  view: string;
}

/** What you see from the windows, room by room. */
export interface WindowViewNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  views?: WindowView[];
}

const DEFAULT_VIEWS: WindowView[] = [
  { room: "Kitchen", view: "over the garden to the church spire" },
  { room: "Main bedroom", view: "rooftops, then hills on a clear day" },
  { room: "Study", view: "the cherry tree on the front green" },
];

export const WindowViewNoteRow = React.forwardRef<HTMLDivElement, WindowViewNoteRowProps>(
  function WindowViewNoteRow({ className, views = DEFAULT_VIEWS, ...props }, ref) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">From the windows</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {views.map((item) => (
            <button
              key={item.room}
              type="button"
              aria-pressed={picked === item.room}
              onClick={() => setPicked(item.room)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === item.room ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {item.room}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${picked}: ${views.find((item) => item.room === picked)?.view}.`
            : "Pick a room to see what its window looks out on."}
        </p>
      </div>
    );
  }
);

export default WindowViewNoteRow;
