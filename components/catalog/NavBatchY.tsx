"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArchiveIcon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  BoldIcon,
  BookOpen01Icon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Clock01Icon,
  CloudIcon,
  DatabaseIcon,
  Delete02Icon,
  File01Icon,
  Folder01Icon,
  Home01Icon,
  InboxIcon,
  ItalicIcon,
  Link01Icon,
  Search01Icon,
  Settings01Icon,
  Ticket01Icon,
  UnderlineIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Batch 24 - Navigation. Kowalski: layoutId indicators, ease-out, press */
/* states. Chevrons only for directional controls. Every control works.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-3 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2 text-center text-[11px] text-muted-foreground sm:text-xs">{hint}</p>
    </div>
  );
}

const card = "w-full max-w-[260px] rounded-xl border border-border bg-card p-3";
const smallBtn = "flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium transition-all hover:bg-muted active:scale-95";

/* 1. Floating selection toolbar with real toggle states. */
export function FloatingSelectionToolbar() {
  const [fmt, setFmt] = useState<string[]>([]);
  const [linked, setLinked] = useState(false);
  const toggle = (k: string) => setFmt((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]));
  const tools = [
    ["b", BoldIcon], ["i", ItalicIcon], ["u", UnderlineIcon],
  ] as const;
  return (
    <Stage hint="Toggle bold/italic/underline and the sample text restyles for real; the link button marks it linked.">
      <div className="flex w-full max-w-[250px] flex-col items-center gap-3">
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          className="flex items-center gap-0.5 rounded-xl border border-border bg-popover p-1 shadow-lg shadow-black/5"
        >
          {tools.map(([k, Icon]) => (
            <button
              key={k}
              aria-label={`Toggle ${k}`}
              aria-pressed={fmt.includes(k)}
              onClick={() => toggle(k)}
              className={`rounded-lg p-1.5 transition-all active:scale-90 ${fmt.includes(k) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
            >
              <HugeiconsIcon icon={Icon} size={13} />
            </button>
          ))}
          <span className="mx-0.5 h-4 w-px bg-border" />
          <button
            aria-label="Toggle link"
            aria-pressed={linked}
            onClick={() => setLinked(!linked)}
            className={`rounded-lg p-1.5 transition-all active:scale-90 ${linked ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
          >
            <HugeiconsIcon icon={Link01Icon} size={13} />
          </button>
        </motion.div>
        <p
          className={`max-w-[220px] rounded-lg border border-border bg-background p-2.5 text-[12.5px] leading-relaxed ${fmt.includes("b") ? "font-bold" : ""} ${fmt.includes("i") ? "italic" : ""} ${fmt.includes("u") || linked ? "underline" : ""} ${linked ? "text-primary" : ""}`}
        >
          Selected text picks up every format the toolbar applies.
        </p>
      </div>
    </Stage>
  );
}

/* 2. Docs version nav: switching versions swaps the section list. */
export function DocsVersionNav() {
  const versions: Record<string, string[]> = {
    "v3.2": ["Getting started", "Streaming API", "Edge runtime", "Migrating from v2"],
    "v3.1": ["Getting started", "Streaming API", "Middleware"],
    "v2.x": ["Getting started", "Legacy routing", "Upgrading"],
  };
  const names = Object.keys(versions);
  const [ver, setVer] = useState(0);
  const [sec, setSec] = useState(0);
  return (
    <Stage hint="Version pills swap the whole section list; the current version carries a tag.">
      <div className={card}>
        <div className="flex gap-1">
          {names.map((v, i) => (
            <button
              key={v}
              onClick={() => { setVer(i); setSec(0); }}
              className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold transition-all active:scale-95 ${ver === i ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}
            >
              {v}
              {i === 0 && <span className="rounded-full bg-primary px-1 text-[8px] font-bold text-primary-foreground">latest</span>}
            </button>
          ))}
        </div>
        <div className="mt-2.5 h-[150px] border-t border-border pt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={ver}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {versions[names[ver]].map((s, i) => (
                <button key={s} onClick={() => setSec(i)} className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors ${sec === i ? "bg-primary/10 font-semibold" : "hover:bg-muted"}`}>
                  <HugeiconsIcon icon={BookOpen01Icon} size={12} className={sec === i ? "text-primary" : "text-muted-foreground"} />
                  {s}
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 3. Resizable sidebar: drag the handle, width follows. */
export function ResizableSidebarNav() {
  const [w, setW] = useState(170);
  const [sel, setSel] = useState(0);
  const items = [[Home01Icon, "Home"], [InboxIcon, "Inbox"], [File01Icon, "Docs"], [Settings01Icon, "Settings"]] as const;
  const drag = (e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = w;
    const move = (ev: PointerEvent) => setW(Math.min(230, Math.max(120, startW + ev.clientX - startX)));
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  return (
    <Stage hint="Drag the right edge: the sidebar resizes live between 120 and 230 px.">
      <div className="flex h-[190px] w-full max-w-[260px] items-stretch justify-center">
        <div className="flex flex-col rounded-l-xl border border-r-0 border-border bg-card p-2" style={{ width: w }}>
          {items.map(([Icon, label], i) => (
            <button key={label} onClick={() => setSel(i)} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors ${sel === i ? "bg-primary/10 font-semibold" : "hover:bg-muted"}`}>
              <HugeiconsIcon icon={Icon} size={12} className={sel === i ? "text-primary" : "text-muted-foreground"} />
              <span className="truncate">{label}</span>
            </button>
          ))}
          <p className="mt-auto px-2 pt-2 text-[9.5px] tabular-nums text-muted-foreground">{w}px wide</p>
        </div>
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          onPointerDown={drag}
          className="w-2 cursor-col-resize rounded-r-xl border border-l-0 border-border bg-muted transition-colors hover:bg-primary/30"
        />
      </div>
    </Stage>
  );
}

