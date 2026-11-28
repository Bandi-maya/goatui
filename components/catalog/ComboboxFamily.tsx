"use client";
import "./ComboboxFamily.css";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, Tick02Icon, Cancel01Icon, Add01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";

type Item = { value: string; label: string; sub?: string };

const FRAMEWORKS: Item[] = [
  { value: "next", label: "Next.js", sub: "React framework" },
  { value: "astro", label: "Astro", sub: "Content sites" },
  { value: "remix", label: "Remix", sub: "Web standards" },
  { value: "svelte", label: "SvelteKit", sub: "Compiler based" },
  { value: "nuxt", label: "Nuxt", sub: "Vue framework" },
  { value: "solid", label: "SolidStart", sub: "Fine-grained reactivity" },
];

const PEOPLE: Item[] = [
  { value: "an", label: "Anika Rao", sub: "Design" },
  { value: "ri", label: "Rishi Patel", sub: "Engineering" },
  { value: "me", label: "Mei Tanaka", sub: "Product" },
  { value: "jo", label: "Jonas Weber", sub: "Engineering" },
  { value: "su", label: "Sana Qureshi", sub: "Support" },
];

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s]/g, "");

/** Shared combobox engine: filter, active index, keyboard, outside click. */
function useCombo(items: Item[]) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const list = React.useMemo(() => items.filter((i) => norm(i.label).includes(norm(q))), [items, q]);
  React.useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, [open]);
  React.useEffect(() => setActive(0), [q]);
  return { open, setOpen, q, setQ, active, setActive, root, input, list };
}

