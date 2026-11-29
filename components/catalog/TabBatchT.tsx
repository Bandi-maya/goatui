"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AppleIcon,
  BeakerIcon,
  BulbIcon,
  CatIcon,
  Comment01Icon,
  Copy01Icon,
  File01Icon,
  FootballIcon,
  GithubIcon,
  HeartIcon,
  Image01Icon,
  MailOpen01Icon,
  PackageIcon,
  RepeatIcon,
  Search01Icon,
  SmileIcon,
  TerminalIcon,
  TestTubeIcon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Batch 20 - Tabs. Kowalski: layoutId indicators, ease-out, press       */
/* states, transform-only motion. Cards w-full max-w, windowed lists,    */
/* no offscreen scroll strips (FitStage-safe).                           */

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

const iconBtn = "flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90";

/* 1 ----------------------------------------------------------------- */
/* EmojiPickerTabs: category tabs, emoji grid, live recent strip         */

const EMOJI: { icon: any; t: string; set: string[] }[] = [
  { icon: SmileIcon, t: "Smileys", set: ["😀", "😄", "😂", "🙂", "😉", "😍", "🤔", "😴", "😎", "🥳", "😅", "🙃", "😇", "🤝", "😌", "🤩"] },
  { icon: UserIcon, t: "People", set: ["👋", "👍", "👏", "🙌", "💪", "🤙", "✌️", "👀", "🧠", "👶", "🧒", "👩", "👨", "🧓", "👵", "👴"] },
  { icon: CatIcon, t: "Animals", set: ["🐱", "🐶", "🦊", "🐼", "🐨", "🦁", "🐸", "🐙", "🦄", "🐝", "🦋", "🐢", "🦉", "🐳", "🦜", "🐿️"] },
  { icon: AppleIcon, t: "Food", set: ["🍎", "🍊", "🍋", "🍉", "🍇", "🍓", "🥑", "🥕", "🍰", "🍩", "🍪", "🍜", "🌮", "🍣", "🍵", "🍿"] },
  { icon: FootballIcon, t: "Activity", set: ["⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🥊", "⛳", "🎣", "🎽", "🛹", "🏆"] },
  { icon: BulbIcon, t: "Objects", set: ["💡", "📌", "📎", "✏️", "📚", "🔒", "🔑", "🧭", "🔭", "💼", "🛠️", "🧪", "🎨", "🎧", "📷", "🕹️"] },
];

