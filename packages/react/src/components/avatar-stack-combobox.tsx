"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, InitialsAvatar } from "../lib/select-shared";

export interface AvatarStackComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  people?: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
}

const DEMO_PEOPLE = ["Aarav Rao", "Meera Iyer", "Sam Cole", "Noor Khan", "Ivy Chen"];

/** Multi-person combobox: an overlapping avatar stack grows as people are added. Migration of gallery ComboboxBatchFQ AssigneeCombobox. */
const AvatarStackCombobox = React.forwardRef<HTMLDivElement, AvatarStackComboboxProps>(
  ({ people = DEMO_PEOPLE, value, defaultValue = ["Meera Iyer"], onValueChange, placeholder = "Assign to", className, ...props }, ref) => {
    const [sel, setSel] = useControllable(value, defaultValue, onValueChange);
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState(false);
    const root = React.useRef<HTMLDivElement>(null);
    const id = React.useId();
    const reduce = useReducedMotion();
    useOutsidePress(root, open, () => setOpen(false));
    const shown = people.filter((p) => p.toLowerCase().includes(q.toLowerCase()));
    return (
      <div ref={ref} className={cn("relative w-full max-w-[320px]", className)} {...props}>
        <div ref={root} className="contents">
          <div className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-2 focus-within:ring-2 focus-within:ring-ring">
            <div className="flex -space-x-2" aria-label={`${sel.length} assigned`}>
              {sel.map((s) => (
                <InitialsAvatar key={s} name={s} size={32} className="grid place-items-center rounded-full border-2 border-card bg-muted text-[11px] font-semibold text-foreground" />
              ))}
            </div>
            <input
              role="combobox"
              aria-expanded={open}
              aria-controls={id}
              aria-label={placeholder}
              value={q}
              placeholder={sel.length ? "Add\u2026" : `${placeholder}\u2026`}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !q) setSel(sel.slice(0, -1));
                if (e.key === "Escape") setOpen(false);
              }}
              className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
          <AnimatePresence>
            {open ? (
              <motion.ul
                id={id}
                role="listbox"
                aria-multiselectable
                initial={reduce ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
              >
                {shown.length === 0 ? <li className="px-3 py-3 text-sm text-muted-foreground">Nobody found</li> : null}
                {shown.map((p) => {
                  const on = sel.includes(p);
                  return (
                    <li
                      key={p}
                      role="option"
                      aria-selected={on}
                      onClick={() => setSel(on ? sel.filter((x) => x !== p) : [...sel, p])}
                      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 hover:bg-muted"
                    >
                      <InitialsAvatar name={p} size={28} />
                      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{p}</span>
                      <span
                        className={cn(
                          "grid h-5 w-5 place-items-center rounded-full border text-[10px]",
                          on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                        )}
                      >
                        {on ? "\u2713" : ""}
                      </span>
                    </li>
                  );
                })}
              </motion.ul>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);
AvatarStackCombobox.displayName = "AvatarStackCombobox";

export { AvatarStackCombobox };
