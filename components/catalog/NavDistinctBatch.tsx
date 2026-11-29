"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Home03Icon,
  Search01Icon,
  FavouriteIcon,
  UserIcon,
  Add01Icon,
  Image01Icon,
  Camera01Icon,
  MusicNote01Icon,
  Video01Icon,
  Share01Icon,
  Copy01Icon,
  Delete02Icon,
  MoreHorizontalIcon,
  Bookmark01Icon,
  FolderLibraryIcon,
  Link01Icon,
  Cancel01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

const EASE = [0.23, 1, 0.32, 1] as const;

/* ------------------------------------------------------------------ */
/* PriorityPlusNav: measured nav, items that do not fit fold into "+N"  */
/* Closest existing: HideOnScrollNavbar / NavbarSegmentedTabs           */
/* ------------------------------------------------------------------ */
const PP_ITEMS = [
  { id: "home", label: "Home", icon: Home03Icon },
  { id: "search", label: "Search", icon: Search01Icon },
  { id: "photos", label: "Photos", icon: Image01Icon },
  { id: "music", label: "Music", icon: MusicNote01Icon },
  { id: "videos", label: "Videos", icon: Video01Icon },
  { id: "saved", label: "Saved", icon: Bookmark01Icon },
  { id: "people", label: "People", icon: UserIcon },
  { id: "files", label: "Files", icon: FolderLibraryIcon },
];

