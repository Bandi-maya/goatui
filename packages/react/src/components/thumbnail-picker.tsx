"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ThumbnailOption { id: string; src: string; alt: string }

export interface ThumbnailPickerProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  options: ThumbnailOption[];
  value: string | null;
  onValueChange: (id: string) => void;
  columns?: number;
}

/** Radio grid of thumbnail frames. Arrow keys move the choice. */
export const ThumbnailPicker = React.forwardRef<HTMLDivElement, ThumbnailPickerProps>(({ options, value, onValueChange, columns = 3, className, label, ...props }, ref) => {
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = options[(i + d + options.length) % options.length];
    onValueChange(n.id);
    (e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="radio"]')[(i + d + options.length) % options.length])?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Thumbnail"} className={cn("box-border grid w-full gap-2", className)} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} {...props}>
      {options.map((o, i) => {
        const on = o.id === value;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} aria-label={o.alt} tabIndex={on || (value === null && i === 0) ? 0 : -1} onClick={() => onValueChange(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("relative box-border aspect-video w-full appearance-none overflow-hidden rounded-lg border-2 bg-muted p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary" : "border-transparent hover:border-border")}>
            <img src={o.src} alt="" className="block size-full object-cover" />
            {on && <span aria-hidden="true" className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-[11px] text-primary-foreground">✓</span>}
          </button>
        );
      })}
    </div>
  );
});
ThumbnailPicker.displayName = "ThumbnailPicker";
