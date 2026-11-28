"use client";
import "./SearchSelect.css";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Search01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

export type SSOption = { value: string; label: string; hint?: string; lead?: ReactNode };

/** A select with a search box in its panel. Single value only; arrows, Enter and Escape work. */
export function SearchSelect({ options, value, onChange, ariaLabel, placeholder = "Select…", searchPlaceholder = "Search…", className = "", buttonClass = "" }: {
  options: SSOption[]; value: string; onChange: (v: string) => void; ariaLabel: string;
  placeholder?: string; searchPlaceholder?: string; className?: string; buttonClass?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const list = useMemo(() => options.filter((o) => (o.label + " " + (o.hint ?? "")).toLowerCase().includes(q.trim().toLowerCase())), [options, q]);
  const cur = options.find((o) => o.value === value);
  useEffect(() => {
    if (!open) return;
    const h = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [open]);
  const pick = (o: SSOption) => { onChange(o.value); setOpen(false); };
  return (
    <div className={"ss " + className} ref={ref}>
      <button type="button" className={"ss-btn " + buttonClass} aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel}
        onClick={() => { setOpen((o) => !o); setQ(""); setActive(Math.max(0, options.findIndex((o) => o.value === value))); }}>
        <span className={"ss-val" + (cur ? "" : " ss-ph")}>{cur ? <>{cur.lead}{cur.lead ? " " : ""}{cur.label}</> : placeholder}</span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} className="ss-chev" aria-hidden="true" />
      </button>
      {open && (
        <div className="ss-panel">
          <div className="ss-search">
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} aria-hidden="true" />
            <input autoFocus value={q} placeholder={searchPlaceholder} aria-label={"Search " + ariaLabel} role="combobox" aria-expanded="true" aria-controls={id + "-l"} autoComplete="off"
              onChange={(e) => { setQ(e.target.value); setActive(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, list.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                if (e.key === "Enter") { e.preventDefault(); if (list[active]) pick(list[active]); }
                if (e.key === "Escape") setOpen(false);
              }} />
          </div>
          <div className="ss-list" role="listbox" id={id + "-l"} aria-label={ariaLabel}>
            {list.length === 0 && <div className="ss-empty">No match for “{q}”</div>}
            {list.map((o, i) => (
              <button type="button" key={o.value} role="option" aria-selected={o.value === value} data-active={i === active} className="ss-opt"
                onMouseEnter={() => setActive(i)} onClick={() => pick(o)}>
                {o.lead}<span>{o.label}</span>
                {o.value === value ? <span className="ss-tick"><HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2} aria-hidden="true" /></span> : o.hint ? <span className="ss-hint">{o.hint}</span> : null}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Same select, keeps its own value. Takes plain strings as options. */
export function SearchSelectSimple({ items, initial, ariaLabel, searchPlaceholder, onChange }: {
  items: string[]; initial?: string; ariaLabel: string; searchPlaceholder?: string; onChange?: (v: string) => void;
}) {
  const [v, setV] = useState(initial ?? items[0]);
  return <SearchSelect ariaLabel={ariaLabel} searchPlaceholder={searchPlaceholder} value={v} onChange={(x) => { setV(x); onChange?.(x); }} options={items.map((i) => ({ value: i, label: i }))} />;
}
