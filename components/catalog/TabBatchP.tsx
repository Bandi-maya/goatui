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

export function ScrollArrowTabs() {
  const [tab, setTab] = useState("Overview");
  const [start, setStart] = useState(0);
  const window = 2;
  const visible = LONG_TABS.slice(start, start + window);
  return (
    <Stage hint="Arrow buttons page the strip; tabs still switch content.">
      <div className="w-[300px] max-w-full rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center gap-1">
          <button onClick={() => setStart(Math.max(0, start - 1))} disabled={start === 0} aria-label="Scroll left" className="shrink-0 rounded-md border border-border p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90 disabled:opacity-35">
            <HugeiconsIcon icon={ChevronLeftIcon} size={12} />
          </button>
          <div className="flex min-w-0 flex-1 justify-center gap-0.5 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((t) => {
                const on = tab === t;
                return (
                  <motion.button
                    key={t}
                    layout
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    onClick={() => setTab(t)}
                    className={`relative shrink-0 rounded-md px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  >
                    {t}
                    {on && (
                      <motion.span
                        layoutId="scroll-line"
                        className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary"
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
          <button onClick={() => setStart(Math.min(LONG_TABS.length - window, start + 1))} disabled={start >= LONG_TABS.length - window} aria-label="Scroll right" className="shrink-0 rounded-md border border-border p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90 disabled:opacity-35">
            <HugeiconsIcon icon={ChevronRightIcon} size={12} />
          </button>
        </div>
        <div className="flex items-center justify-between pt-1.5">
          <span className="text-[9.5px] tabular-nums text-muted-foreground">{start + 1}-{start + window} of {LONG_TABS.length}</span>
          <span className="flex gap-0.5">
            {LONG_TABS.map((t, i) => (
              <span key={t} className={`h-1 w-1 rounded-full ${i >= start && i < start + window ? "bg-primary/60" : "bg-muted-foreground/25"}`} />
            ))}
          </span>
        </div>
        <div className="pt-2">
          <Swap id={tab}>
            <p className="rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
              <b className="font-semibold text-foreground">{tab}</b> tab, one of {LONG_TABS.length} in the strip.
            </p>
          </Swap>
        </div>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* PricingTabs: monthly/yearly switch repricing the plan cards           */

const PLANS = [
  { id: "Solo", m: 8, y: 6 },
  { id: "Team", m: 20, y: 16 },
  { id: "Scale", m: 48, y: 39 },
] as const;

export function PricingTabs() {
  const [cycle, setCycle] = useState<"m" | "y">("m");
  return (
    <Stage hint="Flip the billing cycle; every price animates to match.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mx-auto mb-3 flex w-fit rounded-lg border border-border bg-muted/60 p-0.5">
          {(["m", "y"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCycle(c)}
              className={`relative rounded-md px-3 py-1 text-[11.5px] font-medium transition-colors ${cycle === c ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {cycle === c && (
                <motion.span
                  layoutId="cycle-pill"
                  className="absolute inset-0 rounded-md bg-background shadow-sm"
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                />
              )}
              <span className="relative">{c === "m" ? "Monthly" : "Yearly -20%"}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {PLANS.map((p) => (
            <div key={p.id} className="rounded-lg border border-border bg-background p-2 text-center">
              <p className="text-[10.5px] font-semibold text-muted-foreground">{p.id}</p>
              <Swap id={`${p.id}-${cycle}`}>
                <p className="text-[16px] font-bold tabular-nums text-foreground">
                  ${cycle === "m" ? p.m : p.y}
                  <span className="text-[9.5px] font-medium text-muted-foreground">/mo</span>
                </p>
              </Swap>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-[10.5px] text-muted-foreground">
          {cycle === "y" ? "Billed yearly, two months free." : "Billed monthly, cancel any time."}
        </p>
      </div>
    </Stage>
  );
}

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

export function StatsTabs() {
  const [tab, setTab] = useState<(typeof STATS)[number]["id"]>("Revenue");
  const s = STATS.find((x) => x.id === tab)!;
  return (
    <Stage hint="Switch metric; the big number and bars swap over.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex gap-1 border-b border-border pb-px">
          {STATS.map((x) => {
            const on = tab === x.id;
            return (
              <button
                key={x.id}
                onClick={() => setTab(x.id)}
                className={`relative px-2.5 py-1.5 text-[12px] font-medium transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {x.id}
                {on && (
                  <motion.span
                    layoutId="stats-line"
                    className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-primary"
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <Swap id={tab}>
          <div className="pt-3">
            <div className="flex items-baseline gap-2">
              <p className="text-[22px] font-bold tabular-nums text-foreground">{s.value}</p>
              <span className={`text-[11px] font-semibold ${s.delta.startsWith("-") ? "text-emerald-600 dark:text-emerald-400" : "text-emerald-600 dark:text-emerald-400"}`}>{s.delta}</span>
            </div>
            <div className="mt-2 flex h-14 items-end gap-1.5">
              {s.bars.map((b, i) => (
                <motion.div
                  key={`${tab}-${i}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${b}%` }}
                  transition={{ duration: 0.3, delay: i * 0.04, ease: EASE_OUT }}
                  className={`flex-1 rounded-t ${i === s.bars.length - 1 ? "bg-primary" : "bg-primary/25"}`}
                />
              ))}
            </div>
          </div>
        </Swap>
      </div>
    </Stage>
  );
}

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

export function NotificationTabs() {
  const [tab, setTab] = useState<(typeof NOTE_TABS)[number]["id"]>("inbox");
  const [read, setRead] = useState<number[]>([]);
  const items = NOTES.filter((n) =>
    tab === "inbox" ? true : tab === "mentions" ? n.kind === "mention" : !read.includes(n.id) && n.unread,
  );
  return (
    <Stage hint="Filter the inbox; tap a row to mark it read.">
      <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2 flex gap-1 rounded-lg bg-muted/60 p-0.5">
          {NOTE_TABS.map((t) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {on && (
                  <motion.span
                    layoutId="note-pill"
                    className="absolute inset-0 rounded-md bg-background shadow-sm"
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
        <motion.ul layout className="max-h-[210px] space-y-1 overflow-y-auto">
          <AnimatePresence initial={false}>
            {items.map((n) => {
              const isUnread = n.unread && !read.includes(n.id);
              return (
                <motion.li
                  key={n.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <button
                    onClick={() => setRead([...read, n.id])}
                    className="flex w-full items-center gap-2 rounded-lg bg-muted/60 px-2.5 py-2 text-left transition-colors hover:bg-muted"
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isUnread ? "bg-primary" : "bg-transparent"}`} />
                    <span className={`flex-1 truncate text-[11.5px] ${isUnread ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{n.t}</span>
                    {isUnread && <span className="text-[9px] font-medium text-primary">mark read</span>}
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
          {items.length === 0 && (
            <li className="py-4 text-center text-[11.5px] text-muted-foreground">All caught up.</li>
          )}
        </motion.ul>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* AccentColorTabs: swatch tabs recolor the preview card                 */

const ACCENTS = [
  { id: "Blue", cls: "bg-sky-500", text: "text-sky-600 dark:text-sky-400", soft: "bg-sky-500/10", ring: "ring-sky-500" },
  { id: "Emerald", cls: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", soft: "bg-emerald-500/10", ring: "ring-emerald-500" },
  { id: "Amber", cls: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", soft: "bg-amber-500/10", ring: "ring-amber-500" },
  { id: "Rose", cls: "bg-rose-500", text: "text-rose-600 dark:text-rose-400", soft: "bg-rose-500/10", ring: "ring-rose-500" },
] as const;

export function AccentColorTabs() {
  const [accent, setAccent] = useState<(typeof ACCENTS)[number]["id"]>("Blue");
  const a = ACCENTS.find((x) => x.id === accent)!;
  return (
    <Stage hint="Pick an accent; the preview card recolors around it.">
      <div className="w-full max-w-[380px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-3 flex gap-1.5">
          {ACCENTS.map((x) => (
            <button
              key={x.id}
              onClick={() => setAccent(x.id)}
              aria-label={`${x.id} accent`}
              aria-pressed={accent === x.id}
              className={`flex h-7 flex-1 items-center justify-center rounded-lg transition-all active:scale-95 ${accent === x.id ? `ring-2 ring-offset-2 ring-offset-card ${x.ring}` : "hover:bg-muted"}`}
            >
              <span className={`h-4 w-4 rounded-full ${x.cls}`} />
            </button>
          ))}
        </div>
        <div className={`rounded-xl p-3 transition-colors duration-300 ${a.soft}`}>
          <p className={`text-[12.5px] font-semibold transition-colors duration-300 ${a.text}`}>Weekly report</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Your {accent.toLowerCase()} theme preview.</p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className={`rounded-md px-2.5 py-1 text-[11px] font-semibold text-white transition-colors duration-300 ${a.cls}`}>
              Primary action
            </span>
            <span className={`flex items-center gap-1 text-[10.5px] font-medium ${a.text}`}>
              <HugeiconsIcon icon={Tick01Icon} size={11} /> Looks right
            </span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* FileTabs: editor tab bar with close buttons and an add tab            */

let fileSeq = 4;

export function FileTabs() {
  const [files, setFiles] = useState(["index.tsx", "nav.tsx", "theme.css"]);
  const [active, setActive] = useState("index.tsx");
  const close = (f: string) => {
    const rest = files.filter((x) => x !== f);
    setFiles(rest);
    if (active === f) setActive(rest[rest.length - 1] ?? "");
  };
  const add = () => {
    const n = `draft-${fileSeq++}.tsx`;
    setFiles([...files, n]);
    setActive(n);
  };
  return (
    <Stage hint="Close tabs, add new ones, and switch the active file.">
      <div className="w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center overflow-x-auto border-b border-border bg-muted/40 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <AnimatePresence initial={false}>
            {files.map((f) => {
              const on = active === f;
              return (
                <motion.span
                  key={f}
                  layout
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className={`flex shrink-0 items-center gap-1 border-r border-border px-2.5 py-1.5 ${on ? "bg-card" : "hover:bg-muted"}`}
                >
                  <button onClick={() => setActive(f)} className="flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                    <HugeiconsIcon icon={File01Icon} size={10} className={on ? "text-primary" : "text-muted-foreground"} />
                    <span className="max-w-[80px] truncate font-mono">{f}</span>
                  </button>
                  <button onClick={() => close(f)} aria-label={`Close ${f}`} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
                    <HugeiconsIcon icon={Cancel01Icon} size={9} />
                  </button>
                </motion.span>
              );
            })}
          </AnimatePresence>
          <button onClick={add} aria-label="New file" className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
            <HugeiconsIcon icon={Add01Icon} size={12} />
          </button>
        </div>
        <div className="p-3.5">
          <Swap id={active || "empty"}>
            {active ? (
              <p className="font-mono text-[11px] text-muted-foreground">
                <span className="text-foreground">// {active}</span>
                <br />1&nbsp;&nbsp;export default function {active.replace(/[^a-z0-9]/gi, "")}() {"{"}
                <br />2&nbsp;&nbsp;&nbsp;&nbsp;return null;
                <br />3&nbsp;&nbsp;{"}"}
              </p>
            ) : (
              <p className="text-[11.5px] text-muted-foreground">No files open. Use + to start one.</p>
            )}
          </Swap>
        </div>
      </div>
    </Stage>
  );
}