function Pop({ open, children }: { open: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="cbf-panel" role="listbox"
          initial={reduce ? false : { opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
          transition={{ duration: 0.16, ease: "easeOut" }}>
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark className="cbf-mark">{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

/* v01 */
export function SearchCombobox() {
  const c = useCombo(FRAMEWORKS);
  const [value, setValue] = React.useState<Item | null>(null);
  const pick = (it: Item) => { setValue(it); c.setQ(""); c.setOpen(false); };
  const shown = c.open ? c.q : value?.label ?? "";
  return (
    <div className="cbf" ref={c.root}>
      <label className="cbf-label" htmlFor="cbf1">Framework</label>
      <div className="cbf-field" data-open={c.open}>
        <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} className="cbf-lead" />
        <input id="cbf1" ref={c.input} role="combobox" aria-expanded={c.open} aria-autocomplete="list" autoComplete="off"
          placeholder="Search frameworks" value={shown}
          onFocus={() => c.setOpen(true)}
          onChange={(e) => { c.setQ(e.target.value); c.setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); c.setOpen(true); c.setActive((a) => Math.min(a + 1, c.list.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); c.setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter" && c.open && c.list[c.active]) { e.preventDefault(); pick(c.list[c.active]); }
            else if (e.key === "Escape") c.setOpen(false);
          }} />
        <button type="button" className="cbf-end" aria-label="Toggle list" tabIndex={-1} onClick={() => { c.setOpen(!c.open); c.input.current?.focus(); }}>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
        </button>
      </div>
      <Pop open={c.open}>
        {c.list.length === 0 ? <div className="cbf-empty">No framework matches "{c.q}"</div> : null}
        {c.list.map((it, i) => (
          <div key={it.value} role="option" aria-selected={value?.value === it.value} data-active={i === c.active} className="cbf-opt"
            onMouseEnter={() => c.setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(it)}>
            <span className="cbf-opt-text"><span className="cbf-opt-name"><Highlight text={it.label} q={c.q} /></span><span className="cbf-opt-sub">{it.sub}</span></span>
            {value?.value === it.value ? <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} className="cbf-tick" /> : null}
          </div>
        ))}
      </Pop>
    </div>
  );
}

/* v02 */
export function MultiTagCombobox() {
  const c = useCombo(PEOPLE);
  const [sel, setSel] = React.useState<string[]>(["an"]);
  const toggle = (v: string) => setSel((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));
  return (
    <div className="cbf" ref={c.root}>
      <label className="cbf-label" htmlFor="cbf2">Assignees</label>
      <div className="cbf-field cbf-multi" data-open={c.open} onClick={() => c.input.current?.focus()}>
        {sel.map((v) => {
          const p = PEOPLE.find((x) => x.value === v)!;
          return (
            <span key={v} className="cbf-tag">
              {p.label.split(" ")[0]}
              <button type="button" aria-label={`Remove ${p.label}`} onClick={(e) => { e.stopPropagation(); toggle(v); }}>
                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.6} />
              </button>
            </span>
          );
        })}
        <input id="cbf2" ref={c.input} role="combobox" aria-expanded={c.open} autoComplete="off"
          placeholder={sel.length ? "" : "Add people"} value={c.q}
          onFocus={() => c.setOpen(true)} onChange={(e) => { c.setQ(e.target.value); c.setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !c.q && sel.length) setSel(sel.slice(0, -1));
            else if (e.key === "ArrowDown") { e.preventDefault(); c.setActive((a) => Math.min(a + 1, c.list.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); c.setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter" && c.list[c.active]) { e.preventDefault(); toggle(c.list[c.active].value); c.setQ(""); }
            else if (e.key === "Escape") c.setOpen(false);
          }} />
      </div>
      <Pop open={c.open}>
        {c.list.length === 0 ? <div className="cbf-empty">Nobody found</div> : null}
        {c.list.map((p, i) => {
          const on = sel.includes(p.value);
          return (
            <div key={p.value} role="option" aria-selected={on} data-active={i === c.active} className="cbf-opt"
              onMouseEnter={() => c.setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => { toggle(p.value); c.setQ(""); }}>
              <span className="cbf-avatar">{p.label.split(" ").map((w) => w[0]).join("")}</span>
              <span className="cbf-opt-text"><span className="cbf-opt-name">{p.label}</span><span className="cbf-opt-sub">{p.sub}</span></span>
              <span className="cbf-check" data-on={on}>{on ? <HugeiconsIcon icon={Tick02Icon} size={13} strokeWidth={2.8} /> : null}</span>
            </div>
          );
        })}
      </Pop>
    </div>
  );
}

/* v03 */
export function CreatableCombobox() {
  const [items, setItems] = React.useState<Item[]>([
    { value: "bug", label: "bug" }, { value: "docs", label: "docs" }, { value: "perf", label: "performance" }, { value: "a11y", label: "accessibility" },
  ]);
  const c = useCombo(items);
  const [value, setValue] = React.useState<string>("docs");
  const exact = items.some((i) => norm(i.label) === norm(c.q));
  const canCreate = c.q.trim().length > 0 && !exact;
  const create = () => {
    const label = c.q.trim();
    const it = { value: label.toLowerCase().replace(/\s+/g, "-"), label };
    setItems([...items, it]); setValue(it.value); c.setQ(""); c.setOpen(false);
  };
  const rows = c.list.length + (canCreate ? 1 : 0);
  return (
    <div className="cbf" ref={c.root}>
      <label className="cbf-label" htmlFor="cbf3">Label</label>
      <div className="cbf-field" data-open={c.open}>
        <input id="cbf3" ref={c.input} role="combobox" aria-expanded={c.open} autoComplete="off" placeholder="Pick or type a label"
          value={c.open ? c.q : items.find((i) => i.value === value)?.label ?? ""}
          onFocus={() => c.setOpen(true)} onChange={(e) => { c.setQ(e.target.value); c.setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); c.setActive((a) => Math.min(a + 1, rows - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); c.setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter") {
              e.preventDefault();
              if (c.list[c.active]) { setValue(c.list[c.active].value); c.setQ(""); c.setOpen(false); }
              else if (canCreate) create();
            } else if (e.key === "Escape") c.setOpen(false);
          }} />
      </div>
      <Pop open={c.open}>
        {c.list.map((it, i) => (
          <div key={it.value} role="option" aria-selected={it.value === value} data-active={i === c.active} className="cbf-opt"
            onMouseEnter={() => c.setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => { setValue(it.value); c.setQ(""); c.setOpen(false); }}>
            <span className="cbf-opt-name">{it.label}</span>
            {it.value === value ? <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} className="cbf-tick" /> : null}
          </div>
        ))}
        {canCreate ? (
          <div role="option" aria-selected={false} data-active={c.active === c.list.length} className="cbf-opt cbf-create"
            onMouseEnter={() => c.setActive(c.list.length)} onMouseDown={(e) => e.preventDefault()} onClick={create}>
            <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2.2} />
            <span className="cbf-opt-name">Create "{c.q.trim()}"</span>
          </div>
        ) : null}
      </Pop>
    </div>
  );
}


