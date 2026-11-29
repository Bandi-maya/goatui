"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  File01Icon,
  Image01Icon,
  MusicNote01Icon,
  Tick01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 16 - Tabs. Kowalski: layoutId underlines, ease-out, press       */
/* states, transform-only motion. Strips scroll horizontally at 360.     */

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

function Swap({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.15, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* 1 ----------------------------------------------------------------- */
/* BadgeTabs: tabs with count badges that clear as you visit             */

const BADGE_TABS = [
  { id: "All", n: 0 },
  { id: "Comments", n: 4 },
  { id: "Mentions", n: 2 },
  { id: "Assigned", n: 7 },
] as const;

export function BadgeTabs() {
  const [tab, setTab] = useState<(typeof BADGE_TABS)[number]["id"]>("All");
  const [counts, setCounts] = useState<Record<string, number>>({ Comments: 4, Mentions: 2, Assigned: 7 });
  const pick = (id: string) => { setTab(id as typeof tab); setCounts((c) => ({ ...c, [id]: 0 })); };
  return (
    <Stage hint="Each tab's badge clears when you open it.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1 border-b border-border pb-px">
          {BADGE_TABS.map((t) => {
            const on = tab === t.id;
            const n = counts[t.id] ?? 0;
            return (
              <button
                key={t.id}
                onClick={() => pick(t.id)}
                className={`relative flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-medium transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t.id}
                {n > 0 && (
                  <span className={`flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold ${on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {n}
                  </span>
                )}
                {on && (
                  <motion.span
                    layoutId="badge-line"
                    className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-primary"
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="pt-2.5">
          <Swap id={tab}>
            <p className="rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
              {tab === "All" && "Everything, read and unread."}
              {tab !== "All" && (counts[tab] === 0 ? `${tab} is clear. Nothing waiting.` : `${counts[tab]} waiting in ${tab}.`)}
            </p>
          </Swap>
        </div>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* ScrollArrowTabs: long tab strip with working scroll arrows            */

const LONG_TABS = ["Overview", "Specs", "Reviews", "Gallery", "Pricing", "Support", "Compare", "Downloads"];

/* 3 ----------------------------------------------------------------- */
/* PricingTabs: monthly/yearly switch repricing the plan cards           */

const PLANS = [
  { id: "Solo", m: 8, y: 6 },
  { id: "Team", m: 20, y: 16 },
  { id: "Scale", m: 48, y: 39 },
] as const;

/* 4 ----------------------------------------------------------------- */
/* MediaTabs: Photos/Videos/Audio filter a mixed media grid              */

const MEDIA = [
  { n: "Cover shot", t: "photo" },
  { n: "Launch reel", t: "video" },
  { n: "Intro loop", t: "audio" },
  { n: "Mockup set", t: "photo" },
  { n: "Demo cut", t: "video" },
  { n: "Voice note", t: "audio" },
] as const;

const MEDIA_TABS = [
  { id: "all", label: "All" },
  { id: "photo", label: "Photos", icon: Image01Icon },
  { id: "video", label: "Videos", icon: Video01Icon },
  { id: "audio", label: "Audio", icon: MusicNote01Icon },
] as const;

export function MediaTabs() {
  const [tab, setTab] = useState<(typeof MEDIA_TABS)[number]["id"]>("all");
  const items = MEDIA.filter((m) => tab === "all" || m.t === tab);
  return (
    <Stage hint="Filter the shelf; tiles animate in and out.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2.5 flex flex-wrap gap-1">
          {MEDIA_TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${on ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {on && (
                  <motion.span
                    layoutId="media-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  />
                )}
                <span className="relative flex items-center gap-1">
                  {"icon" in t && t.icon && <HugeiconsIcon icon={t.icon} size={11} />}
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
        <motion.ul layout className="grid grid-cols-3 gap-1.5">
          <AnimatePresence mode="popLayout">
            {items.map((m) => (
              <motion.li
                key={m.n}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="flex h-14 flex-col items-center justify-center gap-1 rounded-lg bg-muted/60"
              >
                <HugeiconsIcon icon={m.t === "photo" ? Image01Icon : m.t === "video" ? Video01Icon : MusicNote01Icon} size={13} className="text-muted-foreground" />
                <span className="max-w-full truncate px-1 text-[9px] text-foreground">{m.n}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* StatsTabs: metric tabs swap a stat card with a mini bar chart         */

const STATS = [
  { id: "Revenue", value: "$48.2k", delta: "+12%", bars: [40, 55, 48, 66, 78] },
  { id: "Users", value: "9,214", delta: "+4%", bars: [30, 38, 44, 42, 52] },
  { id: "Churn", value: "1.8%", delta: "-0.3%", bars: [60, 52, 48, 40, 34] },
] as const;

/* 6 ----------------------------------------------------------------- */
/* NotificationTabs: Inbox/Mentions/Unread filter a message list         */

const NOTES = [
  { id: 1, t: "Priya mentioned you", kind: "mention", unread: true },
  { id: 2, t: "Build #482 passed", kind: "system", unread: true },
  { id: 3, t: "Arjun approved the PR", kind: "system", unread: false },
  { id: 4, t: "Sam mentioned you in Billing", kind: "mention", unread: true },
  { id: 5, t: "Weekly digest ready", kind: "system", unread: false },
] as const;

const NOTE_TABS = [
  { id: "inbox", label: "Inbox" },
  { id: "mentions", label: "Mentions" },
  { id: "unread", label: "Unread" },
] as const;

/* 7 ----------------------------------------------------------------- */
/* AccentColorTabs: swatch tabs recolor the preview card                 */

const ACCENTS = [
  { id: "Blue", cls: "bg-sky-500", text: "text-sky-600 dark:text-sky-400", soft: "bg-sky-500/10", ring: "ring-sky-500" },
  { id: "Emerald", cls: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", soft: "bg-emerald-500/10", ring: "ring-emerald-500" },
  { id: "Amber", cls: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", soft: "bg-amber-500/10", ring: "ring-amber-500" },
  { id: "Rose", cls: "bg-rose-500", text: "text-rose-600 dark:text-rose-400", soft: "bg-rose-500/10", ring: "ring-rose-500" },
] as const;

/* 8 ----------------------------------------------------------------- */
/* FileTabs: editor tab bar with close buttons and an add tab            */

let fileSeq = 4;

