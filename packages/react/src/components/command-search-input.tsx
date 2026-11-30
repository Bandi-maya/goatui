"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SearchIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";
import { Kbd } from "./kbd";

export interface CommandSearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  /** Called when the global shortcut focuses the input. */
  onFocusShortcut?: () => void;
  /** Shortcut label keys, e.g. ["⌘","K"]. */
  shortcut?: string[];
  onQueryChange?: (query: string) => void;
}

/** Search input with a keyboard shortcut hint; the shortcut focuses it from anywhere. */
export const CommandSearchInput = React.forwardRef<HTMLInputElement, CommandSearchInputProps>(function CommandSearchInput(
  { className, onFocusShortcut, shortcut = ["⌘", "K"], onQueryChange, placeholder = "Search...", ...props }, ref
) {
  const innerRef = React.useRef<HTMLInputElement | null>(null);
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        innerRef.current?.focus();
        onFocusShortcut?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onFocusShortcut]);

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
        <SearchIcon className="size-4" />
      </div>
      <input
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        type="text"
        onChange={(e) => onQueryChange?.(e.target.value)}
        placeholder={placeholder}
        className={cn("h-10 w-full rounded-[10px] border border-border bg-muted/50 ps-10 pe-16 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING, className)}
        {...props}
      />
      <div className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-0.5" aria-hidden>
        {shortcut.map((k) => <Kbd key={k}>{k}</Kbd>)}
      </div>
    </div>
  );
});
