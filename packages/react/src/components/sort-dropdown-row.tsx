"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsCheck, DsChevronDown } from "./discovery-shared";

export interface SortOption {
  id: string;
  label: string;
}

export interface SortDropdownRowProps {
  options?: SortOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Text shown before the dropdown, e.g. "128 results". */
  resultSummary?: string;
  label?: string;
  className?: string;
}

const DEFAULT_OPTIONS: SortOption[] = [
  { id: "relevance", label: "Most relevant" },
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "name", label: "Name A-Z" },
];

const SortDropdownRow = React.forwardRef<HTMLDivElement, SortDropdownRowProps>(
  (
    { options = DEFAULT_OPTIONS, value, defaultValue = "relevance", onChange, resultSummary, label = "Sort by", className },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value ?? inner;
    const [open, setOpen] = React.useState(false);
    const rootRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (!open) return;
      const onDown = (e: MouseEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return () => {
        document.removeEventListener("mousedown", onDown);
        document.removeEventListener("keydown", onKey);
      };
    }, [open]);

    const choose = (id: string) => {
      if (value === undefined) setInner(id);
      onChange?.(id);
      setOpen(false);
    };

    const currentLabel = options.find((o) => o.id === current)?.label ?? current;

    return (
      <div ref={ref} className={cn("flex items-center justify-between gap-3", className)}>
        {resultSummary ? <p className="text-xs text-muted-foreground">{resultSummary}</p> : <span />}
        <div ref={rootRef} className="relative">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label={label}
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
          >
            {currentLabel}
            <DsChevronDown width={12} height={12} className="text-muted-foreground" />
          </button>
          {open ? (
            <div role="listbox" aria-label={label} className="absolute right-0 z-40 mt-1 w-44 rounded-lg border border-border bg-popover py-1 shadow-xl">
              {options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="option"
                  aria-selected={o.id === current}
                  onClick={() => choose(o.id)}
                  className="flex w-full items-center justify-between px-3 py-1.5 text-left text-xs text-popover-foreground hover:bg-accent"
                >
                  {o.label}
                  {o.id === current ? <DsCheck width={12} height={12} className="text-primary" /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);
SortDropdownRow.displayName = "SortDropdownRow";
export { SortDropdownRow };
