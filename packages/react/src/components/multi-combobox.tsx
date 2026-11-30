"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { ListPanel, norm, optionClass } from "../lib/listbox";

export interface MultiComboboxOption {
  value: string;
  label: string;
  hint?: string;
}

export interface MultiComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly MultiComboboxOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  /** "tags" shows removable chips; "avatars" shows an overlapping initials stack. */
  display?: "tags" | "avatars";
}

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/** Pick several options. Backspace on an empty field removes the last one. */
const MultiCombobox = React.forwardRef<HTMLDivElement, MultiComboboxProps>(
  ({ options, value, defaultValue = [], onValueChange, label, placeholder = "Add", emptyText = "Nobody found", display = "tags", className, ...props }, ref) => {
    const id = React.useId();
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const input = React.useRef<HTMLInputElement>(null);
    const [inner, setInner] = React.useState<string[]>(defaultValue);
    const sel = value ?? inner;
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const list = React.useMemo(() => options.filter((o) => norm(o.label).includes(norm(q))), [options, q]);
    React.useEffect(() => setActive(0), [q]);
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    const commit = (next: string[]) => {
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const toggle = (v: string) => commit(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]);
    const byValue = (v: string) => options.find((o) => o.value === v);

    return (
      <div ref={root} className={cn("relative w-full max-w-xs", className)} {...props}>
        {label ? (
          <label htmlFor={`${id}-i`} className="mb-1.5 block text-xs font-medium text-muted-foreground">
            {label}
          </label>
        ) : null}
        <div
          onClick={() => input.current?.focus()}
          className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card p-1.5 focus-within:ring-2 focus-within:ring-ring"
        >
          {display === "avatars" ? (
            <div className="flex -space-x-2" aria-label={`${sel.length} selected`}>
              {sel.map((v) => (
                <span key={v} title={byValue(v)?.label} className="grid size-8 place-items-center rounded-full border-2 border-card bg-primary text-[11px] font-semibold text-primary-foreground">
                  {initials(byValue(v)?.label ?? v)}
                </span>
              ))}
            </div>
          ) : (
            sel.map((v) => (
              <span key={v} className="flex items-center gap-1 rounded-full bg-muted py-1 pl-3 pr-1 text-xs text-foreground">
                {byValue(v)?.label.split(" ")[0] ?? v}
                <button
                  type="button"
                  aria-label={`Remove ${byValue(v)?.label ?? v}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(v);
                  }}
                  className="grid size-5 place-items-center rounded-full hover:bg-border"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" fill="none" aria-hidden>
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </span>
            ))
          )}
          <input
            id={`${id}-i`}
            ref={input}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-p`}
            autoComplete="off"
            placeholder={sel.length ? "" : placeholder}
            value={q}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !q && sel.length) commit(sel.slice(0, -1));
              else if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, list.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && list[active]) {
                e.preventDefault();
                toggle(list[active].value);
                setQ("");
              } else if (e.key === "Escape") close();
            }}
            className="min-h-8 min-w-16 flex-1 bg-transparent px-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        <ListPanel open={open} id={`${id}-p`} multi>
          {list.length === 0 ? <div className="px-3 py-3 text-center text-xs text-muted-foreground">{emptyText}</div> : null}
          {list.map((o, i) => {
            const on = sel.includes(o.value);
            return (
              <div
                key={o.value}
                role="option"
                aria-selected={on}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  toggle(o.value);
                  setQ("");
                }}
                className={optionClass(i === active)}
              >
                <span className="grid size-7 place-items-center rounded-full bg-muted text-[11px] font-semibold text-foreground">{initials(o.label)}</span>
                <span className="flex flex-1 flex-col leading-tight">
                  <span className="text-sm text-foreground">{o.label}</span>
                  {o.hint ? <span className="text-[11px] text-muted-foreground">{o.hint}</span> : null}
                </span>
                <span className={cn("grid size-5 place-items-center rounded-full border text-[10px]", on ? "border-transparent bg-primary text-primary-foreground" : "border-input")}>{on ? "\u2713" : ""}</span>
              </div>
            );
          })}
        </ListPanel>
      </div>
    );
  }
);
MultiCombobox.displayName = "MultiCombobox";

export { MultiCombobox };
