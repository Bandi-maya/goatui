"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, ChevronDownIcon } from "../lib/select-shared";

export interface SwatchOption {
  value: string;
  label: string;
  /** Any CSS color for the swatch. */
  color: string;
  description?: string;
}

export interface SwatchSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: SwatchOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
}

const DEMO_OPTIONS: SwatchOption[] = [
  { value: "warm-film", label: "Warm film", color: "#d97706", description: "Soft amber tones" },
  { value: "cold-steel", label: "Cold steel", color: "#0ea5e9", description: "Blue shadows" },
  { value: "forest", label: "Forest", color: "#16a34a", description: "Deep greens" },
  { value: "mono", label: "Mono", color: "#52525b", description: "Black and white" },
];

/** Listbox whose options lead with a color swatch. Migration of gallery SelectBatchFQ SwatchSelect. */
const SwatchSelect = React.forwardRef<HTMLDivElement, SwatchSelectProps>(
  ({ options = DEMO_OPTIONS, value, defaultValue, onValueChange, label = "Colorway", className, ...props }, ref) => {
    const [current, setCurrent] = useControllable(value, defaultValue ?? options[0]?.value ?? "", onValueChange);
    const sel = Math.max(0, options.findIndex((o) => o.value === current));
    const [open, setOpen] = React.useState(false);
    const [act, setAct] = React.useState(sel);
    const box = React.useRef<HTMLDivElement>(null);
    const id = React.useId();
    const reduce = useReducedMotion();
    useOutsidePress(box, open, () => setOpen(false));
    const pick = (v: string) => {
      setCurrent(v);
      setOpen(false);
    };
    const key = (e: React.KeyboardEvent) => {
      if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        setOpen(true);
        setAct(sel);
        return;
      }
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setAct((a) => (a + 1) % options.length);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setAct((a) => (a - 1 + options.length) % options.length);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (options[act]) pick(options[act].value);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const cur = options[sel];
    return (
      <div ref={ref} className={cn("w-full max-w-[280px]", className)} {...props}>
        <div ref={box} className="relative">
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls={id}
            aria-haspopup="listbox"
            aria-label={label}
            onClick={() => {
              setOpen((v) => !v);
              setAct(sel);
            }}
            onKeyDown={key}
            className={cn(
              "flex min-h-11 w-full items-center gap-3 rounded-xl border border-border bg-card px-3 text-left transition-transform duration-100 active:scale-[0.98]",
              FOCUS_RING
            )}
          >
            <span className="h-5 w-5 shrink-0 rounded-full" style={{ background: cur?.color }} />
            <span className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{cur?.label}</span>
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
              className="text-muted-foreground"
            >
              <ChevronDownIcon size={14} />
            </motion.span>
          </button>
          <AnimatePresence>
            {open ? (
              <motion.ul
                id={id}
                role="listbox"
                aria-label={label}
                initial={reduce ? false : { opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{ transformOrigin: "top" }}
                className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-border bg-card p-1 shadow-lg"
              >
                {options.map((o, k) => (
                  <li
                    key={o.value}
                    role="option"
                    aria-selected={o.value === current}
                    onMouseEnter={() => setAct(k)}
                    onClick={() => pick(o.value)}
                    className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2", k === act && "bg-muted")}
                  >
                    <span className="h-6 w-6 shrink-0 rounded-md" style={{ background: o.color }} />
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="break-words text-sm text-foreground">{o.label}</span>
                      {o.description ? <span className="text-[11px] text-muted-foreground">{o.description}</span> : null}
                    </span>
                    {o.value === current ? (
                      <span className="text-foreground">
                        <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
                        </svg>
                      </span>
                    ) : null}
                  </li>
                ))}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
SwatchSelect.displayName = "SwatchSelect";

export { SwatchSelect };
