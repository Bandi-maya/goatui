"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Archive01Icon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  ArrowUpDownIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  CreditCardIcon,
  Delete02Icon,
  Download01Icon,
  FilterIcon,
  Flag02Icon,
  Logout03Icon,
  MoreHorizontalIcon,
  Moon02Icon,
  Notification02Icon,
  PencilEdit01Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  Share08Icon,
  SortByDown02Icon,
  Sun03Icon,
  TranslateIcon,
  UserIcon,
  UserGroupIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons";

/* Kowalski rules: strong ease-out, origin at trigger, press states,    */
/* Esc + outside close, keyboard parity.                                 */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const spring = { type: "spring", stiffness: 500, damping: 35 } as const;

function useMenu(ref: React.RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const ptr = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", ptr);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", ptr);
    };
  }, [open, ref]);
  return [open, setOpen] as const;
}

const menuPanel =
  "absolute left-1/2 top-full z-30 mt-2 w-60 -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl";
const rowCls =
  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-muted";

const panelAnim = {
  initial: { opacity: 0, scale: 0.96, y: -4 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: -4 },
  transition: { duration: 0.16, ease: EASE_OUT },
  style: { transformOrigin: "50% 0%" },
} as const;

const triggerBtn =
  "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-foreground transition-all hover:bg-muted active:scale-[0.97]";

/* 1 ----------------------------------------------------------------- */
/* AccountStatusMenu: avatar menu with status picker and plan row       */

const STATUSES = [
  { id: "online", label: "Online", dot: "bg-emerald-500" },
  { id: "away", label: "Away", dot: "bg-amber-500" },
  { id: "busy", label: "Do not disturb", dot: "bg-red-500" },
  { id: "offline", label: "Appear offline", dot: "bg-muted-foreground" },
];

export function AccountStatusMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [status, setStatus] = useState("online");
  const cur = STATUSES.find((s) => s.id === status)!;
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button aria-label="Account menu" onClick={() => setOpen(!open)} className="relative rounded-full transition-transform active:scale-95">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">BM</span>
          <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background ${cur.dot}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} className={menuPanel}>
              <div className="flex items-center gap-2.5 border-b border-border px-2.5 py-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">BM</span>
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold">Bandi Maya</span>
                  <span className="block truncate text-[11px] text-muted-foreground">bandi@goatui.dev</span>
                </span>
              </div>
              <p className="px-2.5 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Status</p>
              {STATUSES.map((s) => (
                <button key={s.id} onClick={() => setStatus(s.id)} className={rowCls}>
                  <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                  {s.label}
                  {status === s.id && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="ml-auto text-primary" />}
                </button>
              ))}
              <div className="my-1 border-t border-border" />
              <button className={rowCls}><HugeiconsIcon icon={Settings01Icon} size={15} className="text-muted-foreground" /> Settings</button>
              <button className={`${rowCls} text-destructive`}><HugeiconsIcon icon={Logout03Icon} size={15} /> Log out</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">Status: <b className="font-semibold text-foreground">{cur.label}</b></p>
    </div>
  );
}

/* 2 ----------------------------------------------------------------- */
/* FilterChecklistMenu: checkable filters with Apply count              */

const FILTERS = ["Active", "Paused", "Draft", "Archived"];

export function FilterChecklistMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [picked, setPicked] = useState<string[]>(["Active"]);
  const [applied, setApplied] = useState<string[]>(["Active"]);
  const toggle = (f: string) => setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} className={triggerBtn}>
          <HugeiconsIcon icon={FilterIcon} size={15} strokeWidth={1.8} /> Filters
          {applied.length > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{applied.length}</span>}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} className={menuPanel}>
              <p className="px-2.5 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Status</p>
              {FILTERS.map((f) => {
                const on = picked.includes(f);
                return (
                  <button key={f} onClick={() => toggle(f)} className={rowCls}>
                    <span className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>
                      {on && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} strokeWidth={2.5} />}
                    </span>
                    {f}
                  </button>
                );
              })}
              <div className="mt-1 flex gap-1.5 border-t border-border p-1.5">
                <button onClick={() => setPicked([])} className="h-8 flex-1 rounded-lg text-xs font-medium text-muted-foreground transition-all hover:bg-muted active:scale-95">Reset</button>
                <button onClick={() => { setApplied(picked); setOpen(false); }} className="h-8 flex-1 rounded-lg bg-primary text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">
                  Apply {picked.length > 0 && `(${picked.length})`}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">Applied: <b className="font-semibold text-foreground">{applied.length ? applied.join(", ") : "none"}</b></p>
    </div>
  );
}