export function PriorityPlusNav() {
  const [width, setWidth] = useState(420);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(PP_ITEMS.length);
  const [maxW, setMaxW] = useState(480);
  const outer = useRef<HTMLDivElement>(null);
  const measure = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setMaxW(Math.max(220, Math.floor(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const w = Math.min(width, maxW);

  useLayoutEffect(() => {
    const m = measure.current;
    if (!m) return;
    const sizes = Array.from(m.children).map((c) => (c as HTMLElement).offsetWidth + 4);
    const moreW = 56;
    const avail = w - 16;
    const total = sizes.reduce((a, b) => a + b, 0);
    if (total <= avail) { setVisible(PP_ITEMS.length); return; }
    let used = moreW, n = 0;
    for (const s of sizes) { if (used + s > avail) break; used += s; n++; }
    setVisible(Math.max(1, n));
  }, [w]);

  useEffect(() => {
    if (!open) return;
    const h = (e: PointerEvent) => { if (!moreRef.current?.contains(e.target as Node)) setOpen(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", h);
    document.addEventListener("keydown", k);
    return () => { document.removeEventListener("pointerdown", h); document.removeEventListener("keydown", k); };
  }, [open]);

  const shown = PP_ITEMS.slice(0, visible);
  const hidden = PP_ITEMS.slice(visible);
  const activeHidden = hidden.some((i) => i.id === active);

  return (
    <div ref={outer} className="mx-auto flex w-full max-w-[480px] flex-col items-center gap-3 p-3">
      <div style={{ width: w }} className="relative rounded-2xl border border-border bg-card p-1.5 text-card-foreground">
        <div className="flex items-center gap-1">
          {shown.map((it) => (
            <button
              key={it.id}
              type="button"
              aria-current={active === it.id ? "page" : undefined}
              onClick={() => setActive(it.id)}
              className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.97] ${active === it.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <HugeiconsIcon icon={it.icon} size={16} />
              {it.label}
            </button>
          ))}
          {hidden.length > 0 && (
            <div ref={moreRef} className="relative ml-auto shrink-0">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                className={`flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-xl px-2.5 text-sm font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.97] ${activeHidden ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-accent"}`}
              >
                +{hidden.length}
              </button>
              <AnimatePresence>
                {open && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE }}
                    style={{ transformOrigin: "top right" }}
                    className="absolute right-0 top-[calc(100%+8px)] z-30 w-44 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
                  >
                    {hidden.map((it) => (
                      <button
                        key={it.id}
                        role="menuitem"
                        type="button"
                        onClick={() => { setActive(it.id); setOpen(false); }}
                        className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-left text-sm hover:bg-muted"
                      >
                        <HugeiconsIcon icon={it.icon} size={16} />
                        <span className="flex-1">{it.label}</span>
                        {active === it.id && <HugeiconsIcon icon={Tick02Icon} size={14} />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
        <div ref={measure} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 flex h-0 overflow-hidden whitespace-nowrap">
          {PP_ITEMS.map((it) => (
            <span key={it.id} className="flex shrink-0 items-center gap-1.5 px-3 text-sm font-medium">
              <span className="inline-block w-4" />
              {it.label}
            </span>
          ))}
        </div>
      </div>
      <label className="flex w-full max-w-[320px] items-center gap-3 text-xs text-muted-foreground">
        Width
        <input
          type="range"
          min={220}
          max={480}
          value={w}
          aria-label="Navbar width"
          onChange={(e) => setWidth(Number(e.target.value))}
          className="h-11 flex-1 accent-[hsl(var(--primary))]"
        />
        <span className="w-10 tabular-nums text-foreground">{w}px</span>
      </label>
      <p className="text-center text-xs text-muted-foreground">Showing {shown.length} of {PP_ITEMS.length}. Active: {PP_ITEMS.find((i) => i.id === active)?.label}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DrillDownMenu: push-stack panels with a slide and a back chevron     */
/* Closest existing: CascadeSubMenu / TreeNavMenu                       */
/* ------------------------------------------------------------------ */
type DNode = { id: string; label: string; icon?: any; children?: DNode[] };
const DD_TREE: DNode[] = [
  { id: "new", label: "Create", icon: Add01Icon, children: [
    { id: "doc", label: "Document" },
    { id: "board", label: "Board", children: [{ id: "kanban", label: "Kanban" }, { id: "wall", label: "Mood wall" }, { id: "plan", label: "Roadmap" }] },
    { id: "form", label: "Form" },
  ] },
  { id: "share", label: "Share", icon: Share01Icon, children: [
    { id: "link", label: "Copy link" },
    { id: "invite", label: "Invite people" },
    { id: "export", label: "Export", children: [{ id: "pdf", label: "PDF" }, { id: "png", label: "PNG" }, { id: "csv", label: "CSV" }] },
  ] },
  { id: "fav", label: "Favourites", icon: FavouriteIcon },
  { id: "trash", label: "Move to trash", icon: Delete02Icon },
];

export function DrillDownMenu() {
  const [open, setOpen] = useState(true);
  const [stack, setStack] = useState<DNode[]>([]);
  const [dir, setDir] = useState(1);
  const [picked, setPicked] = useState("");
  const level = stack.length ? stack[stack.length - 1].children! : DD_TREE;
  const title = stack.length ? stack[stack.length - 1].label : "Actions";
  const push = (n: DNode) => { setDir(1); setStack((s) => [...s, n]); };
  const pop = () => { setDir(-1); setStack((s) => s.slice(0, -1)); };
  const choose = (n: DNode) => {
    if (n.children) return push(n);
    setPicked([...stack.map((s) => s.label), n.label].join(" / "));
    setOpen(false); setStack([]);
  };
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.querySelector<HTMLElement>("button[data-first]")?.focus({ preventScroll: true }); }, [stack, open]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" && stack.length) { e.preventDefault(); pop(); }
    if (e.key === "Escape") setOpen(false);
  };
  return (
    <div className="mx-auto flex w-full max-w-[300px] flex-col items-center gap-3 p-3">
      <button type="button" aria-expanded={open} onClick={() => { setOpen((o) => !o); setStack([]); }} className="flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-[0.97]">
        <HugeiconsIcon icon={MoreHorizontalIcon} size={16} /> {open ? "Close menu" : "Open actions"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={ref}
            onKeyDown={onKey}
            role="menu"
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            style={{ transformOrigin: "top center" }}
            className="w-full overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg"
          >
            <div className="flex min-h-11 items-center gap-1 border-b border-border px-1">
              <button type="button" aria-label="Back" disabled={!stack.length} onClick={pop} className="flex h-11 w-11 items-center justify-center rounded-lg transition-opacity hover:bg-muted disabled:opacity-0">
                <HugeiconsIcon icon={ChevronLeftIcon} size={18} />
              </button>
              <span className="flex-1 truncate text-sm font-semibold">{title}</span>
              <span className="pr-3 text-[11px] text-muted-foreground">Level {stack.length + 1}</span>
            </div>
            <div className="relative h-[196px] overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={stack.map((s) => s.id).join(">") || "root"}
                  custom={dir}
                  variants={{ in: (d: number) => ({ x: `${d * 100}%`, opacity: 0.6 }), mid: { x: 0, opacity: 1 }, out: (d: number) => ({ x: `${d * -35}%`, opacity: 0 }) }}
                  initial="in"
                  animate="mid"
                  exit="out"
                  transition={{ duration: 0.26, ease: EASE }}
                  className="absolute inset-0 overflow-y-auto p-1"
                >
                  {level.map((n, i) => (
                    <button key={n.id} data-first={i === 0 ? "" : undefined} role="menuitem" type="button" onClick={() => choose(n)} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
                      {n.icon && <HugeiconsIcon icon={n.icon} size={16} />}
                      <span className="flex-1">{n.label}</span>
                      {n.children && <HugeiconsIcon icon={ChevronRightIcon} size={16} className="text-muted-foreground" />}
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="min-h-4 text-center text-xs text-muted-foreground">{picked ? `Chose: ${picked}` : "Pick an action"}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DragReorderTabs: pointer-drag reorder, close, add, keyboard move     */
/* Closest existing: BrowserTabs (close and add only, no reorder)       */
/* ------------------------------------------------------------------ */
type DTab = { id: number; label: string };
export function DragReorderTabs() {
  const [tabs, setTabs] = useState<DTab[]>([{ id: 1, label: "Inbox" }, { id: 2, label: "Drafts" }, { id: 3, label: "Sent" }, { id: 4, label: "Archive" }]);
  const [active, setActive] = useState(1);
  const [drag, setDrag] = useState<{ id: number; dx: number } | null>(null);
  const nextId = useRef(5);
  const row = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, moved: false });
  const [log, setLog] = useState("Drag a tab sideways to reorder it");

  const slotW = () => {
    const first = row.current?.querySelector<HTMLElement>("[data-tab]");
    return first ? first.offsetWidth + 4 : 88;
  };
  const onDown = (e: React.PointerEvent, id: number) => {
    if ((e.target as HTMLElement).closest("[data-close]")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, moved: false };
    setDrag({ id, dx: 0 });
    setActive(id);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 4) start.current.moved = true;
    const w = slotW();
    const idx = tabs.findIndex((t) => t.id === drag.id);
    const shift = Math.round(dx / w);
    const to = Math.max(0, Math.min(tabs.length - 1, idx + shift));
    if (to !== idx) {
      setTabs((ts) => { const c = [...ts]; const [m] = c.splice(idx, 1); c.splice(to, 0, m); return c; });
      start.current.x += (to - idx) * w;
      setLog(`Moved ${tabs[idx].label} to position ${to + 1}`);
      setDrag({ id: drag.id, dx: e.clientX - start.current.x });
    } else setDrag({ id: drag.id, dx });
  };
  const onUp = () => setDrag(null);
  const close = (id: number) => {
    setTabs((ts) => {
      const i = ts.findIndex((t) => t.id === id);
      const next = ts.filter((t) => t.id !== id);
      if (active === id && next.length) setActive(next[Math.max(0, i - 1)].id);
      return next;
    });
    setLog("Closed a tab");
  };
  const add = () => {
    const id = nextId.current++;
    setTabs((ts) => [...ts, { id, label: `Tab ${id}` }]);
    setActive(id);
    setLog(`Opened Tab ${id}`);
  };
  const key = (e: React.KeyboardEvent, id: number) => {
    const i = tabs.findIndex((t) => t.id === id);
    if (e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      const to = e.key === "ArrowLeft" ? i - 1 : i + 1;
      if (to < 0 || to >= tabs.length) return;
      setTabs((ts) => { const c = [...ts]; const [m] = c.splice(i, 1); c.splice(to, 0, m); return c; });
      setLog(`Moved ${tabs[i].label} to position ${to + 1}`);
      requestAnimationFrame(() => row.current?.querySelector<HTMLElement>(`[data-tab="${id}"]`)?.focus());
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const t = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      setActive(t.id);
      row.current?.querySelector<HTMLElement>(`[data-tab="${t.id}"]`)?.focus();
    } else if (e.key === "Delete") close(id);
  };
  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col items-center gap-3 p-3">
      <div className="w-full rounded-2xl border border-border bg-card p-1.5 text-card-foreground">
        <div className="flex items-center gap-1">
          <div ref={row} role="tablist" aria-label="Documents" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            {tabs.map((t) => {
              const dragging = drag?.id === t.id;
              return (
                <div
                  key={t.id}
                  role="tab"
                  tabIndex={active === t.id ? 0 : -1}
                  aria-selected={active === t.id}
                  data-tab={t.id}
                  onPointerDown={(e) => onDown(e, t.id)}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onKeyDown={(e) => key(e, t.id)}
                  style={{ transform: dragging ? `translateX(${drag!.dx}px) scale(1.04)` : undefined, touchAction: "none", zIndex: dragging ? 5 : 0, transition: dragging ? "none" : "transform 200ms cubic-bezier(0.23,1,0.32,1), background-color 200ms" }}
                  className={`relative flex min-h-11 shrink-0 cursor-grab select-none items-center gap-1 rounded-xl pl-3 pr-1 text-sm font-medium ${dragging ? "cursor-grabbing shadow-lg" : ""} ${active === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
                >
                  <span className="max-w-[88px] truncate">{t.label}</span>
                  <button type="button" data-close aria-label={`Close ${t.label}`} onClick={() => close(t.id)} className="flex h-9 w-9 items-center justify-center rounded-lg opacity-70 hover:bg-black/10 hover:opacity-100">
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                  </button>
                </div>
              );
            })}
          </div>
          <button type="button" aria-label="New tab" onClick={add} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted hover:bg-accent active:scale-[0.95]">
            <HugeiconsIcon icon={Add01Icon} size={18} />
          </button>
        </div>
      </div>
      <p className="rounded-xl bg-muted px-4 py-3 text-center text-sm text-foreground" data-testid="drt-panel">{tabs.find((t) => t.id === active)?.label ?? "No tabs open"}</p>
      <p aria-live="polite" className="text-center text-xs text-muted-foreground">{log}. Alt + arrows reorders with the keyboard.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollSyncTabs: swipeable snap panels, indicator follows scroll      */
/* Closest existing: GlassLensTabs / SnapScroller                       */
/* ------------------------------------------------------------------ */
const SS_TABS = [
  { id: "a", label: "Photos", icon: Camera01Icon, body: "Swipe or tap. The pill glides with your finger, not after it." },
  { id: "b", label: "Videos", icon: Video01Icon, body: "Panels are native scroll-snap, so momentum and rubber-banding come free." },
  { id: "c", label: "Links", icon: Link01Icon, body: "Progress is read from scrollLeft on every frame." },
];

export function ScrollSyncTabs() {
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [w, setW] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const onScroll = useCallback(() => {
    const s = scroller.current;
    if (s && s.clientWidth) setProgress(s.scrollLeft / s.clientWidth);
  }, []);
  useEffect(() => {
    const b = barRef.current;
    if (!b) return;
    const ro = new ResizeObserver(() => setW(b.clientWidth));
    ro.observe(b); setW(b.clientWidth);
    return () => ro.disconnect();
  }, []);
  const go = (i: number) => scroller.current?.scrollTo({ left: i * scroller.current.clientWidth, behavior: "smooth" });
  const cell = w / SS_TABS.length;
  const cur = Math.round(progress);
  return (
    <div className="mx-auto flex w-[340px] max-w-full flex-col gap-3 p-3">
      <div ref={barRef} role="tablist" className="relative grid grid-cols-3 rounded-2xl border border-border bg-card p-0 text-card-foreground">
        <div aria-hidden className="absolute bottom-1 left-0 top-1 rounded-xl bg-primary" style={{ width: Math.max(0, cell - 8), transform: `translateX(${progress * cell + 4}px)`, willChange: "transform" }} />
        {SS_TABS.map((t, i) => (
          <button key={t.id} role="tab" type="button" aria-selected={cur === i} onClick={() => go(i)} className={`relative z-10 flex min-h-11 items-center justify-center gap-1.5 text-sm font-medium transition-colors duration-150 ${Math.abs(progress - i) < 0.5 ? "text-primary-foreground" : "text-muted-foreground"}`}>
            <HugeiconsIcon icon={t.icon} size={15} />
            {t.label}
          </button>
        ))}
      </div>
      <div ref={scroller} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-border bg-card [contain:inline-size] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ overscrollBehaviorX: "contain" }} data-testid="ss-scroller">
        {SS_TABS.map((t, i) => (
          <div key={t.id} role="tabpanel" aria-hidden={cur !== i} className="flex min-h-[132px] w-full shrink-0 snap-center flex-col items-center justify-center gap-2 p-5 text-center">
            <span hidden />
            {Math.abs(progress - i) < 0.999 && (
              <>
                <HugeiconsIcon icon={t.icon} size={26} className="text-primary" />
                <p className="text-sm text-card-foreground">{t.body}</p>
              </>
            )}
          </div>
        ))}
      </div>
      <p className="text-center text-xs tabular-nums text-muted-foreground">Scroll progress {progress.toFixed(2)}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PressPeekPreview: press and hold opens a peek, slide onto an action  */
/* Closest existing: CursorContextMenu / ImageZoomModal                 */
/* ------------------------------------------------------------------ */
const PK_ACTIONS = [
  { id: "share", label: "Share", icon: Share01Icon },
  { id: "copy", label: "Copy link", icon: Copy01Icon },
  { id: "save", label: "Save", icon: Bookmark01Icon },
  { id: "del", label: "Delete", icon: Delete02Icon },
];

export function PressPeekPreview() {
  const [peek, setPeek] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [result, setResult] = useState("Press and hold the card");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holding = useRef(false);
  const sticky = useRef(false);

  const peekRef = useRef(false);
  const hoverRef = useRef<string | null>(null);
  const clear = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const setH = (v: string | null) => { hoverRef.current = v; setHover(v); };
  const openPeek = () => { peekRef.current = true; setPeek(true); };
  const move = (e: PointerEvent) => {
    if (!peekRef.current) return;
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-peek-action]");
    setH(el?.dataset.peekAction ?? null);
  };
  const up = () => {
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerup", up);
    document.removeEventListener("pointercancel", up);
    holding.current = false; clear();
    if (peekRef.current && hoverRef.current) run(hoverRef.current);
  };
  const down = () => {
    holding.current = true; sticky.current = false;
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up);
    document.addEventListener("pointercancel", up);
    timer.current = setTimeout(() => { if (holding.current) openPeek(); }, 320);
  };
  const run = (id: string) => {
    const a = PK_ACTIONS.find((x) => x.id === id)!;
    setResult(`${a.label} done`); peekRef.current = false; setPeek(false); setH(null);
  };
  useEffect(() => {
    if (!peek) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { peekRef.current = false; setPeek(false); setH(null); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [peek]);

  return (
    <div className="relative mx-auto flex w-full max-w-[300px] flex-col items-center gap-3 p-3">
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label="Trip photo. Press and hold, or press Enter, to peek"
        onPointerDown={down}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sticky.current = true; openPeek(); } }}
        style={{ touchAction: "none", transform: peek ? "scale(0.96)" : undefined, transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}
        className="flex min-h-[88px] w-full select-none items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-muted"><HugeiconsIcon icon={Image01Icon} size={24} /></div>
        <div className="min-w-0 text-left">
          <p className="text-sm font-semibold">Coast road, day 2</p>
          <p className="text-xs text-muted-foreground">Hold to peek</p>
        </div>
      </div>
      <p aria-live="polite" className="text-xs text-muted-foreground" data-testid="peek-result">{result}</p>
      <AnimatePresence>
        {peek && (
          <motion.div className="absolute inset-0 z-30 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
            <div className="absolute -inset-2 rounded-2xl bg-background/70 backdrop-blur-sm" onClick={() => { peekRef.current = false; setPeek(false); setH(null); }} data-testid="peek-scrim" />
            <motion.div
              role="dialog"
              aria-label="Peek"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="relative flex w-[88%] flex-col gap-2 rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-xl"
            >
              <div className="flex h-24 items-center justify-center rounded-xl bg-muted"><HugeiconsIcon icon={Image01Icon} size={36} className="text-primary" /></div>
              <div className="grid grid-cols-2 gap-1">
                {PK_ACTIONS.map((a) => (
                  <button key={a.id} type="button" data-peek-action={a.id} onClick={() => run(a.id)} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm transition-colors ${hover === a.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"} ${a.id === "del" && hover !== a.id ? "text-destructive" : ""}`}>
                    <HugeiconsIcon icon={a.icon} size={15} /> {a.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
