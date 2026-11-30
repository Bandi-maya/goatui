"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassSearchHeroProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called on Enter. */
  onSearch?: (value: string) => void;
  /** Accessible name. Default "Search". */
  label?: string;
  /** Shortcut hint shown at the end, such as "/". Hidden when empty. */
  shortcut?: string;
  wrapperClassName?: string;
}

/** Large search pill on a glass strip with a clear button. */
export const GlassSearchHero = React.forwardRef<HTMLInputElement, GlassSearchHeroProps>(
  ({ value, defaultValue = "", onValueChange, onSearch, label = "Search", shortcut, wrapperClassName, className, onKeyDown, ...props }, ref) => {
    const [q, setQ] = useControllable(value, defaultValue, onValueChange);
    return (
      <GlassSurface radius={999} material="strip" className={cn("w-full", wrapperClassName)}>
        <div className="flex items-center gap-2 px-4">
          <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" className="size-4.5 shrink-0 text-white/70" style={{ width: 18, height: 18 }}><circle cx="8" cy="8" r="5" /><path d="m12 12 3.5 3.5" /></svg>
          <input
            ref={ref}
            type="search"
            aria-label={label}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { onKeyDown?.(e); if (e.key === "Enter") onSearch?.(q); }}
            className={cn("min-h-12 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden", className)}
            {...props}
          />
          {q ? (
            <button type="button" aria-label="Clear search" onClick={() => setQ("")} className={cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus)}>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="size-3"><path d="M3 3l6 6M9 3 3 9" /></svg>
            </button>
          ) : shortcut ? (
            <kbd aria-hidden="true" className="rounded border border-white/25 px-1.5 text-xs text-white/60">{shortcut}</kbd>
          ) : null}
        </div>
      </GlassSurface>
    );
  }
);
GlassSearchHero.displayName = "GlassSearchHero";