/* 3 ----------------------------------------------------------------- */
/* SortRadioMenu: sort field plus direction flip                        */

const SORTS = [
  { id: "new", label: "Newest first" },
  { id: "old", label: "Oldest first" },
  { id: "name", label: "Name" },
  { id: "copies", label: "Most copied" },
];

export function SortRadioMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [sort, setSort] = useState("new");
  const [asc, setAsc] = useState(false);
  const cur = SORTS.find((s) => s.id === sort)!;
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} className={triggerBtn}>
          <HugeiconsIcon icon={SortByDown02Icon} size={15} strokeWidth={1.8} /> Sort: {cur.label}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} className={menuPanel}>
              {SORTS.map((s) => (
                <button key={s.id} onClick={() => setSort(s.id)} className={rowCls}>
                  <span className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${sort === s.id ? "border-primary" : "border-border"}`}>
                    {sort === s.id && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </span>
                  {s.label}
                </button>
              ))}
              <div className="my-1 border-t border-border" />
              <button onClick={() => setAsc(!asc)} className={rowCls}>
                <HugeiconsIcon icon={asc ? ArrowUp01Icon : ArrowDown01Icon} size={15} className="text-muted-foreground" />
                {asc ? "Ascending" : "Descending"}
                <span className="ml-auto text-[10px] text-muted-foreground">toggle</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">{cur.label}, <b className="font-semibold text-foreground">{asc ? "ascending" : "descending"}</b></p>
    </div>
  );
}

/* 4 ----------------------------------------------------------------- */
/* SearchableSelectMenu: type to filter, click to pick                  */

const LANGS = ["English", "Telugu", "Hindi", "Tamil", "Kannada", "Malayalam", "Spanish", "Japanese"];

export function SearchableSelectMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [q, setQ] = useState("");
  const [lang, setLang] = useState("English");
  const results = LANGS.filter((l) => l.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} className={triggerBtn}>
          <HugeiconsIcon icon={TranslateIcon} size={15} strokeWidth={1.8} /> {lang}
          <HugeiconsIcon icon={ArrowDown01Icon} size={13} strokeWidth={2} className="text-muted-foreground" />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} className={menuPanel}>
              <div className="relative m-1">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"><HugeiconsIcon icon={Search01Icon} size={13} strokeWidth={2} /></span>
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search language..."
                  className="h-8 w-full rounded-lg border border-input bg-background pl-7 pr-2 text-[12.5px] outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <div className="max-h-40 overflow-y-auto">
                {results.map((l) => (
                  <button key={l} onClick={() => { setLang(l); setOpen(false); setQ(""); }} className={rowCls}>
                    {l}
                    {lang === l && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="ml-auto text-primary" />}
                  </button>
                ))}
                {results.length === 0 && <p className="px-2.5 py-3 text-center text-xs text-muted-foreground">No match for "{q}".</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">Selected: <b className="font-semibold text-foreground">{lang}</b></p>
    </div>
  );
}

/* 5 ----------------------------------------------------------------- */
/* RowActionsMenu: table row hover actions                              */

const ROWS3 = ["Landing hero", "Pricing section", "Footer wave"];

export function RowActionsMenu() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [archived, setArchived] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openId) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenId(null); };
    const ptr = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", ptr);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", ptr); };
  }, [openId]);
  return (
    <div className="flex h-[320px] w-full flex-col items-center justify-start rounded-xl border border-border bg-background p-4 pt-8">
      <div ref={rootRef} className="w-full max-w-[340px] space-y-1.5">
        {ROWS3.map((r) => {
          const isArchived = archived.includes(r);
          return (
            <div key={r} className={`group relative flex h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 transition-opacity ${isArchived ? "opacity-45" : ""}`}>
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r}</span>
              {isArchived && <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">archived</span>}
              <button
                aria-label={`Actions for ${r}`}
                onClick={() => setOpenId(openId === r ? null : r)}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground opacity-100 transition-all hover:bg-muted hover:text-foreground active:scale-90 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <HugeiconsIcon icon={MoreHorizontalIcon} size={15} />
              </button>
              <AnimatePresence>
                {openId === r && (
                  <motion.div {...panelAnim} className="absolute right-2 top-full z-30 mt-1 w-44 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl" style={{ transformOrigin: "100% 0%" }}>
                    <button onClick={() => setOpenId(null)} className={rowCls}><HugeiconsIcon icon={PencilEdit01Icon} size={14} className="text-muted-foreground" /> Rename</button>
                    <button onClick={() => setOpenId(null)} className={rowCls}><HugeiconsIcon icon={Copy01Icon} size={14} className="text-muted-foreground" /> Duplicate</button>
                    <button onClick={() => { setArchived((a) => (isArchived ? a.filter((x) => x !== r) : [...a, r])); setOpenId(null); }} className={rowCls}>
                      <HugeiconsIcon icon={Archive01Icon} size={14} className="text-muted-foreground" /> {isArchived ? "Unarchive" : "Archive"}
                    </button>
                    <div className="my-1 border-t border-border" />
                    <button onClick={() => setOpenId(null)} className={`${rowCls} text-destructive`}><HugeiconsIcon icon={Delete02Icon} size={14} /> Delete</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Row menus open right-aligned; Archive toggles state.</p>
    </div>
  );
}

/* 6 ----------------------------------------------------------------- */
/* CursorContextMenu: right-click or long-press opens at the pointer    */

export function CursorContextMenu() {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [action, setAction] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!pos) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setPos(null); };
    const ptr = (e: PointerEvent) => {
      if (boxRef.current && !(e.target as HTMLElement).closest?.("[data-ctx]")) setPos(null);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", ptr);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", ptr); };
  }, [pos]);
  const openAt = (e: React.MouseEvent) => {
    e.preventDefault();
    const r = boxRef.current!.getBoundingClientRect();
    const x = Math.min(e.clientX - r.left, r.width - 190);
    const y = Math.min(e.clientY - r.top, r.height - 210);
    setPos({ x: Math.max(4, x), y: Math.max(4, y) });
  };
  const items = [
    { icon: ViewIcon, label: "Preview" },
    { icon: Copy01Icon, label: "Copy link" },
    { icon: PinIcon, label: "Pin to top" },
    { icon: Flag02Icon, label: "Report" },
  ];
  return (
    <div className="flex h-[320px] w-full flex-col items-center justify-start gap-3 rounded-xl border border-border bg-background p-4 pt-6">
      <div
        ref={boxRef}
        onContextMenu={openAt}
        className="relative h-[220px] w-full max-w-[360px] select-none overflow-hidden rounded-xl border border-dashed border-border bg-card"
      >
        <p className="flex h-full items-center justify-center px-6 text-center text-xs text-muted-foreground">
          Right-click anywhere in this canvas.
        </p>
        <AnimatePresence>
          {pos && (
            <motion.div
              data-ctx
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
              style={{ left: pos.x, top: pos.y, transformOrigin: "0% 0%" }}
              className="absolute z-30 w-44 overflow-hidden rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl"
            >
              {items.map((it) => (
                <button key={it.label} onClick={() => { setAction(it.label); setPos(null); }} className={rowCls}>
                  <HugeiconsIcon icon={it.icon} size={14} className="text-muted-foreground" /> {it.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">{action ? `Chose: ${action}` : "The menu opens where the pointer is, clamped inside."}</p>
    </div>
  );
}

/* 7 ----------------------------------------------------------------- */
/* SettingsToggleMenu: menu rows with live switches                     */

const TOGGLES = [
  { id: "notif", icon: Notification02Icon, label: "Notifications" },
  { id: "dark", icon: Moon02Icon, label: "Dark appearance" },
  { id: "team", icon: UserGroupIcon, label: "Team updates" },
];

export function SettingsToggleMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [on, setOn] = useState<string[]>(["notif"]);
  const flip = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} className={triggerBtn}>
          <HugeiconsIcon icon={Settings01Icon} size={15} strokeWidth={1.8} /> Preferences
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{on.length}</span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} className={menuPanel}>
              {TOGGLES.map((t) => {
                const isOn = on.includes(t.id);
                return (
                  <button key={t.id} onClick={() => flip(t.id)} className={`${rowCls} justify-between`}>
                    <span className="flex items-center gap-2.5">
                      <HugeiconsIcon icon={t.icon} size={15} className="text-muted-foreground" /> {t.label}
                    </span>
                    <span className={`relative h-5 w-9 flex-none rounded-full transition-colors ${isOn ? "bg-primary" : "bg-muted"}`}>
                      <motion.span layout transition={spring} className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow ${isOn ? "right-0.5" : "left-0.5"}`} />
                    </span>
                  </button>
                );
              })}
              <p className="px-2.5 py-2 text-[11px] text-muted-foreground">{on.length} of {TOGGLES.length} enabled.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">On: <b className="font-semibold text-foreground">{on.length ? TOGGLES.filter((t) => on.includes(t.id)).map((t) => t.label).join(", ") : "none"}</b></p>
    </div>
  );
}

