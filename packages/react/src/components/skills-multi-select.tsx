"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useOutsidePress } from "../lib/use-dismiss";
import { useControllable, SearchIcon, ChevronDownIcon, XSmallIcon } from "../lib/select-shared";

export interface SkillsMultiSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Maximum selectable options; extra options disable. */
  max?: number;
  label?: string;
  hint?: string;
  placeholder?: string;
}

const DEMO_SKILLS = ["Product design", "Motion", "TypeScript", "Design systems", "User research", "Prototyping", "Accessibility"];

/** Chip field with a checkbox panel, capped at max selections. Migration of gallery InputFamily SkillsMultiSelect. */
const SkillsMultiSelect = React.forwardRef<HTMLDivElement, SkillsMultiSelectProps>(
  (
    {
      options = DEMO_SKILLS,
      value,
      defaultValue = ["Design systems", "TypeScript"],
      onValueChange,
      max = 4,
      label = "Skills",
      hint,
      placeholder = "Choose skills",
      className,
      ...props
    },
    ref
  ) => {
    const [sel, setSel] = useControllable(value, defaultValue, onValueChange);
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const wrap = React.useRef<HTMLDivElement>(null);
    useOutsidePress(wrap, open, () => setOpen(false));
    const list = options.filter((x) => x.toLowerCase().includes(q.trim().toLowerCase()));
    const toggle = (s: string) => setSel(sel.includes(s) ? sel.filter((x) => x !== s) : sel.length < max ? [...sel, s] : sel);
    return (
      <div ref={ref} className={cn("grid w-full max-w-[340px] gap-2", className)} {...props}>
        <div>
          <span className="text-xs font-semibold text-muted-foreground">{label}</span>
          {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
        </div>
        <div className="relative" ref={wrap}>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => {
              setOpen((o) => !o);
              setQ("");
            }}
            className={cn(
              "flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card px-2 py-1.5 text-left",
              open && "border-primary shadow-[0_0_0_3px_hsl(var(--primary)/0.14)]",
              FOCUS_RING
            )}
          >
            {sel.length === 0 ? <span className="px-1 text-sm text-muted-foreground">{placeholder}&hellip;</span> : null}
            {sel.map((s) => (
              <span key={s} className="flex items-center gap-1 rounded-full bg-muted py-1 pl-3 pr-1 text-xs text-foreground">
                {s}
                <span
                  role="button"
                  aria-label={`Remove ${s}`}
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(s);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      toggle(s);
                    }
                  }}
                  className="grid h-5 w-5 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-border"
                >
                  <XSmallIcon size={10} />
                </span>
              </span>
            ))}
            <ChevronDownIcon size={14} className="ml-auto shrink-0 text-muted-foreground" />
          </button>
          {open ? (
            <div
              role="listbox"
              aria-multiselectable="true"
              aria-label={label}
              className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              <div className="mb-1 flex h-10 items-center gap-2 border-b border-border px-2.5 text-muted-foreground">
                <SearchIcon />
                <input
                  autoFocus
                  value={q}
                  placeholder={`Search ${label.toLowerCase()}`}
                  aria-label={`Search ${label}`}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && list[0]) {
                      e.preventDefault();
                      toggle(list[0]);
                    }
                    if (e.key === "Escape") setOpen(false);
                  }}
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              {list.length === 0 ? <div className="px-2.5 py-3 text-sm text-muted-foreground">No match for &quot;{q}&quot;.</div> : null}
              {list.map((s) => {
                const on = sel.includes(s);
                const full = !on && sel.length >= max;
                return (
                  <button
                    key={s}
                    type="button"
                    role="option"
                    aria-selected={on}
                    disabled={full}
                    onClick={() => toggle(s)}
                    className={cn("flex min-h-10 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-left text-sm", full && "opacity-40", FOCUS_RING)}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-[18px] w-[18px] place-items-center rounded-[5px] border",
                        on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                      )}
                    >
                      {on ? (
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m4 12.5 5 5L20 6.5" />
                        </svg>
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1 break-words text-foreground">{s}</span>
                  </button>
                );
              })}
              <div className="flex items-center justify-between border-t border-border px-2.5 py-2">
                <small role="status" className="text-xs text-muted-foreground">
                  {sel.length} of {max} selected
                </small>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className={cn("rounded-md px-2 py-1 text-xs font-semibold text-foreground hover:bg-muted", FOCUS_RING)}
                >
                  Done
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);
SkillsMultiSelect.displayName = "SkillsMultiSelect";

export { SkillsMultiSelect };
