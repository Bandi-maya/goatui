"use client";
import "./SelectFamily.css";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Tick02Icon,
  Globe02Icon,
  LockIcon,
  UserGroupIcon,
  Sun03Icon,
  Moon02Icon,
  ComputerIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

type Opt = { value: string; label: string; hint?: string; icon?: any; group?: string };

/** Shared listbox behaviour: open state, keyboard nav, outside click, Escape. */
function useListbox(options: Opt[], initial: string | null) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<string | null>(initial);
  const [active, setActive] = React.useState(0);
  const [q, setQ] = React.useState("");
  const root = React.useRef<HTMLDivElement>(null);
  const list = React.useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? options.filter((o) => o.label.toLowerCase().includes(n)) : options;
  }, [options, q]);
  React.useEffect(() => setActive(0), [q]);
  React.useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, [open]);
  const pick = (v: string) => { setValue(v); setOpen(false); setQ(""); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); setQ(""); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) { setOpen(true); setActive(Math.max(0, options.findIndex((o) => o.value === value))); return; }
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : list.length - 1)) % Math.max(list.length, 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) { if (list[active]) pick(list[active].value); } else { setOpen(true); setActive(Math.max(0, options.findIndex((o) => o.value === value))); }
    }
  };
  return { open, setOpen, value, pick, active, setActive, root, onKey, q, setQ, list };
}

function Panel({ open, children }: { open: boolean; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="sf-panel" role="listbox"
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

function SearchBox({ s, label }: { s: ReturnType<typeof useListbox>; label: string }) {
  return (
    <div className="sf-search">
      <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={2} />
      <input autoFocus aria-label={`Search ${label}`} placeholder={`Search ${label}`} value={s.q} onChange={(e) => s.setQ(e.target.value)} onKeyDown={s.onKey} />
    </div>
  );
}

const Empty = ({ q }: { q: string }) => <div className="sf-empty">Nothing matches "{q}"</div>;

const Chevron = ({ open }: { open: boolean }) => (
  <span className="sf-chev" data-open={open}><HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} /></span>
);

const ROLES: Opt[] = [
  { value: "owner", label: "Owner", hint: "Full access" },
  { value: "admin", label: "Admin", hint: "Manage members" },
  { value: "editor", label: "Editor", hint: "Edit content" },
  { value: "viewer", label: "Viewer", hint: "Read only" },
];

/* v01 */
export function BasicSelect() {
  const s = useListbox(ROLES, "editor");
  const cur = ROLES.find((o) => o.value === s.value);
  return (
    <div className="sf" ref={s.root}>
      <span className="sf-label" id="sf1">Role</span>
      <button type="button" className="sf-trigger" aria-haspopup="listbox" aria-expanded={s.open} aria-labelledby="sf1"
        onClick={() => s.setOpen(!s.open)} onKeyDown={s.onKey}>
        <span className="sf-value">{cur ? cur.label : "Choose a role"}</span>
        <Chevron open={s.open} />
      </button>
      <Panel open={s.open}>
        <SearchBox s={s} label="roles" />
        {s.list.length === 0 ? <Empty q={s.q} /> : null}
        {s.list.map((o, i) => (
          <div key={o.value} role="option" aria-selected={o.value === s.value} data-active={i === s.active}
            className="sf-opt" onMouseEnter={() => s.setActive(i)} onClick={() => s.pick(o.value)}>
            <span className="sf-opt-text"><span className="sf-opt-name">{o.label}</span><span className="sf-opt-hint">{o.hint}</span></span>
            {o.value === s.value ? <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} /> : null}
          </div>
        ))}
      </Panel>
    </div>
  );
}

const VIS: Opt[] = [
  { value: "public", label: "Public", hint: "Anyone on the internet", icon: Globe02Icon },
  { value: "team", label: "Team", hint: "Only people in your workspace", icon: UserGroupIcon },
  { value: "private", label: "Private", hint: "Only you", icon: LockIcon },
];

/* v02 */
export function IconSelect() {
  const s = useListbox(VIS, "team");
  const cur = VIS.find((o) => o.value === s.value)!;
  return (
    <div className="sf" ref={s.root}>
      <span className="sf-label" id="sf2">Visibility</span>
      <button type="button" className="sf-trigger" aria-haspopup="listbox" aria-expanded={s.open} aria-labelledby="sf2"
        onClick={() => s.setOpen(!s.open)} onKeyDown={s.onKey}>
        <span className="sf-ico"><HugeiconsIcon icon={cur.icon} size={16} strokeWidth={1.9} /></span>
        <span className="sf-value">{cur.label}</span>
        <Chevron open={s.open} />
      </button>
      <Panel open={s.open}>
        <SearchBox s={s} label="visibility" />
        {s.list.length === 0 ? <Empty q={s.q} /> : null}
        {s.list.map((o, i) => (
          <div key={o.value} role="option" aria-selected={o.value === s.value} data-active={i === s.active}
            className="sf-opt" onMouseEnter={() => s.setActive(i)} onClick={() => s.pick(o.value)}>
            <span className="sf-ico"><HugeiconsIcon icon={o.icon} size={16} strokeWidth={1.9} /></span>
            <span className="sf-opt-text"><span className="sf-opt-name">{o.label}</span><span className="sf-opt-hint">{o.hint}</span></span>
            {o.value === s.value ? <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} /> : null}
          </div>
        ))}
      </Panel>
    </div>
  );
}