/* 8 ----------------------------------------------------------------- */
/* KeyboardDropdownMenu: full arrow-key navigation with typeahead       */

const ACTIONS = [
  { icon: PencilEdit01Icon, label: "Edit", kbd: "E" },
  { icon: Copy01Icon, label: "Duplicate", kbd: "D" },
  { icon: Share08Icon, label: "Share", kbd: "S" },
  { icon: Download01Icon, label: "Export", kbd: "X" },
  { icon: Delete02Icon, label: "Delete", kbd: "⌫" },
];

export function KeyboardDropdownMenu() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useMenu(ref);
  const [focus, setFocus] = useState(0);
  const [picked, setPicked] = useState("");
  useEffect(() => { if (open) setFocus(0); }, [open]);
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setFocus((f) => (f + 1) % ACTIONS.length); }
      if (e.key === "ArrowUp") { e.preventDefault(); setFocus((f) => (f - 1 + ACTIONS.length) % ACTIONS.length); }
      if (e.key === "Enter") { setPicked(ACTIONS[focus].label); setOpen(false); }
      const m = ACTIONS.findIndex((a) => a.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (e.key.length === 1 && m >= 0) setFocus(m);
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, focus]);
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-start gap-4 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open} className={triggerBtn}>
          Actions <HugeiconsIcon icon={ArrowDown01Icon} size={13} strokeWidth={2} className="text-muted-foreground" />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div {...panelAnim} role="menu" className={menuPanel}>
              {ACTIONS.map((a, i) => (
                <button
                  key={a.label}
                  role="menuitem"
                  onMouseEnter={() => setFocus(i)}
                  onClick={() => { setPicked(a.label); setOpen(false); }}
                  className={`${rowCls} ${focus === i ? "bg-muted" : ""}`}
                >
                  <HugeiconsIcon icon={a.icon} size={15} className={a.label === "Delete" ? "text-destructive" : "text-muted-foreground"} />
                  <span className={a.label === "Delete" ? "text-destructive" : ""}>{a.label}</span>
                  <kbd className="ml-auto rounded border border-border bg-background px-1 text-[10px] text-muted-foreground">{a.kbd}</kbd>
                </button>
              ))}
              <p className="border-t border-border px-2.5 py-1.5 text-[10px] text-muted-foreground">Arrow keys move, Enter picks, letters jump.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">{picked ? `Picked: ${picked}` : "Open and drive it with the keyboard."}</p>
    </div>
  );
}
