"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, Reorder, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowDown01Icon,
  BellIcon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Copy01Icon,
  Delete02Icon,
  File01Icon,
  MoreHorizontalIcon,
  PinIcon,
  Settings01Icon,
  Tick01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Kowalski: layoutId for moving indicators, ease-out, press states.    */
/* Stage is ~236px usable at 360: tabs scroll or collapse, never clip.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const tabPanel = "rounded-lg bg-muted/60 p-3.5 text-[12.5px] leading-5 text-muted-foreground";

/* 1 ----------------------------------------------------------------- */
/* OverflowMoreTabs: extra tabs collapse into a working More menu       */

const OVERFLOW_TABS = ["Overview", "Specs", "Reviews", "Pricing", "Support", "Downloads"];

export function OverflowMoreTabs() {
  const [active, setActive] = useState("Overview");
  const [open, setOpen] = useState(false);
  const visibleCount = 3;
  const visible = OVERFLOW_TABS.slice(0, visibleCount);
  const overflow = OVERFLOW_TABS.slice(visibleCount);
  const activeInOverflow = overflow.includes(active);
  return (
    <Stage hint="Only 3 tabs fit; the rest live in More, which stays functional.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="relative flex flex-wrap items-center gap-1 border-b border-border pb-2">
          {visible.map((t) => (
            <button
              key={t}
              onClick={() => { setActive(t); setOpen(false); }}
              className={`relative rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${active === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {active === t && <motion.span layoutId="of-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
          <span className="relative ml-auto">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${activeInOverflow ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              More
              <HugeiconsIcon icon={ArrowDown01Icon} size={12} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
              {activeInOverflow && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" />}
            </button>
            <AnimatePresence>
              {open && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className="absolute right-0 top-full z-30 mt-1 block w-32 rounded-lg border border-border bg-popover p-1 shadow-xl"
                >
                  {overflow.map((t) => (
                    <button
                      key={t}
                      onClick={() => { setActive(t); setOpen(false); }}
                      className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted ${active === t ? "font-semibold text-foreground" : "text-popover-foreground"}`}
                    >
                      {t}
                      {active === t && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="mt-2.5 rounded-lg bg-muted/60 p-3 text-[12.5px] text-muted-foreground"
          >
            <b className="font-semibold text-foreground">{active}</b> panel. Tabs that overflow keep working from the More menu.
          </motion.p>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* EditableTabRename: double-click a tab to rename it in place          */

export function EditableTabRename() {
  const [tabs, setTabs] = useState(["Roadmap", "Backlog", "In progress"]);
  const [active, setActive] = useState("Roadmap");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const commit = (old: string) => {
    const name = draft.trim();
    if (name) {
      setTabs((ts) => ts.map((t) => (t === old ? name : t)));
      if (active === old) setActive(name);
    }
    setEditing(null);
  };
  return (
    <Stage hint="Double-click a tab to rename it; Enter saves, Esc cancels.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1 border-b border-border pb-2">
          {tabs.map((t) =>
            editing === t ? (
              <input
                key={t}
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onBlur={() => commit(t)}
                onKeyDown={(e) => { if (e.key === "Enter") commit(t); if (e.key === "Escape") setEditing(null); }}
                className="h-7 w-28 rounded-md border border-input bg-background px-2 text-[12px] outline-none ring-2 ring-ring/40"
              />
            ) : (
              <button
                key={t}
                onClick={() => setActive(t)}
                onDoubleClick={() => { setEditing(t); setDraft(t); }}
                title="Double-click to rename"
                className={`relative rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${active === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {active === t && <motion.span layoutId="ren-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />}
                <span className="relative z-10">{t}</span>
              </button>
            )
          )}
          <button
            aria-label="Add tab"
            onClick={() => { const n = `Tab ${tabs.length + 1}`; setTabs([...tabs, n]); setActive(n); }}
            className="rounded-md p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2} />
          </button>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-3 text-[12.5px] text-muted-foreground">
          <b className="font-semibold text-foreground">{active}</b> board. Rename persists to the tab strip instantly.
        </p>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* DragTabReorder: tabs reorder by dragging (framer-motion Reorder)     */

interface DragTab { id: string; label: string }

export function DragTabReorder() {
  const [tabs, setTabs] = useState<DragTab[]>([
    { id: "a", label: "Home" },
    { id: "b", label: "Profile" },
    { id: "c", label: "Messages" },
    { id: "d", label: "Settings" },
  ]);
  const [active, setActive] = useState("a");
  const [closed, setClosed] = useState<string[]>([]);
  return (
    <Stage hint="Drag tabs to reorder; the X closes a tab for this session.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-card shadow-sm">
        <Reorder.Group
          axis="x"
          values={tabs}
          onReorder={setTabs}
          className="flex items-end gap-0.5 border-b border-border bg-muted/40 px-2 pt-2"
        >
          {tabs.filter((t) => !closed.includes(t.id)).map((t) => (
            <Reorder.Item
              key={t.id}
              value={t}
              whileDrag={{ scale: 1.04, zIndex: 20 }}
              onPointerUp={() => setActive(t.id)}
              className={`relative flex min-w-0 flex-1 cursor-grab items-center justify-center gap-1 rounded-t-lg px-1.5 py-2 text-[11px] active:cursor-grabbing ${active === t.id ? "bg-card font-semibold text-foreground shadow-[0_-1px_4px_rgba(0,0,0,0.08)]" : "text-muted-foreground hover:text-foreground"}`}
            >
              <span className="truncate">{t.label}</span>
              {active === t.id && (
                <button
                  aria-label={`Close ${t.label}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => { e.stopPropagation(); setClosed((c) => [...c, t.id]); }}
                  className="shrink-0 rounded p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={10} />
                </button>
              )}
            </Reorder.Item>
          ))}
        </Reorder.Group>
        <p className="p-3.5 text-[12.5px] text-muted-foreground">
          <b className="font-semibold text-foreground">{tabs.find((t) => t.id === active)?.label ?? "Home"}</b> document is open. Order survives until you close or refresh.
        </p>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* TabContextMenu: right-click a tab for close-others / pin actions     */

interface CtxTab { id: string; label: string; pinned: boolean }

export function TabContextMenu() {
  const [tabs, setTabs] = useState<CtxTab[]>([
    { id: "a", label: "index.tsx", pinned: false },
    { id: "b", label: "App.tsx", pinned: true },
    { id: "c", label: "theme.css", pinned: false },
    { id: "d", label: "README.md", pinned: false },
  ]);
  const [active, setActive] = useState("a");
  const [menu, setMenu] = useState<{ id: string; x: number } | null>(null);
  const close = (id: string) => setTabs((ts) => ts.filter((t) => t.id !== id));
  const closeOthers = (id: string) => setTabs((ts) => ts.filter((t) => t.id === id || t.pinned));
  const togglePin = (id: string) => setTabs((ts) => ts.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t)));
  const duplicate = (id: string) => {
    const src = tabs.find((t) => t.id === id);
    if (src) setTabs((ts) => [...ts, { id: id + "-copy", label: src.label.replace(/\.\w+$/, "") + "-copy.tsx", pinned: false }]);
  };
  const target = tabs.find((t) => t.id === menu?.id);
  return (
    <Stage hint="Right-click a tab for its context menu; click anywhere to close it.">
      <div
        className="relative w-full max-w-[320px] rounded-xl border border-border bg-card shadow-sm"
        onClick={() => setMenu(null)}
      >
        <div className="flex items-center gap-0.5 border-b border-border bg-muted/40 px-2 pt-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={(e) => { e.stopPropagation(); setActive(t.id); }}
              onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); setMenu({ id: t.id, x: Math.min(e.nativeEvent.offsetX, 140) }); }}
              className={`flex min-w-0 flex-1 items-center justify-center gap-1 truncate rounded-t-lg px-1.5 py-2 text-[11px] transition-colors ${active === t.id ? "bg-card font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t.pinned && <HugeiconsIcon icon={PinIcon} size={10} className="shrink-0 text-primary" />}
              <span className="truncate">{t.label}</span>
            </button>
          ))}
        </div>
        <p className="p-3.5 text-[12.5px] text-muted-foreground">
          Editing <b className="font-semibold text-foreground">{tabs.find((t) => t.id === active)?.label ?? "index.tsx"}</b>. Pinned tabs survive "Close others".
        </p>
        <AnimatePresence>
          {menu && target && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
              style={{ transformOrigin: "0% 0%", left: menu.x }}
              className="absolute top-10 z-30 w-44 rounded-lg border border-border bg-popover p-1 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {[
                { label: target.pinned ? "Unpin tab" : "Pin tab", icon: PinIcon, fn: () => togglePin(menu.id) },
                { label: "Duplicate tab", icon: Copy01Icon, fn: () => duplicate(menu.id) },
                { label: "Close others", icon: Cancel01Icon, fn: () => closeOthers(menu.id), disabled: tabs.length <= 1 },
              ].map((a) => (
                <button
                  key={a.label}
                  disabled={a.disabled}
                  onClick={() => { a.fn(); setMenu(null); }}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted disabled:opacity-40"
                >
                  <HugeiconsIcon icon={a.icon} size={12} /> {a.label}
                </button>
              ))}
              <span className="my-1 block h-px bg-border" />
              <button
                onClick={() => { close(menu.id); setMenu(null); }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-destructive transition-colors hover:bg-destructive/10"
              >
                <HugeiconsIcon icon={Delete02Icon} size={12} /> Close tab
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* StickySpyTabs: tab bar sticks and follows section scroll             */

const SPY_SECTIONS = [
  { id: "ingredients", label: "Ingredients", body: "Flour, sugar, butter and eggs. Everything you need for a small batch." },
  { id: "method", label: "Method", body: "Cream the butter and sugar, fold in the dry mix, rest for 10 minutes." },
  { id: "bake", label: "Bake", body: "180 degrees for 14 minutes, until the edges turn golden." },
];

export function StickySpyTabs() {
  const [active, setActive] = useState("ingredients");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const jump = (id: string) => {
    setActive(id);
    scrollerRef.current?.querySelector(`[data-spy="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    let current = SPY_SECTIONS[0].id;
    el.querySelectorAll<HTMLElement>("[data-spy]").forEach((sec) => {
      if (sec.offsetTop - el.scrollTop < 90) current = sec.dataset.spy!;
    });
    setActive(current);
  };
  return (
    <Stage hint="Scroll the recipe: the sticky tab bar tracks the section.">
      <div className="relative w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="sticky top-0 z-10 flex gap-1 border-b border-border bg-card/95 px-3 py-2 backdrop-blur">
          {SPY_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className={`relative rounded-full px-2.5 py-1 text-[11.5px] transition-colors ${active === s.id ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {active === s.id && <motion.span layoutId="spy-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-muted" />}
              <span className="relative z-10">{s.label}</span>
            </button>
          ))}
        </div>
        <div ref={scrollerRef} onScroll={onScroll} className="h-44 space-y-3 overflow-y-auto p-3">
          {SPY_SECTIONS.map((s) => (
            <section key={s.id} data-spy={s.id} className="scroll-mt-12 rounded-lg bg-muted/50 p-3">
              <h4 className="mb-1 text-[12px] font-semibold text-foreground">{s.label}</h4>
              <p className="text-[12px] leading-5 text-muted-foreground">{s.body} {s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* VerticalSettingsTabs: vertical tabs with description panel           */

const V_TABS = [
  { id: "account", icon: UserIcon, title: "Account", desc: "Name, email and public profile details.", body: "Update your display name, contact email and the bio shown on your profile page." },
  { id: "security", icon: Settings01Icon, title: "Security", desc: "Password and sign-in sessions.", body: "Change your password and review the devices currently signed in." },
  { id: "alerts", icon: BellIcon, title: "Alerts", desc: "Email and push notifications.", body: "Choose which product updates, mentions and digests reach your inbox." },
];

export function VerticalSettingsTabs() {
  const [active, setActive] = useState("account");
  const tab = V_TABS.find((t) => t.id === active)!;
  return (
    <Stage hint="Vertical tabs with a detail panel beside them.">
      <div className="flex w-full max-w-[440px] flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm sm:flex-row">
        <div className="flex w-full flex-col gap-1 sm:w-32 sm:shrink-0">
          {V_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`relative rounded-lg px-2.5 py-2 text-left transition-colors ${active === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {active === t.id && <motion.span layoutId="vt-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-lg bg-muted" />}
              <span className="relative z-10 flex items-center gap-2">
                <HugeiconsIcon icon={t.icon} size={14} />
                <span>
                  <span className="block text-[12px] font-semibold leading-4">{t.title}</span>
                  <span className="block text-[10px] leading-3 text-muted-foreground">{t.desc}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="flex-1 rounded-lg bg-muted/50 p-3.5"
          >
            <h4 className="mb-1 text-[12.5px] font-semibold text-foreground">{tab.title}</h4>
            <p className="text-[12px] leading-5 text-muted-foreground">{tab.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* PinnedTabBar: pinned tabs collapse to icons and stay left            */

export function PinnedTabBar() {
  const [tabs, setTabs] = useState<CtxTab[]>([
    { id: "mail", label: "Mail", pinned: true },
    { id: "docs", label: "Docs", pinned: true },
    { id: "sheet", label: "Q3 Budget.xlsx", pinned: false },
    { id: "meet", label: "Design sync", pinned: false },
  ]);
  const [active, setActive] = useState("mail");
  const toggle = (id: string) => setTabs((ts) => ts.map((t) => (t.id === id ? { ...t, pinned: !t.pinned } : t)));
  const pinned = tabs.filter((t) => t.pinned);
  const rest = tabs.filter((t) => !t.pinned);
  return (
    <Stage hint="Click the pin to shrink a tab to an icon; pinned tabs stay left.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-end gap-0.5 overflow-x-auto border-b border-border bg-muted/40 px-2 pt-2">
          {pinned.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              title={t.label}
              className={`relative rounded-t-lg p-2 transition-colors ${active === t.id ? "bg-card text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <HugeiconsIcon icon={File01Icon} size={14} />
              <span
                role="button"
                aria-label={`Unpin ${t.label}`}
                onClick={(e) => { e.stopPropagation(); toggle(t.id); }}
                className="absolute -right-0.5 -top-0.5 rounded-full bg-primary p-0.5 text-primary-foreground"
              >
                <HugeiconsIcon icon={PinIcon} size={8} />
              </span>
            </button>
          ))}
          {rest.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`group flex items-center gap-1.5 whitespace-nowrap rounded-t-lg px-3 py-2 text-[12px] transition-colors ${active === t.id ? "bg-card font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t.label}
              <span
                role="button"
                aria-label={`Pin ${t.label}`}
                onClick={(e) => { e.stopPropagation(); toggle(t.id); }}
                className="rounded p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100"
              >
                <HugeiconsIcon icon={PinIcon} size={10} />
              </span>
            </button>
          ))}
        </div>
        <p className="p-3.5 text-[12.5px] text-muted-foreground">
          <b className="font-semibold text-foreground">{tabs.find((t) => t.id === active)?.label}</b> is focused. {pinned.length} pinned.
        </p>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* ArrowKeysTabs: arrow keys move the active tab (roving focus demo)    */

const ARROW_TABS = ["Home", "Products", "About", "Contact"];

export function ArrowKeysTabs() {
  const [idx, setIdx] = useState(0);
  const step = (d: number) => setIdx((i) => (i + d + ARROW_TABS.length) % ARROW_TABS.length);
  return (
    <Stage hint="Use the arrow buttons or left/right keys after focusing the strip.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div
          role="tablist"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          className="flex items-center gap-1 rounded-lg bg-muted/60 p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <button aria-label="Previous tab" onClick={() => step(-1)} className="rounded-md p-1.5 text-muted-foreground transition-all hover:bg-background hover:text-foreground active:scale-90">
            <HugeiconsIcon icon={ChevronLeftIcon} size={13} />
          </button>
          {ARROW_TABS.map((t, i) => (
            <button
              key={t}
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={`relative flex-1 rounded-md py-1.5 text-[12px] transition-colors ${i === idx ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {i === idx && <motion.span layoutId="ak-pill" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
          <button aria-label="Next tab" onClick={() => step(1)} className="rounded-md p-1.5 text-muted-foreground transition-all hover:bg-background hover:text-foreground active:scale-90">
            <HugeiconsIcon icon={ChevronRightIcon} size={13} />
          </button>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-3 text-[12.5px] text-muted-foreground">
          Showing <b className="font-semibold text-foreground">{ARROW_TABS[idx]}</b> ({idx + 1} of {ARROW_TABS.length}).
        </p>
      </div>
    </Stage>
  );
}