const ZONES: Opt[] = [
  { value: "ist", label: "India Standard Time", hint: "UTC+5:30", group: "Asia" },
  { value: "sgt", label: "Singapore Time", hint: "UTC+8", group: "Asia" },
  { value: "jst", label: "Japan Standard Time", hint: "UTC+9", group: "Asia" },
  { value: "cet", label: "Central European Time", hint: "UTC+1", group: "Europe" },
  { value: "gmt", label: "Greenwich Mean Time", hint: "UTC+0", group: "Europe" },
  { value: "pst", label: "Pacific Time", hint: "UTC-8", group: "Americas" },
  { value: "est", label: "Eastern Time", hint: "UTC-5", group: "Americas" },
];

/* v03 */
export function GroupedSelect() {
  const s = useListbox(ZONES, "ist");
  const cur = ZONES.find((o) => o.value === s.value);
  return (
    <div className="sf" ref={s.root}>
      <span className="sf-label" id="sf3">Time zone</span>
      <button type="button" className="sf-trigger" aria-haspopup="listbox" aria-expanded={s.open} aria-labelledby="sf3"
        onClick={() => s.setOpen(!s.open)} onKeyDown={s.onKey}>
        <span className="sf-value">{cur?.label}</span>
        <span className="sf-tag">{cur?.hint}</span>
        <Chevron open={s.open} />
      </button>
      <Panel open={s.open}>
        <SearchBox s={s} label="time zones" />
        <div className="sf-scroll">
          {s.list.length === 0 ? <Empty q={s.q} /> : null}
          {s.list.map((o, i) => (
            <React.Fragment key={o.value}>
              {i === 0 || s.list[i - 1].group !== o.group ? <div className="sf-group">{o.group}</div> : null}
              <div role="option" aria-selected={o.value === s.value} data-active={i === s.active}
                className="sf-opt" onMouseEnter={() => s.setActive(i)} onClick={() => s.pick(o.value)}>
                <span className="sf-opt-name">{o.label}</span>
                <span className="sf-tag">{o.hint}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </Panel>
    </div>
  );
}

/* v04 */
const CYCLES: Opt[] = [
  { value: "monthly", label: "Monthly", hint: "Billed every month" },
  { value: "quarterly", label: "Quarterly", hint: "Billed every 3 months" },
  { value: "yearly", label: "Yearly", hint: "Save 20%" },
  { value: "biennial", label: "Every 2 years", hint: "Save 30%" },
];

export function CompactSelect() {
  const s = useListbox(CYCLES, "monthly");
  const cur = CYCLES.find((o) => o.value === s.value)!;
  return (
    <div className="sf" ref={s.root}>
      <span className="sf-label" id="sf4">Billing cycle</span>
      <button type="button" className="sf-trigger sf-compact" aria-haspopup="listbox" aria-expanded={s.open} aria-labelledby="sf4"
        onClick={() => s.setOpen(!s.open)} onKeyDown={s.onKey}>
        <span className="sf-value">{cur.label}</span>
        <span className="sf-tag">{cur.hint}</span>
        <Chevron open={s.open} />
      </button>
      <Panel open={s.open}>
        <SearchBox s={s} label="cycles" />
        {s.list.length === 0 ? <Empty q={s.q} /> : null}
        {s.list.map((o, i) => (
          <div key={o.value} role="option" aria-selected={o.value === s.value} data-active={i === s.active}
            className="sf-opt" onMouseEnter={() => s.setActive(i)} onClick={() => s.pick(o.value)}>
            <span className="sf-opt-name">{o.label}</span>
            <span className="sf-tag">{o.hint}</span>
          </div>
        ))}
      </Panel>
    </div>
  );
}

const THEMES: Opt[] = [
  { value: "light", label: "Light", icon: Sun03Icon },
  { value: "dark", label: "Dark", icon: Moon02Icon },
  { value: "system", label: "System", icon: ComputerIcon },
];

/* v05 */
export function SegmentPicker() {
  const [v, setV] = React.useState("system");
  const reduce = useReducedMotion();
  const idx = THEMES.findIndex((t) => t.value === v);
  return (
    <div className="sf">
      <span className="sf-label" id="sf5">Appearance</span>
      <div className="sf-seg" role="radiogroup" aria-labelledby="sf5">
        <motion.span className="sf-seg-pill" aria-hidden="true"
          initial={false} animate={{ x: `${idx * 100}%` }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 34 }} />
        {THEMES.map((t) => (
          <button key={t.value} type="button" role="radio" aria-checked={t.value === v} data-on={t.value === v}
            className="sf-seg-btn" onClick={() => setV(t.value)}>
            <HugeiconsIcon icon={t.icon} size={15} strokeWidth={1.9} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const SELECT_FAMILY = [
  { id: "v01", name: "BasicSelect", Component: BasicSelect },
  { id: "v02", name: "IconSelect", Component: IconSelect },
  { id: "v03", name: "GroupedSelect", Component: GroupedSelect },
  { id: "v04", name: "CompactSelect", Component: CompactSelect },
  { id: "v05", name: "SegmentPicker", Component: SegmentPicker },
] as const;
