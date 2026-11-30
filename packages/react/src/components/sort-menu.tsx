"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ChevronDownIcon, TickIcon, useControllable } from "../lib/select-shared";
import { useOutsidePress } from "../lib/use-dismiss";
import { ArrowLeftIcon, ArrowRightIcon } from "../lib/date-shared";

export interface SortOption {
  id: string;
  label: string;
}

export interface SortMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options?: SortOption[];
  value?: string;
  defaultValue?: string;
  direction?: "asc" | "desc";
  defaultDirection?: "asc" | "desc";
  onChange?: (value: string, direction: "asc" | "desc") => void;
  label?: string;
}

/** Sort dropdown: option list plus ascending/descending toggle. */
export const SortMenu = React.forwardRef<HTMLDivElement, SortMenuProps>(function SortMenu(
  { className, options = [], value, defaultValue, direction, defaultDirection = "asc", onChange, label = "Sort", ...props }, ref
) {
  const [val, setVal] = useControllable<string | undefined>(value, defaultValue, undefined);
  const [dir, setDir] = useControllable<"asc" | "desc">(direction, defaultDirection, undefined);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  useOutsidePress(rootRef, open, () => setOpen(false));

  const commit = (v: string | undefined, d: "asc" | "desc") => {
    setVal(v);
    setDir(d);
    if (v !== undefined) onChange?.(v, d);
  };

  const current = options.find((o) => o.id === val);

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={cn("relative inline-flex", className)}
      {...props}
    >
      <div className="flex overflow-hidden rounded-lg border border-border">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn("flex min-h-9 items-center gap-1.5 bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}
        >
          {label}{current && <>: <span className="text-muted-foreground">{current.label}</span></>}
          <ChevronDownIcon className={cn("size-3.5 text-muted-foreground transition-transform duration-150", open && "rotate-180")} />
        </button>
        <button
          type="button"
          aria-label={dir === "asc" ? "Ascending, switch to descending" : "Descending, switch to ascending"}
          onClick={() => commit(val, dir === "asc" ? "desc" : "asc")}
          className={cn("grid min-h-9 w-9 place-items-center border-s border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", FOCUS_RING)}
        >
          {dir === "asc" ? <ArrowRightIcon className="size-3.5 rotate-90" /> : <ArrowLeftIcon className="size-3.5 rotate-90" />}
        </button>
      </div>
      {open && (
        <ul role="listbox" aria-label="Sort options" className="absolute end-0 top-full z-20 mt-1 w-48 overflow-hidden rounded-lg border border-border bg-popover py-1 shadow-md">
          {options.map((o) => {
            const on = o.id === val;
            return (
              <li key={o.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={on}
                  onClick={() => { commit(o.id, dir); setOpen(false); }}
                  className={cn("flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm transition-colors", FOCUS_RING, on ? "font-medium text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
                >
                  {o.label}
                  {on && <TickIcon className="size-3.5 text-primary" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
