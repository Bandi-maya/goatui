"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowDown01Icon,
  Calendar03Icon,
  File01Icon,
  Folder01Icon,
  FormIcon,
  GitBranchIcon,
  GlobeIcon,
  GridViewIcon,
  LeftToRightListDashIcon,
  Link01Icon,
  LockIcon,
  PlayIcon,
  Search01Icon,
  SheetIcon,
  TextFontIcon,
  Tick01Icon,
  TimelineIcon,
} from "@hugeicons/core-free-icons";

/* Batch 13 - Menus. Kowalski: origin-at-trigger entries, ease-out,      */
/* press states. Popovers w-52 max-w-full for narrow 360 cells.          */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className={`relative flex flex-1 ${top ? "items-start pt-2" : "items-center"} justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30`}>
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const pop =
  "absolute z-30 w-52 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-xl";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";

function PopMenu({ children, up }: { children: React.ReactNode; up?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -3 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -3 }}
      transition={{ duration: 0.15, ease: EASE_OUT }}
      style={{ transformOrigin: up ? "100% 100%" : "100% 0%" }}
      className={`${pop} right-0 ${up ? "bottom-full mb-1" : "top-full mt-1"}`}
    >
      {children}
    </motion.div>
  );
}

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1 ----------------------------------------------------------------- */
/* VisibilitySelectMenu: public/unlisted/private with a state badge      */

const VISIBILITY = [
  { id: "public", label: "Public", desc: "Anyone on the web", icon: GlobeIcon },
  { id: "unlisted", label: "Unlisted", desc: "Anyone with the link", icon: Link01Icon },
  { id: "private", label: "Private", desc: "Only you and guests", icon: LockIcon },
] as const;

