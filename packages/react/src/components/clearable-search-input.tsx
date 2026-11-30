"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface ClearableSearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called on Enter. */
  onSearch?: (value: string) => void;
}

/** Search field with an icon, a clear button that appears with text, and Escape to clear. */
const ClearableSearchInput = React.forwardRef<HTMLInputElement, ClearableSearchInputProps>(({ value, defaultValue = "", onValueChange, onSearch, className, onKeyDown, ...props }, ref) => {
  const local = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLInputElement);
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = (t: string) => {
    if (value === undefined) setInner(t);
    onValueChange?.(t);
  };
  return (
    <div className={cn("relative w-full max-w-sm", className)}>
      <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="9" cy="9" r="5.5" />
        <path d="m13.5 13.5 3.5 3.5" />
      </svg>
      <input
        ref={local}
        type="search"
        role="searchbox"
        enterKeyHint="search"
        value={v}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === "Enter") onSearch?.(v);
          if (e.key === "Escape" && v) {
            e.preventDefault();
            set("");
          }
        }}
        className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-11 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:appearance-none"
        {...props}
      />
      {v && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            set("");
            local.current?.focus();
          }}
          className="absolute right-0.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="size-4" />
        </button>
      )}
    </div>
  );
});
ClearableSearchInput.displayName = "ClearableSearchInput";
export { ClearableSearchInput };
