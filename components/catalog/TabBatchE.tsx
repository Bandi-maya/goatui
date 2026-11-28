"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Analytics01Icon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Home01Icon,
  MusicNote01Icon,
  Notification02Icon,
  Search01Icon,
  Settings01Icon,
  UserIcon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const spring = { type: "spring", stiffness: 500, damping: 35 } as const;

function Panel({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      key={title}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: EASE_OUT }}
      className="rounded-lg border border-border bg-background p-4"
    >
      <p className="text-[13px] font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-[12px] leading-5 text-muted-foreground">{desc}</p>
    </motion.div>
  );
}

/* 1 ----------------------------------------------------------------- */
/* BrowserTabs: chrome-style tabs with close and add                    */

let tabSeq = 4;

export function BrowserTabs() {
  const [tabs, setTabs] = useState([
    { id: 1, title: "Components" },
    { id: 2, title: "Docs" },
    { id: 3, title: "Changelog" },
  ]);
  const [active, setActive] = useState(1);
  const close = (id: number) => {
    setTabs((t) => {
      const next = t.filter((x) => x.id !== id);
      if (active === id && next.length) setActive(next[Math.max(0, next.length - 1)].id);
      return next;
    });
  };
  const add = () => {
    const id = ++tabSeq;
    setTabs((t) => [...t, { id, title: `New tab ${id}` }]);
    setActive(id);
  };
  const current = tabs.find((t) => t.id === active);
  return (
    <div className="flex h-[260px] w-full max-w-[420px] flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-sm">
      <div className="flex items-end gap-0.5 bg-muted/60 px-2 pt-1.5">
        <div className="flex min-w-0 flex-1 items-end gap-0.5 overflow-x-auto">
          {tabs.map((t) => {
            const on = active === t.id;
            return (
              <div
                key={t.id}
                role="tab"
                aria-selected={on}
                tabIndex={0}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => e.key === "Enter" && setActive(t.id)}
                className={`group flex h-9 min-w-0 max-w-36 flex-none cursor-pointer items-center gap-1.5 rounded-t-lg px-3 text-[12.5px] transition-colors ${
                  on ? "bg-card font-medium" : "text-muted-foreground hover:bg-card/60"
                }`}
              >
                <span className="truncate">{t.title}</span>
                <button
                  aria-label={`Close ${t.title}`}
                  onClick={(e) => { e.stopPropagation(); close(t.id); }}
                  className={`rounded p-0.5 transition-all hover:bg-muted active:scale-90 ${on ? "opacity-60 hover:opacity-100" : "opacity-0 group-hover:opacity-60"}`}
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={11} strokeWidth={2} />
                </button>
              </div>
            );
          })}
        </div>
        <button aria-label="New tab" onClick={add} className="mb-1 flex h-7 w-7 flex-none items-center justify-center rounded-md text-muted-foreground transition-all hover:bg-card hover:text-foreground active:scale-90">
          <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2} />
        </button>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="text-center"
          >
            <p className="text-sm font-semibold">{current ? current.title : "No tabs"}</p>
            <p className="text-xs text-muted-foreground">{current ? "Tab content renders here." : "Open a new tab with +."}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 2 ----------------------------------------------------------------- */
/* IconRailTabs: vertical icon tabs with sliding indicator              */

const RAIL = [
  { id: "home", icon: Home01Icon, label: "Home" },
  { id: "search", icon: Search01Icon, label: "Search" },
  { id: "alerts", icon: Notification02Icon, label: "Alerts" },
  { id: "wallet", icon: Wallet01Icon, label: "Wallet" },
  { id: "profile", icon: UserIcon, label: "Profile" },
];

