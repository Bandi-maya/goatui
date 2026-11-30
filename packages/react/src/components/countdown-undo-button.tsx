"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CountdownUndoButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Runs after the countdown ends without an undo. */
  onCommit?: () => void;
  /** Runs when the user presses undo during the countdown. */
  onUndo?: () => void;
  /** Countdown length in seconds. */
  seconds?: number;
  undoLabel?: React.ReactNode;
  doneLabel?: React.ReactNode;
}

/** The action only commits after a short countdown, and the same button becomes Undo until then. */
const CountdownUndoButton = React.forwardRef<HTMLButtonElement, CountdownUndoButtonProps>(
  ({ onCommit, onUndo, seconds = 5, undoLabel = "Undo", doneLabel = "Done", children, className, ...props }, ref) => {
    const [left, setLeft] = React.useState<number | null>(null);
    const [done, setDone] = React.useState(false);
    const commit = React.useRef(onCommit);
    commit.current = onCommit;
    React.useEffect(() => {
      if (left === null) return;
      if (left <= 0) {
        setLeft(null);
        setDone(true);
        commit.current?.();
        return;
      }
      const t = setTimeout(() => setLeft(left - 1), 1000);
      return () => clearTimeout(t);
    }, [left]);
    const counting = left !== null;
    return (
      <button
        ref={ref}
        type="button"
        disabled={done}
        aria-live="polite"
        onClick={() => {
          if (counting) {
            setLeft(null);
            onUndo?.();
          } else setLeft(seconds);
        }}
        className={cn(
          "inline-flex min-h-11 min-w-36 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60",
          counting ? "border border-border bg-card text-foreground" : "bg-primary text-primary-foreground",
          className
        )}
        {...props}
      >
        {counting ? (
          <>
            {undoLabel}
            <span className="tabular-nums text-muted-foreground">{left}s</span>
          </>
        ) : done ? (
          doneLabel
        ) : (
          children
        )}
      </button>
    );
  }
);
CountdownUndoButton.displayName = "CountdownUndoButton";
export { CountdownUndoButton };
