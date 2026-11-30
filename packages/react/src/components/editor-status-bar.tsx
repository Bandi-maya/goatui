"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export type SaveState = "saved" | "saving" | "unsaved";

export interface EditorStatusBarProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Word count. */
  words: number;
  /** Character count. */
  chars: number;
  /** Save state. */
  save: SaveState;
  /** Words per minute for the reading time. */
  wpm?: number;
}

const SAVE: Record<SaveState, { text: string; dot: string }> = {
  saved: { text: "Saved", dot: "bg-success" },
  saving: { text: "Saving", dot: "bg-warning animate-pulse motion-reduce:animate-none" },
  unsaved: { text: "Unsaved changes", dot: "bg-muted-foreground" },
};

/** Editor footer with word count, reading time and save state. */
export const EditorStatusBar = React.forwardRef<HTMLDivElement, EditorStatusBarProps>(
  ({ words, chars, save, wpm = 200, className, ...props }, ref) => {
    const mins = Math.max(1, Math.round(words / wpm));
    return (
      <div ref={ref} className={cn("flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground tabular-nums", className)} {...props}>
        <span>
          {words.toLocaleString("en-US")} words · {chars.toLocaleString("en-US")} chars · {mins} min read
        </span>
        <span role="status" className="inline-flex items-center gap-1.5">
          <i aria-hidden="true" className={cn("size-1.5 rounded-full", SAVE[save].dot)} />
          {SAVE[save].text}
        </span>
      </div>
    );
  }
);
EditorStatusBar.displayName = "EditorStatusBar";