export function IconRailTabs() {
  const [active, setActive] = useState("home");
  const cur = RAIL.find((r) => r.id === active)!;
  return (
    <div className="flex h-[280px] w-full max-w-[340px] overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-sm">
      <div className="flex w-14 flex-none flex-col items-center gap-1 border-r border-border bg-muted/40 py-2">
        {RAIL.map((r) => {
          const on = active === r.id;
          return (
            <button
              key={r.id}
              title={r.label}
              aria-label={r.label}
              onClick={() => setActive(r.id)}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {on && <motion.span layoutId="railtabs" transition={spring} className="absolute inset-0 rounded-xl bg-primary shadow" />}
              <span className="relative z-10"><HugeiconsIcon icon={r.icon} size={17} strokeWidth={1.8} /></span>
            </button>
          );
        })}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <p className="text-sm font-semibold">{cur.label}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">The {cur.label.toLowerCase()} panel slides in as the rail indicator moves.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 3 ----------------------------------------------------------------- */
/* CountBadgeTabs: badges that clear when the tab is opened             */

const FEED = [
  { id: "mentions", label: "Mentions", count: 5 },
  { id: "replies", label: "Replies", count: 2 },
  { id: "system", label: "System", count: 0 },
];

export function CountBadgeTabs() {
  const [active, setActive] = useState("mentions");
  const [seen, setSeen] = useState<string[]>([]);
  const open = (id: string) => {
    setActive(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };
  const cur = FEED.find((f) => f.id === active)!;
  const unread = (f: (typeof FEED)[number]) => (seen.includes(f.id) ? 0 : f.count);
  return (
    <div className="flex h-[260px] w-full max-w-[360px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="flex gap-1 border-b border-border pb-2">
        {FEED.map((f) => {
          const on = active === f.id;
          const n = unread(f);
          return (
            <button
              key={f.id}
              onClick={() => open(f.id)}
              className={`relative flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-medium transition-all active:scale-95 ${on ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-muted"}`}
            >
              {f.label}
              <AnimatePresence>
                {n > 0 && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={spring}
                    className="flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-destructive-foreground"
                  >
                    {n}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-2 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active + String(seen.includes(active))}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <p className="text-sm font-semibold">{cur.label}</p>
            <p className="text-xs text-muted-foreground">
              {cur.count === 0 ? "Nothing new here." : seen.includes(cur.id) ? `All ${cur.count} ${cur.label.toLowerCase()} read.` : `${cur.count} unread - badge clears when you open the tab.`}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 4 ----------------------------------------------------------------- */
/* EqualizerTabs: active tab plays an animated equalizer                */

const STATIONS = [
  { id: "focus", label: "Focus" },
  { id: "lofi", label: "Lo-fi" },
  { id: "jazz", label: "Jazz" },
  { id: "rain", label: "Rain" },
];

function Eq() {
  return (
    <span className="flex h-3 items-end gap-[2px]">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ height: [3, 11, 5, 12, 3] }}
          transition={{ repeat: Infinity, duration: 0.9 + i * 0.17, ease: "easeInOut" }}
          className="w-[2.5px] rounded-full bg-primary-foreground"
        />
      ))}
    </span>
  );
}

export function EqualizerTabs() {
  const [active, setActive] = useState("lofi");
  const cur = STATIONS.find((s) => s.id === active)!;
  return (
    <div className="flex h-[260px] w-full max-w-[360px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="grid grid-cols-4 gap-1">
        {STATIONS.map((s) => {
          const on = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`relative flex h-10 flex-col items-center justify-center gap-0.5 rounded-lg text-[12px] font-medium transition-all active:scale-95 ${on ? "text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
            >
              {on && <motion.span layoutId="eqtabs" transition={spring} className="absolute inset-0 rounded-lg bg-primary shadow" />}
              <span className="relative z-10 flex items-center gap-1">
                <HugeiconsIcon icon={MusicNote01Icon} size={12} strokeWidth={2} />
                {s.label}
              </span>
              <span className="relative z-10 h-3">{on && <Eq />}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-2 text-center">
        <p className="text-sm font-semibold">{cur.label} radio</p>
        <p className="text-xs text-muted-foreground">The equalizer animates only on the playing tab.</p>
      </div>
    </div>
  );
}

/* 5 ----------------------------------------------------------------- */
/* ScrollChipTabs: horizontally scrolling chips with edge fades         */

const CHIPS = ["All", "Buttons", "Cards", "Modals", "Navbars", "Tables", "Charts", "Forms", "Toasts", "Tabs", "Loaders", "Badges"];

export function ScrollChipTabs() {
  const [active, setActive] = useState("All");
  const [start, setStart] = useState(0);
  const WIN = 3;
  const visible = CHIPS.slice(start, start + WIN);
  return (
    <div className="flex h-[240px] w-full max-w-[320px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="flex items-center gap-1">
        <button
          onClick={() => setStart((s) => Math.max(0, s - 1))}
          disabled={start === 0}
          aria-label="Previous chips"
          className="shrink-0 rounded-full border border-border p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90 disabled:opacity-35"
        >
          <HugeiconsIcon icon={ChevronLeftIcon} size={12} />
        </button>
        <div className="flex min-w-0 flex-1 justify-center gap-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((c) => {
              const on = active === c;
              return (
                <motion.button
                  key={c}
                  layout
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  onClick={() => setActive(c)}
                  className={`flex h-8 shrink-0 items-center rounded-full px-3 text-[12px] font-medium transition-all active:scale-95 ${
                    on ? "bg-primary text-primary-foreground shadow" : "border border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
        <button
          onClick={() => setStart((s) => Math.min(CHIPS.length - WIN, s + 1))}
          disabled={start >= CHIPS.length - WIN}
          aria-label="Next chips"
          className="shrink-0 rounded-full border border-border p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90 disabled:opacity-35"
        >
          <HugeiconsIcon icon={ChevronRightIcon} size={12} />
        </button>
      </div>
      <div className="flex items-center justify-between pt-1.5">
        <span className="text-[9.5px] tabular-nums text-muted-foreground">{start + 1}-{Math.min(start + WIN, CHIPS.length)} of {CHIPS.length}</span>
        <span className="flex gap-0.5">
          {CHIPS.map((c, i) => (
            <span key={c} className={`h-1 w-1 rounded-full ${i >= start && i < start + WIN ? "bg-primary/60" : "bg-muted-foreground/25"}`} />
          ))}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-2 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <p className="text-sm font-semibold">{active}</p>
            <p className="text-xs text-muted-foreground">Arrows page the chip row; the filter still switches.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* 6 ----------------------------------------------------------------- */
/* KeyboardCycleTabs: number shortcuts switch tabs                      */

const SHORT = [
  { id: "general", label: "General" },
  { id: "account", label: "Account" },
  { id: "privacy", label: "Privacy" },
  { id: "advanced", label: "Advanced" },
];

export function KeyboardCycleTabs() {
  const [active, setActive] = useState("general");
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= SHORT.length) setActive(SHORT[n - 1].id);
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);
  return (
    <div className="flex h-[250px] w-full max-w-[380px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="flex gap-1">
        {SHORT.map((s, i) => {
          const on = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`relative flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg text-[12px] font-medium transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {on && <motion.span layoutId="kbtabs" transition={spring} className="absolute inset-0 rounded-lg bg-accent" />}
              <span className="relative z-10">{s.label}</span>
              <kbd className={`relative z-10 hidden rounded border px-1 text-[9px] sm:inline ${on ? "border-border bg-background text-muted-foreground" : "border-border text-muted-foreground"}`}>{i + 1}</kbd>
            </button>
          );
        })}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 p-2 text-center">
        <p className="text-sm font-semibold">{SHORT.find((s) => s.id === active)!.label} settings</p>
        <p className="text-xs text-muted-foreground">Press 1-4 to switch without the mouse.</p>
      </div>
    </div>
  );
}

/* 7 ----------------------------------------------------------------- */
/* CardDeckTabs: tabs as a fanned deck, active card lifts               */

const DECK = [
  { id: "visa", label: "Visa", tail: "4242" },
  { id: "mc", label: "Mastercard", tail: "5577" },
  { id: "amex", label: "Amex", tail: "0005" },
];

export function CardDeckTabs() {
  const [active, setActive] = useState("visa");
  return (
    <div className="flex h-[280px] w-full max-w-[360px] flex-col items-center justify-center gap-4 rounded-xl border border-border bg-background p-4">
      <div className="flex items-end">
        {DECK.map((c, i) => {
          const on = active === c.id;
          return (
            <motion.button
              key={c.id}
              onClick={() => setActive(c.id)}
              animate={{ y: on ? -10 : 0, rotate: (i - 1) * 4, scale: on ? 1.04 : 1 }}
              transition={spring}
              style={{ marginLeft: i ? -18 : 0, zIndex: on ? 10 : i }}
              className={`flex h-24 w-32 flex-col justify-between rounded-xl border p-2.5 text-left shadow-md transition-colors ${
                on ? "border-primary bg-card" : "border-border bg-muted"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className={`text-[11px] font-bold ${on ? "text-foreground" : "text-muted-foreground"}`}>{c.label}</span>
                <HugeiconsIcon icon={Wallet01Icon} size={14} className={on ? "text-primary" : "text-muted-foreground"} />
              </span>
              <span className="text-[11px] tracking-widest text-muted-foreground">•• {c.tail}</span>
            </motion.button>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">Paying with <b className="font-semibold text-foreground">{DECK.find((c) => c.id === active)!.label}</b> •• {DECK.find((c) => c.id === active)!.tail}</p>
    </div>
  );
}

/* 8 ----------------------------------------------------------------- */
/* AnalyticsRangeTabs: period switcher with animated chart bars         */

const RANGES = [
  { id: "7d", label: "7D", bars: [30, 45, 38, 60, 52, 70, 64] },
  { id: "30d", label: "30D", bars: [50, 35, 62, 44, 71, 58, 66] },
  { id: "90d", label: "90D", bars: [42, 58, 36, 66, 48, 60, 74] },
];

export function AnalyticsRangeTabs() {
  const [active, setActive] = useState("7d");
  const cur = RANGES.find((r) => r.id === active)!;
  return (
    <div className="flex h-[260px] w-full max-w-[340px] flex-col rounded-xl border border-border bg-card p-3.5 text-foreground shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold">Revenue</p>
        <div className="flex gap-0.5 rounded-lg border border-border bg-background p-0.5">
          {RANGES.map((r) => {
            const on = active === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={`relative flex h-7 w-10 items-center justify-center rounded-md text-[11px] font-semibold transition-colors ${on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {on && <motion.span layoutId="rangeTabs" transition={spring} className="absolute inset-0 rounded-md bg-primary" />}
                <span className="relative z-10">{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex flex-1 items-end justify-between gap-2 px-1">
        {cur.bars.map((b, i) => (
          <motion.span
            key={`${active}-${i}`}
            initial={{ height: 4 }}
            animate={{ height: `${b}%` }}
            transition={{ duration: 0.35, ease: EASE_OUT, delay: i * 0.03 }}
            className="w-full rounded-t-md bg-primary/80"
          />
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Bars re-animate when the range changes.</p>
    </div>
  );
}