const COUNTRIES: Item[] = [
  { value: "in", label: "India", sub: "+91" }, { value: "sg", label: "Singapore", sub: "+65" }, { value: "jp", label: "Japan", sub: "+81" },
  { value: "de", label: "Germany", sub: "+49" }, { value: "gb", label: "United Kingdom", sub: "+44" }, { value: "us", label: "United States", sub: "+1" },
  { value: "br", label: "Brazil", sub: "+55" }, { value: "au", label: "Australia", sub: "+61" },
];

/* v04 */
export function PhoneCountryCombobox() {
  const c = useCombo(COUNTRIES);
  const [cur, setCur] = React.useState<Item>(COUNTRIES[0]);
  const [num, setNum] = React.useState("");
  const pick = (it: Item) => { setCur(it); c.setQ(""); c.setOpen(false); };
  return (
    <div className="cbf" ref={c.root}>
      <label className="cbf-label" htmlFor="cbf4">Phone number</label>
      <div className="cbf-field cbf-phone" data-open={c.open}>
        <button type="button" className="cbf-code" aria-haspopup="listbox" aria-expanded={c.open} onClick={() => c.setOpen(!c.open)}>
          <span className="cbf-cc">{cur.value.toUpperCase()}</span>
          <span>{cur.sub}</span>
          <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={2.2} />
        </button>
        <input id="cbf4" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" value={num}
          onChange={(e) => setNum(e.target.value.replace(/[^\d ]/g, ""))} />
      </div>
      <Pop open={c.open}>
        <div className="cbf-search">
          <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={2} />
          <input autoFocus placeholder="Search country" value={c.q} onChange={(e) => c.setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); c.setActive((a) => Math.min(a + 1, c.list.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); c.setActive((a) => Math.max(a - 1, 0)); }
              else if (e.key === "Enter" && c.list[c.active]) { e.preventDefault(); pick(c.list[c.active]); }
              else if (e.key === "Escape") c.setOpen(false);
            }} />
        </div>
        <div className="cbf-scroll">
          {c.list.length === 0 ? <div className="cbf-empty">No country found</div> : null}
          {c.list.map((it, i) => (
            <div key={it.value} role="option" aria-selected={it.value === cur.value} data-active={i === c.active} className="cbf-opt"
              onMouseEnter={() => c.setActive(i)} onClick={() => pick(it)}>
              <span className="cbf-cc">{it.value.toUpperCase()}</span>
              <span className="cbf-opt-name">{it.label}</span>
              <span className="cbf-opt-sub">{it.sub}</span>
            </div>
          ))}
        </div>
      </Pop>
    </div>
  );
}

export const COMBOBOX_FAMILY = [
  { id: "v01", name: "SearchCombobox", Component: SearchCombobox },
  { id: "v02", name: "MultiTagCombobox", Component: MultiTagCombobox },
  { id: "v03", name: "CreatableCombobox", Component: CreatableCombobox },
  { id: "v04", name: "PhoneCountryCombobox", Component: PhoneCountryCombobox },
] as const;
