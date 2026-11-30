"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface SegmentedTagOption {
  label: string;
  /** Value shown under the group when this option is active. */
  value?: string | number;
}

export interface SegmentedTagsProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange" | "value"> {
  /** Options, in order. */
  options: SegmentedTagOption[];
  /** Zero-based active index. */
  value: number;
  /** Called with the new index. */
  onValueChange?: (index: number) => void;
  /** Group label. */
  label?: string;
  /** Unit shown after the value. */
  unit?: string;
}

/** Tag-style segmented control with a sliding pill and an animated readout. */
export const SegmentedTags = React.forwardRef<HTMLDivElement, SegmentedTagsProps>(
  ({ options, value, onValueChange, label = "Options", unit, className, ...props }, ref) => {
    const uid = React.useId();
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const onKey = (e: React.KeyboardEvent) => {
      let n = value;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (value + 1) % options.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (value + options.length - 1) % options.length;
      else return;
      e.preventDefault();
      onValueChange?.(n);
      refs.current[n]?.focus();
    };
    const current = options[value];
    return (
      <div ref={ref} className={cn("inline-grid gap-2", className)} {...props}>
        <div className="inline-flex gap-1 rounded-full border border-border bg-card p-1" role="radiogroup" aria-label={label} onKeyDown={onKey}>
          {options.map((o, i) => (
            <button
              key={o.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={value === i}
              tabIndex={value === i ? 0 : -1}
              className={cn(
                "relative appearance-none rounded-full border-0 bg-transparent px-3.5 py-1 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                value === i ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => onValueChange?.(i)}
            >
              {value === i && <motion.span layoutId={`${uid}-pill`} className="absolute inset-0 rounded-full bg-primary" transition={springSoft} />}
              <span className="relative z-10">{o.label}</span>
            </button>
          ))}
        </div>
        {current?.value !== undefined && (
          <div className="flex items-baseline justify-center gap-1.5" aria-live="polite">
            <span className="relative inline-grid h-6 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.b key={value} className="text-lg font-extrabold tabular-nums text-foreground" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={springSoft}>
                  {typeof current.value === "number" ? current.value.toLocaleString("en-US") : current.value}
                </motion.b>
              </AnimatePresence>
            </span>
            {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
          </div>
        )}
      </div>
    );
  }
);
SegmentedTags.displayName = "SegmentedTags";
