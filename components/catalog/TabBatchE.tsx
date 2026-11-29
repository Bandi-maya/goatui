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

/* 3 ----------------------------------------------------------------- */
/* CountBadgeTabs: badges that clear when the tab is opened             */

const FEED = [
  { id: "mentions", label: "Mentions", count: 5 },
  { id: "replies", label: "Replies", count: 2 },
  { id: "system", label: "System", count: 0 },
];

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

/* 6 ----------------------------------------------------------------- */
/* KeyboardCycleTabs: number shortcuts switch tabs                      */

const SHORT = [
  { id: "general", label: "General" },
  { id: "account", label: "Account" },
  { id: "privacy", label: "Privacy" },
  { id: "advanced", label: "Advanced" },
];

/* 7 ----------------------------------------------------------------- */
/* CardDeckTabs: tabs as a fanned deck, active card lifts               */

const DECK = [
  { id: "visa", label: "Visa", tail: "4242" },
  { id: "mc", label: "Mastercard", tail: "5577" },
  { id: "amex", label: "Amex", tail: "0005" },
];

/* 8 ----------------------------------------------------------------- */
/* AnalyticsRangeTabs: period switcher with animated chart bars         */

const RANGES = [
  { id: "7d", label: "7D", bars: [30, 45, 38, 60, 52, 70, 64] },
  { id: "30d", label: "30D", bars: [50, 35, 62, 44, 71, 58, 66] },
  { id: "90d", label: "90D", bars: [42, 58, 36, 66, 48, 60, 74] },
];

