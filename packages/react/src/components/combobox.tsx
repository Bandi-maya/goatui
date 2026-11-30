"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { FIELD, Highlight, ListPanel, norm, optionClass } from "../lib/listbox";

export interface ComboboxOption {
  value: string;
  label: string;
  hint?: string;
  group?: string;
  /** Right-aligned content such as a shortcut hint. */
  trailing?: React.ReactNode;
}

export interface ComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  /** Bold the typed letters inside each match. */
  highlight?: boolean;
  /** Offer "Create ..." when the text matches nothing exactly. Pair with onCreate. */
  creatable?: boolean;
  onCreate?: (label: string) => void;
  /** Option values shown first when the field is empty. */
  recent?: readonly string[];
  /** Fade in the rest of the best prefix match; Tab or ArrowRight accepts. */
  ghost?: boolean;
  /** Clear the field after a pick, for command palettes. */
  clearOnSelect?: boolean;
}

/** Type-to-filter select. Supports groups, highlight, creation, recents, ghost text and command-style use. */
const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(
  (
    { options, value, defaultValue = null, onValueChange, label, placeholder = "Search", emptyText = "No matches", highlight = false, creatable = false, onCreate, recent, ghost = false, clearOnSelect = false, className, ...props },
    ref
  ) => {
    const id = React.useId();
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const current = value !== undefined ? value : inner;
    const sel = options.find((o) => o.value === current);
    const [open, setOpen] = React.useState(false);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);

    const list = React.useMemo(() => {
      if (!q.trim()) {
        if (recent?.length) return recent.map((v) => options.find((o) => o.value === v)).filter((o): o is ComboboxOption => !!o);
        return options;
      }
      return options.filter((o) => norm(`${o.group ?? ""} ${o.label}`).includes(norm(q)));
    }, [options, q, recent]);
    const exact = options.some((o) => norm(o.label) === norm(q));
    const canCreate = creatable && q.trim().length > 0 && !exact;
    const rows = list.length + (canCreate ? 1 : 0);
    React.useEffect(() => setActive(0), [q]);
    const close = React.useCallback(() => {
      setOpen(false);
      setQ("");
    }, []);
    useOutsidePress(root, open, close);

    const ghostText = ghost && q ? options.find((o) => o.label.toLowerCase().startsWith(q.toLowerCase()))?.label : undefined;

    const pick = (o: ComboboxOption) => {
      if (value === undefined) setInner(o.value);
      onValueChange?.(o.value);
      setQ("");
      setOpen(false);
    };
    const create = () => {
      onCreate?.(q.trim());
      setQ("");
      setOpen(false);
    };
    const shown = open ? q : clearOnSelect ? "" : sel?.label ?? "";

    return (
      <div ref={root} className={cn("relative w-full max-w-xs", className)} {...props}>
        {label ? (
          <label htmlFor={`${id}-i`} className="mb-1.5 block text-xs font-medium text-muted-foreground">
            {label}
          </label>
        ) : null}
        <div className="relative">
          {ghostText && ghostText.toLowerCase() !== q.toLowerCase() ? (
            <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center px-3 text-sm">
              <span className="invisible whitespace-pre">{q}</span>
              <span className="text-muted-foreground/60">{ghostText.slice(q.length)}</span>
            </div>
          ) : null}
          <input
            id={`${id}-i`}
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-p`}
            aria-autocomplete={ghost ? "both" : "list"}
            aria-activedescendant={open && active < list.length ? `${id}-o${active}` : undefined}
            autoComplete="off"
            placeholder={placeholder}
            value={shown}
            className={cn(FIELD, ghost && "bg-transparent")}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setOpen(true);
                setActive((a) => Math.min(a + 1, rows - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if ((e.key === "Tab" || e.key === "ArrowRight") && ghostText && ghostText.toLowerCase() !== q.toLowerCase()) {
                e.preventDefault();
                setQ(ghostText);
              } else if (e.key === "Enter" && open) {
                e.preventDefault();
                if (list[active]) pick(list[active]);
                else if (canCreate) create();
              } else if (e.key === "Escape") close();
            }}
          />
        </div>
        <ListPanel open={open} id={`${id}-p`}>
          {!q && recent?.length && list.length ? <div className="px-3 pb-1 pt-2 text-[11px] uppercase tracking-wide text-muted-foreground">Recent</div> : null}
          {list.length === 0 && !canCreate ? <div className="px-3 py-3 text-center text-xs text-muted-foreground">{emptyText}</div> : null}
          {list.map((o, i) => (
            <React.Fragment key={o.value}>
              {o.group && !(!q && recent?.length) && list[i - 1]?.group !== o.group ? (
                <div className="px-2 pb-0.5 pt-2 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{o.group}</div>
              ) : null}
              <div
                id={`${id}-o${i}`}
                role="option"
                aria-selected={o.value === current}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(o)}
                className={optionClass(i === active)}
              >
                <span className="flex flex-1 flex-col leading-tight">
                  <span className="text-sm text-foreground">{highlight ? <Highlight text={o.label} q={q} /> : o.label}</span>
                  {o.hint ? <span className="text-[11px] text-muted-foreground">{o.hint}</span> : null}
                </span>
                {o.trailing ? <span className="text-[10px] text-muted-foreground">{o.trailing}</span> : null}
                {o.value === current && !o.trailing ? (
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden>
                    <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
                  </svg>
                ) : null}
              </div>
            </React.Fragment>
          ))}
          {canCreate ? (
            <div role="option" aria-selected={false} onMouseEnter={() => setActive(list.length)} onClick={create} className={cn(optionClass(active === list.length), "text-primary")}>
              <span aria-hidden>+</span>
              <span className="text-sm">Create &ldquo;{q.trim()}&rdquo;</span>
            </div>
          ) : null}
        </ListPanel>
      </div>
    );
  }
);
Combobox.displayName = "Combobox";

export { Combobox };
