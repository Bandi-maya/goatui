"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CommandInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onChange"> {
  value?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (command: string) => void;
  /** Previous commands, oldest first; ArrowUp/ArrowDown walk them. */
  history?: string[];
  prompt?: string;
  placeholder?: string;
}

/** Command input line with ArrowUp/ArrowDown history navigation. */
export const CommandInput = React.forwardRef<HTMLDivElement, CommandInputProps>(function CommandInput(
  { className, value, onValueChange, onSubmit, history = [], prompt = "$", placeholder = "Type a command", ...props }, ref
) {
  const [draft, setDraft] = React.useState<string | null>(null);
  const shown = draft ?? value ?? "";
  const set = (v: string) => {
    setDraft(v);
    onValueChange?.(v);
  };
  const [idx, setIdx] = React.useState(history.length);
  React.useEffect(() => setIdx(history.length), [history.length]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      const next = Math.max(0, idx - 1);
      setIdx(next);
      set(history[next]);
    } else if (e.key === "ArrowDown") {
      if (history.length === 0) return;
      e.preventDefault();
      const next = Math.min(history.length, idx + 1);
      setIdx(next);
      set(next === history.length ? "" : history[next]);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (shown.trim()) onSubmit?.(shown);
      set("");
      setIdx(history.length);
    }
  };

  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-lg border border-border bg-sidebar px-3 py-2 font-mono text-sm text-sidebar-foreground", className)} {...props}>
      <span aria-hidden="true" className="shrink-0 select-none text-success">
        {prompt}
      </span>
      <input
        aria-label="Command"
        value={shown}
        onChange={(e) => {
          set(e.target.value);
          setIdx(history.length);
        }}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        className={cn("w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/60", FOCUS_RING)}
      />
    </div>
  );
});
