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

export function PackageManagerTabs() {
  const [pm, setPm] = useState("npm");
  const [copied, setCopied] = useState(false);
  const cmd = PMS.find((p) => p.t === pm)!.cmd;
  const copy = () => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <Stage hint="Switch manager; the command updates. Copy flashes a tick.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-card p-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <HugeiconsIcon icon={TerminalIcon} size={14} className="text-muted-foreground" />
          <p className="text-[12.5px] font-semibold">Install the library</p>
        </div>
        <div className="mt-2 flex gap-0.5 rounded-lg bg-muted/60 p-0.5" role="tablist" aria-label="Package manager">
          {PMS.map((p) => (
            <button key={p.t} role="tab" aria-selected={pm === p.t} onClick={() => { setPm(p.t); setCopied(false); }} className={`relative flex-1 rounded-md px-2 py-1 text-[11.5px] font-medium transition-colors ${pm === p.t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {pm === p.t && <motion.span layoutId="pm-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-card shadow-sm" />}
              <span className="relative">{p.t}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-2.5 py-2">
          <AnimatePresence mode="wait">
            <motion.code key={pm} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.14 }} className="min-w-0 flex-1 truncate font-mono text-[11px] text-foreground">
              <span className="text-muted-foreground">$ </span>{cmd}
            </motion.code>
          </AnimatePresence>
          <button onClick={copy} aria-label="Copy command" className={iconBtn}>
            {copied ? <HugeiconsIcon icon={Tick02Icon} size={13} className="text-emerald-500" /> : <HugeiconsIcon icon={Copy01Icon} size={13} />}
          </button>
        </div>
        <p className="mt-2 text-[10.5px] text-muted-foreground">Requires React 19 and Tailwind 4. {pm === "bun" ? "Bun 1.2+ recommended." : "Lockfile committed."}</p>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* CalendarViewTabs: day / week / month views under one segmented tab    */

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function CalendarViewTabs() {
  const [view, setView] = useState("Week");
  const views = ["Day", "Week", "Month"];
  return (
    <Stage hint="Day, week and month views swap under the segmented control.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-card p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <p className="text-[12.5px] font-semibold">November 2026</p>
          <div className="ml-auto flex gap-0.5 rounded-lg bg-muted/60 p-0.5" role="tablist" aria-label="Calendar view">
            {views.map((v) => (
              <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`relative rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${view === v ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {view === v && <motion.span layoutId="cal-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-card shadow-sm" />}
                <span className="relative">{v}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={view} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.16, ease: EASE_OUT }} className="mt-2.5">
            {view === "Day" && (
              <div className="space-y-1">
                {[["09:00", "Design review", true], ["11:30", "Standup", false], ["13:00", "Lunch with Maya", false], ["16:00", "Ship batch 20", true]].map(([t, e, hot]) => (
                  <div key={t as string} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                    <span className="w-9 flex-none text-[10px] font-medium text-muted-foreground">{t}</span>
                    <span className={`h-4 w-0.5 flex-none rounded-full ${hot ? "bg-primary" : "bg-border"}`} />
                    <span className="truncate text-[11.5px]">{e}</span>
                  </div>
                ))}
              </div>
            )}
            {view === "Week" && (
              <div>
                <div className="grid grid-cols-7 gap-1">
                  {DAYS.map((d, i) => (
                    <div key={i} className={`flex h-9 flex-col items-center justify-center rounded-lg text-[10px] ${i === 5 ? "bg-primary/10 font-semibold text-primary" : "bg-muted/50 text-muted-foreground"}`}>
                      <span>{d}</span>
                      <span className="text-[11px] font-semibold text-foreground">{23 + i}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-medium text-primary">Tue-Thu - Sprint 14</div>
                  <div className="rounded-md bg-muted px-2 py-1 text-[10px] font-medium text-muted-foreground">Sat - Release 1.9</div>
                </div>
              </div>
            )}
            {view === "Month" && (
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 4;
                  const valid = day >= 1 && day <= 30;
                  const today = day === 28;
                  return (
                    <div key={i} className={`flex h-7 items-center justify-center rounded-md text-[10px] ${today ? "bg-primary font-bold text-primary-foreground" : valid ? "text-foreground" : "text-muted-foreground/40"} ${valid && (day === 6 || day === 21) ? "font-semibold text-primary" : ""}`}>
                      {valid ? day : ""}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* ProfileTabs: profile header with posts / replies / media tabs         */

export function ProfileTabs() {
  const [tab, setTab] = useState("Posts");
  const [following, setFollowing] = useState(false);
  const tabs = ["Posts", "Replies", "Media"];
  return (
    <Stage top hint="Follow toggles; tabs swap posts, replies and the media grid.">
      <div className="w-full max-w-[320px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2.5 p-3">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground">BM</span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-bold">Bandi Maya</p>
            <p className="truncate text-[10.5px] text-muted-foreground">@bandimaya - 1,204 followers</p>
          </div>
          <button onClick={() => setFollowing(!following)} aria-pressed={following} className={`ml-auto flex-none rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all active:scale-95 ${following ? "bg-muted text-foreground" : "bg-primary text-primary-foreground hover:opacity-90"}`}>
            {following ? "Following" : "Follow"}
          </button>
        </div>
        <div className="flex border-b border-border" role="tablist" aria-label="Profile">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`relative flex-1 pb-2 pt-1 text-[11.5px] transition-colors ${tab === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {t}
              {tab === t && <motion.span layoutId="prof-tab" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-x-6 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }} className="p-3">
            {tab === "Media" ? (
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex h-14 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-muted/70">
                    <HugeiconsIcon icon={Image01Icon} size={16} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {(tab === "Posts"
                  ? [["Shipped 8 navigation blocks today. Tabs are next.", "2h", "24", "312"], ["Dark mode is not an afterthought. Tokens or nothing.", "1d", "58", "940"]]
                  : [["Replying to @pixelpriya - the underline is one layoutId, that is the whole trick.", "3h", "6", "88"], ["Replying to @arjunbuilds - yes, 360 first, always.", "2d", "11", "204"]]
                ).map(([txt, time, cm, lk]) => (
                  <div key={txt as string} className="rounded-lg border border-border p-2.5">
                    <p className="text-[11.5px] leading-snug text-foreground">{txt}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><HugeiconsIcon icon={Comment01Icon} size={10} />{cm}</span>
                      <span className="flex items-center gap-1"><HugeiconsIcon icon={RepeatIcon} size={10} />{Math.round(Number(lk) / 12)}</span>
                      <span className="flex items-center gap-1"><HugeiconsIcon icon={HeartIcon} size={10} />{lk}</span>
                      <span className="ml-auto">{time}</span>
                    </div>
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

/* 5 ----------------------------------------------------------------- */
/* AuthTabs: sign in / create account with per-tab forms                 */

export function AuthTabs() {
  const [tab, setTab] = useState("Sign in");
  const [done, setDone] = useState<string | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(tab);
    setTimeout(() => setDone(null), 2200);
  };
  return (
    <Stage hint="Switch between sign in and create account; both forms submit.">
      <div className="w-full max-w-[300px] rounded-xl border border-border bg-card p-3 shadow-sm">
        <div className="flex gap-0.5 rounded-lg bg-muted/60 p-0.5" role="tablist" aria-label="Authentication">
          {["Sign in", "Sign up"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setDone(null); }} className={`relative flex-1 rounded-md px-2 py-1.5 text-[11.5px] font-semibold transition-colors ${tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {tab === t && <motion.span layoutId="auth-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-card shadow-sm" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.form key={tab} onSubmit={submit} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }} className="mt-2.5 space-y-2">
            {done === tab ? (
              <div className="flex h-[148px] flex-col items-center justify-center gap-1.5 text-center">
                <HugeiconsIcon icon={Tick02Icon} size={26} className="text-emerald-500" />
                <p className="text-[12px] font-semibold">{tab === "Sign in" ? "Welcome back" : "Account created"}</p>
                <p className="text-[10.5px] text-muted-foreground">Demo only - nothing was sent.</p>
              </div>
            ) : (
              <>
                {tab === "Sign up" && (
                  <input required placeholder="Full name" className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[12px] outline-none focus:ring-2 focus:ring-ring/40" />
                )}
                <input required type="email" placeholder="you@studio.co" className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[12px] outline-none focus:ring-2 focus:ring-ring/40" />
                <input required type="password" placeholder="Password" className="h-8 w-full rounded-lg border border-input bg-background px-2.5 text-[12px] outline-none focus:ring-2 focus:ring-ring/40" />
                <button type="submit" className="h-8 w-full rounded-lg bg-primary text-[12px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]">
                  {tab === "Sign in" ? "Sign in" : "Create account"}
                </button>
                <button type="button" className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-border text-[12px] font-medium transition-colors hover:bg-muted">
                  <HugeiconsIcon icon={GithubIcon} size={13} /> Continue with GitHub
                </button>
              </>
            )}
          </motion.form>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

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

export function InboxTabs() {
  const [mail, setMail] = useState(INITIAL_MAIL);
  const [tab, setTab] = useState("All");
  const counts = { All: mail.length, Unread: mail.filter((m) => m.unread).length, Mentions: mail.filter((m) => m.mention).length };
  const rows = mail.filter((m) => (tab === "Unread" ? m.unread : tab === "Mentions" ? m.mention : true));
  const readOne = (i: number) => setMail((ms) => ms.map((m, j) => (mail.indexOf(rows[i]) === j ? { ...m, unread: false } : m)));
  return (
    <Stage top hint="Open a message to mark it read, or clear the whole inbox.">
      <div className="w-full max-w-[320px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-1 border-b border-border px-1.5 pt-1.5" role="tablist" aria-label="Inbox">
          {(["All", "Unread", "Mentions"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`relative flex items-center gap-1 px-2 pb-1.5 pt-1 text-[11.5px] transition-colors ${tab === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {t}
              <span className="rounded-full bg-muted px-1 py-px text-[9px] font-medium text-muted-foreground">{counts[t]}</span>
              {tab === t && <motion.span layoutId="inbox-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-primary" />}
            </button>
          ))}
          <button onClick={() => setMail((ms) => ms.map((m) => ({ ...m, unread: false })))} className="ml-auto mb-1 flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95">
            <HugeiconsIcon icon={MailOpen01Icon} size={11} /> Mark all read
          </button>
        </div>
        <ul className="divide-y divide-border">
          {rows.length === 0 && <li className="px-3 py-5 text-center text-[11px] text-muted-foreground">Nothing here.</li>}
          {rows.map((m, i) => (
            <li key={m.from + m.sub}>
              <button onClick={() => readOne(i)} className="flex w-full items-center gap-2 px-3 py-2 text-left transition-colors hover:bg-muted/50">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-muted text-[9px] font-bold text-muted-foreground">{m.from.slice(0, 1)}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-[11.5px] ${m.unread ? "font-semibold" : "font-medium text-foreground/80"}`}>{m.sub}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{m.from}{m.mention ? " mentioned you" : ""}</span>
                </span>
                {m.unread && <span className="h-1.5 w-1.5 flex-none rounded-full bg-primary" />}
                <span className="w-7 flex-none text-right text-[9.5px] text-muted-foreground">{m.time}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* ReleaseChannelTabs: stable / beta / nightly with install command      */

const CHANNELS = [
  { icon: PackageIcon, t: "Stable", v: "v1.9.2", note: "Battle-tested. Recommended for production.", cmd: "npm i @goat/ui@latest", risk: "Low risk" },
  { icon: BeakerIcon, t: "Beta", v: "v2.0.0-beta.4", note: "New tabs API. Minor breaking changes.", cmd: "npm i @goat/ui@beta", risk: "Some risk" },
  { icon: TestTubeIcon, t: "Nightly", v: "v2.0.0-nightly.118", note: "Built from main every night. Anything goes.", cmd: "npm i @goat/ui@nightly", risk: "High risk" },
];

export function ReleaseChannelTabs() {
  const [ch, setCh] = useState("Stable");
  const [copied, setCopied] = useState(false);
  const cur = CHANNELS.find((c) => c.t === ch)!;
  const copy = () => {
    navigator.clipboard?.writeText(cur.cmd).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <Stage hint="Pick a channel; version, notes and the install command follow.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-card p-3 shadow-sm">
        <div className="flex gap-0.5" role="tablist" aria-label="Release channel">
          {CHANNELS.map((c) => (
            <button key={c.t} role="tab" aria-selected={ch === c.t} onClick={() => { setCh(c.t); setCopied(false); }} className={`relative flex flex-1 items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors ${ch === c.t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {ch === c.t && <motion.span layoutId="ch-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-lg border border-border bg-muted/60" />}
              <span className="relative flex items-center gap-1"><HugeiconsIcon icon={c.icon} size={12} />{c.t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={ch} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }} className="mt-2.5">
            <div className="flex items-center gap-2">
              <p className="font-mono text-[13px] font-bold">{cur.v}</p>
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${ch === "Stable" ? "bg-emerald-500/10 text-emerald-600" : ch === "Beta" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>{cur.risk}</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{cur.note}</p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-2.5 py-2">
              <code className="min-w-0 flex-1 truncate font-mono text-[11px]"><span className="text-muted-foreground">$ </span>{cur.cmd}</code>
              <button onClick={copy} aria-label="Copy install command" className={iconBtn}>
                {copied ? <HugeiconsIcon icon={Tick02Icon} size={13} className="text-emerald-500" /> : <HugeiconsIcon icon={Copy01Icon} size={13} />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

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

export function SearchResultsTabs() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("All");
  const filtered = HITS.filter((h) => h.t.toLowerCase().includes(q.toLowerCase()));
  const counts: Record<string, number> = { All: filtered.length };
  for (const k of ["Docs", "People", "Images"]) counts[k] = filtered.filter((h) => h.k === k).length;
  const rows = filtered.filter((h) => (tab === "All" ? true : h.k === tab));
  const shown = rows.slice(0, 4);
  return (
    <Stage top hint="Type to filter; tab counts follow the query.">
      <div className="w-full max-w-[320px] rounded-xl border border-border bg-card p-2.5 shadow-sm">
        <div className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-2 py-1.5">
          <HugeiconsIcon icon={Search01Icon} size={12} className="flex-none text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search everything" className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:text-muted-foreground" />
        </div>
        <div className="mt-1.5 flex gap-0.5" role="tablist" aria-label="Result type">
          {["All", "Docs", "People", "Images"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`relative flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {tab === t && <motion.span layoutId="sr-tab" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-lg bg-muted" />}
              <span className="relative">{t}</span>
              <span className="relative rounded-full bg-muted px-1 py-px text-[9px] text-muted-foreground">{counts[t]}</span>
            </button>
          ))}
        </div>
        <ul className="mt-1.5 space-y-0.5">
          {shown.length === 0 && <li className="px-2 py-4 text-center text-[11px] text-muted-foreground">No {tab === "All" ? "results" : tab.toLowerCase()} for "{q}".</li>}
          {shown.map((h) => (
            <li key={h.t}>
              <button className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted/60">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-muted text-muted-foreground"><HugeiconsIcon icon={KIND_ICON[h.k]} size={12} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11.5px] font-medium">{h.t}</span>
                  <span className="block truncate text-[9.5px] text-muted-foreground">{h.meta}</span>
                </span>
                <span className="flex-none rounded bg-muted px-1 py-px text-[9px] text-muted-foreground">{h.k}</span>
              </button>
            </li>
          ))}
          {rows.length > shown.length && <li className="px-2 pt-1 text-[10px] text-muted-foreground">{rows.length - shown.length} more in {tab === "All" ? "all results" : tab.toLowerCase()}...</li>}
        </ul>
      </div>
    </Stage>
  );
}
