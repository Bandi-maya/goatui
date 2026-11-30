"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface RecentComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  /** Initial recent entries (most recent first). */
  defaultRecents?: string[];
  /** How many recents to keep. */
  recentLimit?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

const DEMO_OPTIONS = ["Ananya Shah", "Arjun Mehta", "Meera Iyer", "Noor Khan", "Sam Cole", "Rohan Das"];
const DEMO_RECENTS = ["Meera Iyer", "Sam Cole"];

/** Combobox that shows recent picks first and bolds the typed letters in matches. Migration of gallery ComboboxBatchFR RecentCombobox. */
const RecentCombobox = React.forwardRef<HTMLDivElement, RecentComboboxProps>(
  (
    {
      options = DEMO_OPTIONS,
      defaultRecents = DEMO_RECENTS,
      recentLimit = 3,
      value,
      defaultValue = "",
      onValueChange,
      label = "Person",
      placeholder = "Find a person",
      className,
      ...props
    },
    ref
  ) => {
    const [val, setVal] = useControllable(value, defaultValue, onValueChange);
    const [recent, setRecent] = React.useState(defaultRecents);
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState(false);
    const [act, setAct] = React.useState(0);
    const id = React.useId();
    const reduce = useReducedMotion();
    const list = q ? options.filter((x) => x.toLowerCase().includes(q.toLowerCase())) : recent;
    const pick = (n: string) => {
      setVal(n);
      setQ("");
      setOpen(false);
      setRecent((r) => [n, ...r.filter((x) => x !== n)].slice(0, recentLimit));
    };
    const hl = (n: string) => {
      const i = q ? n.toLowerCase().indexOf(q.toLowerCase()) : -1;
      return i < 0 ? (
        n
      ) : (
        <>
          {n.slice(0, i)}
          <b className="font-semibold">{n.slice(i, i + q.length)}</b>
          {n.slice(i + q.length)}
        </>
      );
    };
    return (
      <div ref={ref} className={cn("relative w-full max-w-[300px]", className)} {...props}>
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls={id}
          aria-label={label}
          value={q}
          placeholder={val || placeholder}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            setQ(e.target.value);
            setAct(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setAct((a) => Math.min(list.length - 1, a + 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              setAct((a) => Math.max(0, a - 1));
            }
            if (e.key === "Enter" && list[act]) {
              e.preventDefault();
              pick(list[act]);
            }
            if (e.key === "Escape") setOpen(false);
          }}
          className={cn(
            "min-h-11 w-full rounded-xl border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground",
            FOCUS_RING
          )}
        />
        {open ? (
          <motion.ul
            id={id}
            role="listbox"
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute inset-x-0 top-full z-20 mt-1 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-md"
          >
            {!q ? <li className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-wide text-muted-foreground">Recent</li> : null}
            {list.length === 0 ? <li className="px-3 py-3 text-sm text-muted-foreground">No one found</li> : null}
            {list.map((n, i) => (
              <li
                key={n}
                role="option"
                aria-selected={i === act}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(n);
                }}
                onMouseEnter={() => setAct(i)}
                className={cn("flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-sm text-foreground", i === act && "bg-muted")}
              >
                <span className="break-words">{hl(n)}</span>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </div>
    );
  }
);
RecentCombobox.displayName = "RecentCombobox";

export { RecentCombobox };