export function EmojiPickerTabs() {
  const [cat, setCat] = useState("Smileys");
  const [recent, setRecent] = useState<string[]>([]);
  const pick = (e: string) => setRecent((r) => [e, ...r.filter((x) => x !== e)].slice(0, 8));
  const cur = EMOJI.find((c) => c.t === cat)!;
  return (
    <Stage hint="Switch categories, tap an emoji; the recent strip fills as you go.">
      <div className="w-full max-w-[300px] rounded-xl border border-border bg-card p-2 shadow-sm">
        <div className="flex h-7 items-center gap-1 rounded-lg bg-muted/60 px-1.5">
          <span className="text-[9.5px] font-semibold uppercase tracking-wide text-muted-foreground">Recent</span>
          <div className="flex min-w-0 flex-1 items-center gap-0.5 overflow-hidden">
            {recent.length === 0 && <span className="text-[10.5px] text-muted-foreground/70">none yet</span>}
            {recent.map((e, i) => (
              <motion.span key={e} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="text-[14px] leading-none">{e}</motion.span>
            ))}
          </div>
        </div>
        <div className="mt-1.5 flex gap-0.5" role="tablist" aria-label="Emoji categories">
          {EMOJI.map((c) => (
            <button key={c.t} role="tab" aria-selected={cat === c.t} aria-label={c.t} onClick={() => setCat(c.t)} className={`relative flex h-7 flex-1 items-center justify-center rounded-lg transition-colors ${cat === c.t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {cat === c.t && <motion.span layoutId="emoji-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-lg bg-muted" />}
              <span className="relative"><HugeiconsIcon icon={c.icon} size={13} /></span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cat} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.14 }} className="mt-1.5 grid grid-cols-8 gap-0.5">
            {cur.set.map((e) => (
              <button key={e} onClick={() => pick(e)} className="flex h-7 items-center justify-center rounded-md text-[15px] leading-none transition-all hover:bg-muted active:scale-90">{e}</button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* PackageManagerTabs: install command per manager with copy             */

const PMS = [
  { t: "npm", cmd: "npm install @goat/ui" },
  { t: "pnpm", cmd: "pnpm add @goat/ui" },
  { t: "yarn", cmd: "yarn add @goat/ui" },
  { t: "bun", cmd: "bun add @goat/ui" },
];

/* 3 ----------------------------------------------------------------- */
/* CalendarViewTabs: day / week / month views under one segmented tab    */

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/* 4 ----------------------------------------------------------------- */
/* ProfileTabs: profile header with posts / replies / media tabs         */

/* 5 ----------------------------------------------------------------- */
/* AuthTabs: sign in / create account with per-tab forms                 */

/* 6 ----------------------------------------------------------------- */
/* InboxTabs: all / unread / mentions with live counts and mark-read     */

type Mail = { from: string; sub: string; time: string; unread: boolean; mention: boolean };
const INITIAL_MAIL: Mail[] = [
  { from: "Priya N", sub: "Merged: nav rail collapse", time: "9:41", unread: true, mention: true },
  { from: "Linear", sub: "GOAT-212 moved to In review", time: "9:15", unread: true, mention: false },
  { from: "Arjun S", sub: "Re: spacing audit fixes", time: "8:52", unread: false, mention: true },
  { from: "Vercel", sub: "Deployment ready: goatui@1ac4c0d", time: "8:30", unread: false, mention: false },
  { from: "Figma", sub: "3 new comments on Tabs v3", time: "7:58", unread: true, mention: false },
];

/* 7 ----------------------------------------------------------------- */
/* ReleaseChannelTabs: stable / beta / nightly with install command      */

const CHANNELS = [
  { icon: PackageIcon, t: "Stable", v: "v1.9.2", note: "Battle-tested. Recommended for production.", cmd: "npm i @goat/ui@latest", risk: "Low risk" },
  { icon: BeakerIcon, t: "Beta", v: "v2.0.0-beta.4", note: "New tabs API. Minor breaking changes.", cmd: "npm i @goat/ui@beta", risk: "Some risk" },
  { icon: TestTubeIcon, t: "Nightly", v: "v2.0.0-nightly.118", note: "Built from main every night. Anything goes.", cmd: "npm i @goat/ui@nightly", risk: "High risk" },
];

/* 8 ----------------------------------------------------------------- */
/* SearchResultsTabs: live-filtered results under type tabs              */

type Hit = { t: string; k: "Docs" | "People" | "Images"; meta: string };
const HITS: Hit[] = [
  { t: "Navigation patterns", k: "Docs", meta: "Guide - 4 min" },
  { t: "Tabs, underlined and honest", k: "Docs", meta: "Blog - 6 min" },
  { t: "Focus traps in overlays", k: "Docs", meta: "Reference" },
  { t: "Theming with tokens", k: "Docs", meta: "Guide - 3 min" },
  { t: "Bandi Maya", k: "People", meta: "Design engineering" },
  { t: "Priya Nair", k: "People", meta: "Motion" },
  { t: "Arjun Shah", k: "People", meta: "Systems" },
  { t: "Tab anatomy.png", k: "Images", meta: "1.2 MB" },
  { t: "Segmented states.png", k: "Images", meta: "860 KB" },
];
const KIND_ICON = { Docs: File01Icon, People: UserIcon, Images: Image01Icon } as const;