export function VisibilitySelectMenu() {
  const [open, setOpen] = useState(false);
  const [vis, setVis] = useState<(typeof VISIBILITY)[number]["id"]>("unlisted");
  const v = VISIBILITY.find((x) => x.id === vis)!;
  return (
    <Stage hint="Change who can see the doc; the badge follows the choice.">
      <div className="w-full max-w-[360px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground">Q3 launch plan</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${vis === "private" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : vis === "public" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400"}`}>
            {v.label}
          </span>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <HugeiconsIcon icon={v.icon} size={12} />
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {VISIBILITY.map((o) => (
                    <button key={o.id} onClick={() => { setVis(o.id); setOpen(false); }} className={item}>
                      <HugeiconsIcon icon={o.icon} size={13} className="shrink-0 text-muted-foreground" />
                      <span className="flex-1">
                        <span className="block font-medium leading-4">{o.label}</span>
                        <span className="block text-[10px] text-muted-foreground">{o.desc}</span>
                      </span>
                      {vis === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          Currently <b className="font-semibold text-foreground">{v.label.toLowerCase()}</b>: {v.desc.toLowerCase()}.
        </p>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* ViewSwitcherMenu: board/list/calendar/timeline views swap content     */

const VIEWS = [
  { id: "board", label: "Board", icon: GridViewIcon },
  { id: "list", label: "List", icon: LeftToRightListDashIcon },
  { id: "calendar", label: "Calendar", icon: Calendar03Icon },
  { id: "timeline", label: "Timeline", icon: TimelineIcon },
] as const;

export function ViewSwitcherMenu() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("board");
  const v = VIEWS.find((x) => x.id === view)!;
  return (
    <Stage hint="Switch the project view; the mock content changes shape.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-foreground">Sprint 14</p>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <HugeiconsIcon icon={v.icon} size={12} /> {v.label}
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {VIEWS.map((o) => (
                    <button key={o.id} onClick={() => { setView(o.id); setOpen(false); }} className={item}>
                      <HugeiconsIcon icon={o.icon} size={13} className="text-muted-foreground" />
                      <span className="flex-1">{o.label}</span>
                      {view === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16, ease: EASE_OUT }}>
            {view === "board" && (
              <div className="grid grid-cols-3 gap-1.5">
                {["To do", "Doing", "Done"].map((c) => (
                  <div key={c} className="rounded-lg bg-muted/60 p-1.5">
                    <p className="mb-1 text-[9.5px] font-semibold uppercase tracking-wide text-muted-foreground">{c}</p>
                    <div className="mb-1 h-6 rounded bg-background/80" />
                    <div className="h-6 rounded bg-background/80" />
                  </div>
                ))}
              </div>
            )}
            {view === "list" && (
              <div className="space-y-1">
                {["Update hero copy", "Fix billing webhook", "Ship template gallery"].map((t) => (
                  <div key={t} className="flex items-center gap-2 rounded-lg bg-muted/60 px-2 py-1.5 text-[11.5px] text-foreground">
                    <span className="h-2.5 w-2.5 rounded-sm border border-muted-foreground/40" /> {t}
                  </div>
                ))}
              </div>
            )}
            {view === "calendar" && (
              <div className="grid grid-cols-7 gap-0.5 rounded-lg bg-muted/60 p-2">
                {Array.from({ length: 21 }, (_, i) => (
                  <span key={i} className={`flex h-5 items-center justify-center rounded text-[9px] ${[3, 9, 15].includes(i) ? "bg-primary font-bold text-primary-foreground" : "text-muted-foreground"}`}>{i + 1}</span>
                ))}
              </div>
            )}
            {view === "timeline" && (
              <div className="space-y-1.5 rounded-lg bg-muted/60 p-2">
                {[70, 45, 85].map((w, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="w-8 text-[9px] text-muted-foreground">W{i + 2}</span>
                    <div className="h-3 rounded-full bg-primary/30" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* BranchPickerMenu: git branch picker with search and new-branch row    */

const BRANCHES = ["main", "develop", "feat/nav-rework", "fix/cart-badge", "release/2.4"];

export function BranchPickerMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [current, setCurrent] = useState("main");
  const matches = BRANCHES.filter((b) => b.includes(q.toLowerCase()));
  return (
    <Stage top hint="Search branches, switch current, or create a new one.">
      <div className="w-full max-w-[360px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <HugeiconsIcon icon={GitBranchIcon} size={14} className="text-muted-foreground" />
          <span className="relative flex-1">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={`${triggerBtn} w-full justify-between`}>
              <span className="truncate font-mono text-[11px]">{current}</span>
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  <span className="block border-b border-border p-1">
                    <span className="relative block">
                      <HugeiconsIcon icon={Search01Icon} size={11} className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Find a branch"
                        className="h-7 w-full rounded-md border border-input bg-background pl-6 pr-2 text-[11.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                      />
                    </span>
                  </span>
                  <span className="block max-h-28 overflow-y-auto py-0.5">
                    {matches.map((b) => (
                      <button key={b} onClick={() => { setCurrent(b); setOpen(false); setQ(""); }} className={`${item} font-mono text-[11px]`}>
                        <span className="flex-1 truncate">{b}</span>
                        {current === b && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                      </button>
                    ))}
                    {matches.length === 0 && <span className="block px-2 py-2 text-[11px] text-muted-foreground">No branch matches.</span>}
                  </span>
                  <button onClick={() => { if (q.trim()) { setCurrent(q.trim()); setOpen(false); setQ(""); } }} className={`${item} border-t border-border font-sans text-primary`}>
                    <HugeiconsIcon icon={Add01Icon} size={12} /> New branch{q.trim() ? `: ${q.trim()}` : ""}
                  </button>
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="mt-2.5 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          On <b className="font-mono text-[11px] font-semibold text-foreground">{current}</b>, 3 commits ahead.
        </p>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* EnvironmentSwitchMenu: prod/staging/dev switcher with status dots     */

const ENVS = [
  { id: "production", label: "Production", sub: "goat-ui.dev", dot: "bg-emerald-500", warn: false },
  { id: "staging", label: "Staging", sub: "staging.goat-ui.dev", dot: "bg-amber-500", warn: false },
  { id: "development", label: "Development", sub: "localhost:3000", dot: "bg-sky-500", warn: true },
] as const;

export function EnvironmentSwitchMenu() {
  const [open, setOpen] = useState(false);
  const [env, setEnv] = useState<(typeof ENVS)[number]["id"]>("production");
  const e = ENVS.find((x) => x.id === env)!;
  return (
    <Stage hint="Switch deploy target; the header shows where you are.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">G</span>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <span className={`h-1.5 w-1.5 rounded-full ${e.dot}`} /> {e.label}
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {ENVS.map((o) => (
                    <button key={o.id} onClick={() => { setEnv(o.id); setOpen(false); }} className={item}>
                      <span className={`h-2 w-2 shrink-0 rounded-full ${o.dot}`} />
                      <span className="flex-1">
                        <span className="block font-medium leading-4">{o.label}</span>
                        <span className="block font-mono text-[10px] text-muted-foreground">{o.sub}</span>
                      </span>
                      {env === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <div className={`mt-2.5 flex items-center gap-2 rounded-lg p-2.5 text-[11.5px] ${env === "development" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" : "bg-muted/60 text-muted-foreground"}`}>
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${e.dot}`} />
          <span className="truncate">
            Viewing <b className="font-mono text-[11px] font-semibold text-foreground">{e.sub}</b>
            {env === "development" && <span className="font-medium"> - changes are not live</span>}
          </span>
        </div>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* PlaybackSpeedMenu: speed picker on a mock media player bar            */

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function PlaybackSpeedMenu() {
  const [open, setOpen] = useState(false);
  const [speed, setSpeed] = useState(1);
  const base = 184; // seconds
  const t = Math.round(base / speed);
  const mm = Math.floor(t / 60);
  const ss = String(t % 60).padStart(2, "0");
  return (
    <Stage hint="Pick a speed; the remaining time scales with it.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-muted to-muted/40">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm">
            <HugeiconsIcon icon={PlayIcon} size={16} />
          </span>
        </div>
        <div className="mt-2.5 h-1 rounded-full bg-muted">
          <motion.div className="h-1 rounded-full bg-primary" animate={{ width: `${(1 / speed) * 34 + 8}%` }} transition={{ duration: 0.25, ease: EASE_OUT }} />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10.5px] tabular-nums text-muted-foreground">{mm}:{ss} left</span>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              {speed}x
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu up>
                  {SPEEDS.map((s) => (
                    <button key={s} onClick={() => { setSpeed(s); setOpen(false); }} className={item}>
                      <span className="flex-1 tabular-nums">{s}x</span>
                      {s === 1 && <span className="text-[10px] text-muted-foreground">Normal</span>}
                      {speed === s && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* QualitySelectMenu: video quality with HD badges                       */

const QUALITIES = [
  { id: "auto", label: "Auto", note: "Adjusts to connection", hd: false },
  { id: "1080", label: "1080p", note: "", hd: true },
  { id: "720", label: "720p", note: "", hd: true },
  { id: "480", label: "480p", note: "", hd: false },
  { id: "360", label: "360p", note: "", hd: false },
] as const;

export function QualitySelectMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState<(typeof QUALITIES)[number]["id"]>("auto");
  const c = QUALITIES.find((x) => x.id === q)!;
  return (
    <Stage hint="Choose stream quality; the player reads out the pick.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex h-20 flex-col items-center justify-center gap-1.5 rounded-lg bg-gradient-to-br from-muted to-muted/40">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm">
            <HugeiconsIcon icon={PlayIcon} size={14} />
          </span>
          <span className="rounded bg-background/80 px-1.5 py-0.5 text-[10px] font-bold text-foreground shadow-sm">
            {c.id === "auto" ? "Auto (1080p)" : c.label}
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <p className="text-[11.5px] text-muted-foreground">
            Streaming at <b className="font-semibold text-foreground">{c.id === "auto" ? "1080p (auto)" : c.label}</b>
          </p>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              Quality
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu up>
                  {QUALITIES.map((o) => (
                    <button key={o.id} onClick={() => { setQ(o.id); setOpen(false); }} className={item}>
                      <span className="flex-1 font-medium">
                        {o.label}
                        {o.hd && <span className="ml-1 rounded bg-primary/10 px-1 py-px text-[9px] font-bold text-primary">HD</span>}
                        {o.note && <span className="block text-[10px] font-normal text-muted-foreground">{o.note}</span>}
                      </span>
                      {q === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* FontSizeMenu: S/M/L/XL scales sample text live                        */

const SIZES = [
  { id: "S", pt: "text-[11px]", line: "leading-4" },
  { id: "M", pt: "text-[13px]", line: "leading-5" },
  { id: "L", pt: "text-[15px]", line: "leading-6" },
  { id: "XL", pt: "text-[17px]", line: "leading-7" },
] as const;

export function FontSizeMenu() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<(typeof SIZES)[number]["id"]>("M");
  const s = SIZES.find((x) => x.id === size)!;
  return (
    <Stage hint="Resize the reader text live from the Aa menu.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-foreground">Design notes</p>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <HugeiconsIcon icon={TextFontIcon} size={13} />
              <HugeiconsIcon icon={ArrowDown01Icon} size={11} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {SIZES.map((o) => (
                    <button key={o.id} onClick={() => { setSize(o.id); setOpen(false); }} className={item}>
                      <span className="flex-1 font-medium">
                        {o.id} <span className="text-[10px] font-normal text-muted-foreground">{o.id === "M" ? "- default" : ""}</span>
                      </span>
                      {size === o.id && <HugeiconsIcon icon={Tick01Icon} size={12} className="text-primary" />}
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <motion.div layout transition={{ duration: 0.25, ease: EASE_OUT }} className="rounded-lg bg-muted/60 p-2.5">
          <p className={`${s.pt} ${s.line} text-foreground transition-all duration-200`}>
            Menus should open toward the space they have, animate from their trigger, and close without leaving the layout shifted.
          </p>
        </motion.div>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* CreateNewMenu: create doc/sheet/form/folder; new chip appears         */

const CREATE = [
  { id: "Doc", icon: File01Icon, desc: "Blank document" },
  { id: "Sheet", icon: SheetIcon, desc: "Spreadsheet" },
  { id: "Form", icon: FormIcon, desc: "Collect responses" },
  { id: "Folder", icon: Folder01Icon, desc: "Organize files" },
] as const;

export function CreateNewMenu() {
  const [open, setOpen] = useState(false);
  const [made, setMade] = useState<string[]>(["Roadmap"]);
  const [n, setN] = useState(1);
  return (
    <Stage top hint="Create items from the + menu; they land in the list.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12.5px] font-semibold text-foreground">My drive</p>
          <span className="relative">
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
              <HugeiconsIcon icon={Add01Icon} size={12} /> New
            </button>
            <AnimatePresence>
              {open && (
                <PopMenu>
                  {CREATE.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { setMade([...made, `${c.id} ${n}`]); setN(n + 1); setOpen(false); }}
                      className={item}
                    >
                      <HugeiconsIcon icon={c.icon} size={13} className="shrink-0 text-muted-foreground" />
                      <span className="flex-1">
                        <span className="block font-medium leading-4">{c.id}</span>
                        <span className="block text-[10px] text-muted-foreground">{c.desc}</span>
                      </span>
                    </button>
                  ))}
                </PopMenu>
              )}
            </AnimatePresence>
          </span>
        </div>
        <ul className="max-h-[220px] space-y-1 overflow-y-auto">
          <AnimatePresence initial={false}>
            {made.map((m) => (
              <motion.li
                key={m}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex items-center gap-2 rounded-lg bg-muted/60 px-2 py-1.5 text-[11.5px] text-foreground"
              >
                <HugeiconsIcon icon={m.startsWith("Folder") ? Folder01Icon : m.startsWith("Sheet") ? SheetIcon : m.startsWith("Form") ? FormIcon : File01Icon} size={12} className="text-muted-foreground" />
                <span className="flex-1 truncate">{m}</span>
                <span className="text-[9.5px] text-muted-foreground">just now</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </Stage>
  );
}
