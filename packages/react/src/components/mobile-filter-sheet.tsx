"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface FilterSheetFacet {
  id: string;
  label: string;
  options: string[];
}

export interface MobileFilterSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  facets?: FilterSheetFacet[];
  appliedCount?: number;
  onToggleOption?: (facetId: string, option: string, selected: boolean) => void;
  onApply?: () => void;
  onClose?: () => void;
}

const DEFAULT_FACETS: FilterSheetFacet[] = [
  { id: "f-brand", label: "Brand", options: ["Aloe & Co", "Northern", "Khadi Works"] },
  { id: "f-size", label: "Size", options: ["S", "M", "L", "XL"] },
  { id: "f-color", label: "Colour", options: ["Ivory", "Olive", "Charcoal"] },
];

const MobileFilterSheet = React.forwardRef<HTMLDivElement, MobileFilterSheetProps>(
  (
    {
      className,
      facets = DEFAULT_FACETS,
      appliedCount = 2,
      onToggleOption,
      onApply,
      onClose,
      ...props
    },
    ref
  ) => {
    const [selected, setSelected] = React.useState<Record<string, boolean>>({});
    const toggle = (facetId: string, option: string) => {
      const key = `${facetId}:${option}`;
      const next = !selected[key];
      setSelected((s) => ({ ...s, [key]: next }));
      onToggleOption?.(facetId, option, next);
    };
    return (
      <div
        ref={ref}
        role="dialog"
        aria-label="Filters"
        className={cn(
          "w-full max-w-full rounded-t-xl border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mx-auto h-1 w-9 rounded-full bg-border" aria-hidden />
        <div className="mt-2 flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Filters</h3>
          <button
            type="button"
            aria-label="Close filters"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <XIcon className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <div className="mt-2 max-h-64 space-y-4 overflow-y-auto">
          {facets.map((f) => (
            <fieldset key={f.id}>
              <legend className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {f.label}
              </legend>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {f.options.map((o) => {
                  const on = !!selected[`${f.id}:${o}`];
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(f.id, o)}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs transition-colors",
                        on
                          ? "border-primary bg-primary/10 font-medium text-primary"
                          : "border-border text-foreground hover:bg-muted"
                      )}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <button
          type="button"
          onClick={onApply}
          className="mt-4 w-full rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Show {appliedCount > 0 ? `${appliedCount} results` : "results"}
        </button>
      </div>
    );
  }
);
MobileFilterSheet.displayName = "MobileFilterSheet";

export { MobileFilterSheet };