/* 4. Drill-in mobile nav with sliding levels. */
export function DrillInMobileNav() {
  const tree: Record<string, string[] | null> = {
    root: null,
    Products: ["Analytics", "Automations", "Integrations"],
    Resources: ["Guides", "API reference", "Changelog"],
    Company: ["About", "Careers"],
  };
  const roots = ["Products", "Resources", "Company"];
  const [stack, setStack] = useState<string[]>(["root"]);
  const level = stack[stack.length - 1];
  const items = level === "root" ? roots : tree[level] || [];
  return (
    <Stage hint="Tap a section to drill in; the chevron-left header slides back. Three real levels deep.">
      <div className="w-full max-w-[220px] overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center gap-1 border-b border-border px-2 py-1.5">
          {stack.length > 1 && (
            <button aria-label="Back" onClick={() => setStack((s) => s.slice(0, -1))} className="rounded-md p-1 transition-colors hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={ChevronLeftIcon} size={13} />
            </button>
          )}
          <p className="text-[11.5px] font-semibold">{level === "root" ? "Menu" : level}</p>
        </div>
        <div className="h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={level}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {items.map((it) => {
                const hasKids = !!tree[it];
                return (
                  <button
                    key={it}
                    onClick={() => hasKids && setStack((s) => [...s, it])}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] transition-colors hover:bg-muted active:bg-muted/70"
                  >
                    <span className="flex-1">{it}</span>
                    {hasKids ? (
                      <HugeiconsIcon icon={ChevronRightIcon} size={12} className="text-muted-foreground" />
                    ) : (
                      <span className="text-[9px] text-muted-foreground">open</span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 5. Selection context bar with real archive/delete. */
export function ContextSelectionBar() {
  const [rows, setRows] = useState(["Invoice 1042", "Invoice 1043", "Invoice 1044", "Invoice 1045"]);
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (r: string) => setSel((s) => (s.includes(r) ? s.filter((x) => x !== r) : [...s, r]));
  const act = (what: string) => {
    if (what === "delete" || what === "archive") setRows((rs) => rs.filter((r) => !sel.includes(r)));
    setSel([]);
  };
  return (
    <Stage hint="Check rows and the context bar slides in; Archive and Delete really remove them.">
      <div className="w-full max-w-[250px]">
        <AnimatePresence>
          {sel.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="mb-1.5 flex items-center gap-1.5 rounded-lg border border-border bg-popover px-2 py-1.5 shadow-sm"
            >
              <span className="flex-1 text-[11px] font-semibold">{sel.length} selected</span>
              <button onClick={() => act("archive")} className={smallBtn}><HugeiconsIcon icon={ArchiveIcon} size={10} /> Archive</button>
              <button onClick={() => act("delete")} className={`${smallBtn} text-red-600`}><HugeiconsIcon icon={Delete02Icon} size={10} /> Delete</button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="rounded-xl border border-border bg-card p-1.5">
          {rows.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">All handled</p>}
          {rows.map((r) => (
            <button key={r} onClick={() => toggle(r)} className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors ${sel.includes(r) ? "bg-primary/10" : "hover:bg-muted"}`}>
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${sel.includes(r) ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                {sel.includes(r) && <span className="text-[9px] font-bold">✓</span>}
              </span>
              {r}
            </button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 6. Pill sub-nav with a sliding indicator and switching content. */
export function SubNavPillRow() {
  const tabs = [
    ["Overview", "MRR is up 12% this month with churn holding at 2.1%."],
    ["Usage", "API calls crossed 1.2M this week, peaking on Thursday."],
    ["Billing", "Next invoice closes on the 1st. Two seats were added."],
  ] as const;
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="The pill indicator glides with layoutId; the content card follows the section.">
      <div className={card}>
        <div className="flex gap-0.5 rounded-full border border-border bg-muted/50 p-0.5">
          {tabs.map(([t], i) => (
            <button key={t} onClick={() => setSel(i)} className={`relative rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-colors ${sel === i ? "text-foreground" : "text-muted-foreground"}`}>
              {sel === i && <motion.span layoutId="subnav-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-background shadow-sm" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={sel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="mt-2.5 h-[110px] rounded-lg border border-dashed border-border bg-background p-3 text-[12px] leading-relaxed"
          >
            {tabs[sel][1]}
          </motion.p>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 7. Sidebar quota footer with a working upgrade. */
export function SidebarQuotaNav() {
  const [pro, setPro] = useState(false);
  const [sel, setSel] = useState(0);
  const items = [[Home01Icon, "Dashboard"], [DatabaseIcon, "Projects"], [Ticket01Icon, "Support"]] as const;
  return (
    <Stage hint="The quota meter is live: Upgrade flips the workspace to Pro and unlocks the bar.">
      <div className="flex h-[190px] w-full max-w-[230px] flex-col rounded-xl border border-border bg-card p-2">
        {items.map(([Icon, label], i) => (
          <button key={label} onClick={() => setSel(i)} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors ${sel === i ? "bg-primary/10 font-semibold" : "hover:bg-muted"}`}>
            <HugeiconsIcon icon={Icon} size={12} className={sel === i ? "text-primary" : "text-muted-foreground"} />
            {label}
          </button>
        ))}
        <div className="mt-auto rounded-lg border border-border bg-muted/40 p-2">
          {pro ? (
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-primary">
              <HugeiconsIcon icon={CloudIcon} size={12} /> Pro workspace - unlimited
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Storage</span><span className="tabular-nums">7.8 / 10 GB</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div layout transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full w-[78%] rounded-full bg-amber-500" />
              </div>
              <button onClick={() => setPro(true)} className="mt-1.5 flex w-full items-center justify-center gap-1 rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">
                <HugeiconsIcon icon={ArrowUp01Icon} size={10} /> Upgrade to Pro
              </button>
            </>
          )}
        </div>
      </div>
    </Stage>
  );
}

/* 8. Recently-viewed rail with per-item remove and clear all. */
export function RecentlyViewedRail() {
  const initial = ["Q3 report", "Launch plan", "Design audit", "Hiring brief"];
  const [items, setItems] = useState(initial);
  return (
    <Stage hint="X removes one card, Clear all empties the rail; the rail reflows, never stretches.">
      <div className="w-full max-w-[260px] rounded-xl border border-border bg-card p-3">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11.5px] font-semibold">
            <HugeiconsIcon icon={Clock01Icon} size={12} className="text-muted-foreground" /> Recently viewed
          </p>
          {items.length > 0 && (
            <button onClick={() => setItems([])} className={smallBtn}>Clear all</button>
          )}
        </div>
        <div className="mt-2 h-[130px] space-y-1 overflow-y-auto">
          <AnimatePresence>
            {items.length === 0 && <p className="px-2 py-4 text-center text-[11px] text-muted-foreground">History cleared</p>}
            {items.map((it) => (
              <motion.div
                key={it}
                layout
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5"
              >
                <HugeiconsIcon icon={File01Icon} size={12} className="text-muted-foreground" />
                <span className="flex-1 text-[11.5px]">{it}</span>
                <button aria-label={`Remove ${it}`} onClick={() => setItems((l) => l.filter((x) => x !== it))} className="rounded p-0.5 text-muted-foreground transition-colors hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={11} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {items.length < initial.length && items.length > 0 && (
          <p className="pt-1.5 text-[9.5px] text-muted-foreground">{initial.length - items.length} removed this session</p>
        )}
      </div>
    </Stage>
  );
}
