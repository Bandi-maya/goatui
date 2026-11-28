"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BrowserIcon,
  Cancel01Icon,
  Copy01Icon,
  GlobeIcon,
  Layers01Icon,
  MapPinIcon,
  MapsIcon,
  SatelliteIcon,
  SmartPhone01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 12 - Tabs. Kowalski: layoutId sliding indicators, mode-wait     */
/* panel swaps, ease-out, press states. Strips wrap or scroll at 360.    */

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

const panelBox = "rounded-lg bg-muted/60 p-3.5 text-[12.5px] leading-5 text-muted-foreground";

/* 1 ----------------------------------------------------------------- */
/* SyncedTabs: two tab groups stay in sync                               */

const SYNC_TABS = ["Preview", "Code", "Console"];

export function SyncedTabs() {
  const [active, setActive] = useState("Preview");
  const strip = (id: string, label: string) => (
    <div className="flex max-w-full gap-0.5 overflow-x-auto rounded-lg bg-muted/60 p-0.5" aria-label={label}>
      {SYNC_TABS.map((t) => (
        <button
          key={t}
          onClick={() => setActive(t)}
          className={`relative rounded-md px-2.5 py-1 text-[11px] transition-colors ${active === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {active === t && <motion.span layoutId={`sync-${id}`} transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
          <span className="relative z-10">{t}</span>
        </button>
      ))}
    </div>
  );
  return (
    <Stage hint="Switch either strip; the other follows instantly.">
      <div className="w-full max-w-[420px] space-y-2.5 rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Editor</span>
          {strip("top", "Editor tabs")}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className={panelBox}
          >
            <b className="font-semibold text-foreground">{active}</b> pane. Both tab strips share one state, so they can never disagree.
          </motion.div>
        </AnimatePresence>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Output</span>
          {strip("bottom", "Output tabs")}
        </div>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* NestedLevelTabs: a main tab row with a sub tab row per tab            */

const NESTED: Record<string, string[]> = {
  Reports: ["Daily", "Weekly", "Monthly"],
  Exports: ["CSV", "PDF"],
  History: ["This month", "Earlier"],
};

export function NestedLevelTabs() {
  const [main, setMain] = useState<keyof typeof NESTED>("Reports");
  const [subs, setSubs] = useState<Record<string, string>>({ Reports: "Daily", Exports: "CSV", History: "This month" });
  const sub = subs[main];
  return (
    <Stage hint="Each main tab remembers its own selected sub tab.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1 border-b border-border pb-2">
          {Object.keys(NESTED).map((t) => (
            <button
              key={t}
              onClick={() => setMain(t as keyof typeof NESTED)}
              className={`relative rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${main === t ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {main === t && <motion.span layoutId="nest-main" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {NESTED[main].map((s) => (
            <button
              key={s}
              onClick={() => setSubs((prev) => ({ ...prev, [main]: s }))}
              className={`relative rounded-full px-2.5 py-1 text-[11px] transition-colors ${sub === s ? "font-semibold text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {sub === s && <motion.span layoutId={`nest-sub-${main}`} transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative z-10">{s}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={main + sub}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className={`${panelBox} mt-2.5`}
          >
            <b className="font-semibold text-foreground">{main} / {sub}</b> view. Switching back keeps your sub tab selection.
          </motion.p>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* CodeTabsLanguage: language tabs with a working copy button            */

const SNIPPETS: Record<string, string[]> = {
  JavaScript: ["const res = await fetch('/api/goat');", "const data = await res.json();", "console.log(data.score);"],
  Python: ["import requests", "data = requests.get('/api/goat').json()", "print(data['score'])"],
  Go: ["resp, _ := http.Get(\"/api/goat\")", "defer resp.Body.Close()", "json.NewDecoder(resp.Body).Decode(&d)"],
};

export function CodeTabsLanguage() {
  const [lang, setLang] = useState<keyof typeof SNIPPETS>("JavaScript");
  const [copied, setCopied] = useState(false);
  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Stage hint="Switch languages; Copy flashes a confirmation.">
      <div className="w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-0.5 border-b border-border bg-muted/40 px-2 pt-2">
          <span className="flex min-w-0 flex-1 gap-0.5 overflow-x-auto">
          {Object.keys(SNIPPETS).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l as keyof typeof SNIPPETS)}
              className={`relative rounded-t-lg px-2.5 py-1.5 text-[11.5px] transition-colors ${lang === l ? "bg-card font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {l}
            </button>
          ))}
          </span>
          <button onClick={copy} aria-label="Copy code" className="mb-1 flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10.5px] font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95">
            <HugeiconsIcon icon={copied ? Tick01Icon : Copy01Icon} size={11} className={copied ? "text-emerald-500" : ""} />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.pre
            key={lang}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="space-y-1 overflow-x-auto p-3.5 font-mono text-[11px] leading-5 text-foreground"
          >
            {SNIPPETS[lang].map((line, i) => (
              <code key={i} className="block whitespace-pre">
                <span className="mr-2 select-none text-muted-foreground/50">{i + 1}</span>
                {line}
              </code>
            ))}
          </motion.pre>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* DevicePreviewTabs: switch a mock preview between device sizes         */

const DEVICES = [
  { id: "phone", label: "Phone", icon: SmartPhone01Icon, w: "w-24" },
  { id: "tablet", label: "Tablet", icon: SmartPhone01Icon, w: "w-36" },
  { id: "web", label: "Web", icon: BrowserIcon, w: "w-52 max-w-full" },
] as const;

export function DevicePreviewTabs() {
  const [dev, setDev] = useState<(typeof DEVICES)[number]["id"]>("web");
  const d = DEVICES.find((x) => x.id === dev)!;
  return (
    <Stage hint="Pick a device; the preview frame resizes with it.">
      <div className="flex w-full max-w-[420px] flex-col items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex gap-1 rounded-lg bg-muted/60 p-1">
          {DEVICES.map((x) => (
            <button
              key={x.id}
              onClick={() => setDev(x.id)}
              className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] transition-colors ${dev === x.id ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {dev === x.id && <motion.span layoutId="dev-pill" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
              <span className="relative z-10 flex items-center gap-1.5">
                <HugeiconsIcon icon={x.icon} size={12} /> {x.label}
              </span>
            </button>
          ))}
        </div>
        <motion.div layout transition={{ duration: 0.25, ease: EASE_OUT }} className={`${d.w} overflow-hidden rounded-lg border border-border bg-muted/40`}>
          <div className="flex items-center gap-1 border-b border-border bg-muted/70 px-2 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
            <span className="ml-1 h-2 flex-1 rounded-sm bg-background" />
          </div>
          <div className="space-y-1.5 p-2">
            <div className="h-2 w-3/4 rounded-sm bg-muted-foreground/25" />
            <div className="h-2 w-full rounded-sm bg-muted-foreground/15" />
            <div className="h-2 w-5/6 rounded-sm bg-muted-foreground/15" />
            <div className="mt-2 h-4 w-1/2 rounded-md bg-primary/30" />
          </div>
        </motion.div>
        <p className="text-[11px] text-muted-foreground">Previewing at {d.label} width.</p>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* EventScheduleTabs: day tabs driving a session list                    */

const SCHEDULE: Record<string, { time: string; title: string }[]> = {
  "Day 1": [
    { time: "9:00", title: "Opening keynote" },
    { time: "11:00", title: "Design systems workshop" },
    { time: "14:00", title: "Motion lab" },
  ],
  "Day 2": [
    { time: "9:30", title: "Accessibility clinic" },
    { time: "13:00", title: "Prototyping battle" },
  ],
  "Day 3": [
    { time: "10:00", title: "Portfolio reviews" },
    { time: "15:00", title: "Closing party" },
  ],
};

export function EventScheduleTabs() {
  const [day, setDay] = useState<keyof typeof SCHEDULE>("Day 1");
  const [done, setDone] = useState<string[]>([]);
  return (
    <Stage hint="Day tabs swap the agenda; tap a session to star it done.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1">
          {Object.keys(SCHEDULE).map((d) => (
            <button
              key={d}
              onClick={() => setDay(d as keyof typeof SCHEDULE)}
              className={`relative rounded-md px-2.5 py-1.5 text-[12px] transition-colors ${day === d ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {day === d && <motion.span layoutId="sched-pill" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />}
              <span className="relative z-10">{d}</span>
            </button>
          ))}
        </div>
        <div className="mt-2.5 space-y-1">
          <AnimatePresence mode="popLayout">
            {SCHEDULE[day].map((s) => {
              const key = day + s.time;
              const isDone = done.includes(key);
              return (
                <motion.button
                  key={key}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  onClick={() => setDone((d2) => (isDone ? d2.filter((x) => x !== key) : [...d2, key]))}
                  className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${isDone ? "border-emerald-500/30 bg-emerald-500/5" : "border-transparent hover:bg-muted"}`}
                >
                  <span className="w-9 shrink-0 text-[11px] font-semibold text-muted-foreground">{s.time}</span>
                  <span className={`flex-1 text-[12px] ${isDone ? "text-muted-foreground line-through" : "text-foreground"}`}>{s.title}</span>
                  {isDone && <HugeiconsIcon icon={Tick01Icon} size={13} className="text-emerald-500" strokeWidth={2.5} />}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* FeedFilterTabs: inbox filter tabs with counts that act on the list    */

const FEED = [
  { id: 1, kind: "mention", text: "Asha mentioned you in Brand refresh", unread: true },
  { id: 2, kind: "comment", text: "Arjun replied to your comment", unread: true },
  { id: 3, kind: "mention", text: "Bea mentioned you in Roadmap", unread: false },
  { id: 4, kind: "comment", text: "Ananya approved the budget", unread: false },
];

export function FeedFilterTabs() {
  const [tab, setTab] = useState<"all" | "unread" | "mentions">("all");
  const [read, setRead] = useState<number[]>([]);
  const items = FEED.map((f) => ({ ...f, unread: f.unread && !read.includes(f.id) })).filter((f) =>
    tab === "all" ? true : tab === "unread" ? f.unread : f.kind === "mention"
  );
  const unreadCount = FEED.filter((f) => f.unread && !read.includes(f.id)).length;
  const tabs = [
    { id: "all" as const, label: "All" },
    { id: "unread" as const, label: `Unread ${unreadCount}` },
    { id: "mentions" as const, label: "Mentions" },
  ];
  return (
    <Stage hint="Filter the feed; tapping a row marks it read.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative rounded-full px-2.5 py-1 text-[11.5px] transition-colors ${tab === t.id ? "font-semibold text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {tab === t.id && <motion.span layoutId="feed-pill" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative z-10">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-2.5 space-y-1">
          <AnimatePresence mode="popLayout">
            {items.map((f) => (
              <motion.button
                key={f.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                onClick={() => setRead((r) => (r.includes(f.id) ? r : [...r, f.id]))}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted"
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${f.unread ? "bg-primary" : "bg-transparent"}`} />
                <span className={`flex-1 text-[12px] ${f.unread ? "font-medium text-foreground" : "text-muted-foreground"}`}>{f.text}</span>
                <span className="text-[9.5px] uppercase tracking-wide text-muted-foreground">{f.kind}</span>
              </motion.button>
            ))}
          </AnimatePresence>
          {items.length === 0 && <p className="py-3 text-center text-[11.5px] text-muted-foreground">Nothing here. You are all caught up.</p>}
        </div>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* MapLayerTabs: layer tabs restyle a schematic map                      */

const LAYERS = [
  { id: "streets", label: "Streets", icon: MapsIcon, bg: "bg-muted/50", road: "bg-muted-foreground/30", pin: true, sat: false },
  { id: "transit", label: "Transit", icon: Layers01Icon, bg: "bg-sky-500/10", road: "bg-sky-500/50", pin: true, sat: false },
  { id: "satellite", label: "Satellite", icon: SatelliteIcon, bg: "bg-emerald-500/15", road: "bg-emerald-500/30", pin: true, sat: true },
] as const;

export function MapLayerTabs() {
  const [layer, setLayer] = useState<(typeof LAYERS)[number]["id"]>("streets");
  const l = LAYERS.find((x) => x.id === layer)!;
  return (
    <Stage hint="Layer tabs restyle the map, pins stay put.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1">
          {LAYERS.map((x) => (
            <button
              key={x.id}
              onClick={() => setLayer(x.id)}
              className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11.5px] transition-colors ${layer === x.id ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {layer === x.id && <motion.span layoutId="layer-pill" transition={{ duration: 0.18, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />}
              <span className="relative z-10 flex items-center gap-1.5"><HugeiconsIcon icon={x.icon} size={12} /> {x.label}</span>
            </button>
          ))}
        </div>
        <motion.div layout className={`relative mt-2.5 h-36 overflow-hidden rounded-lg border border-border transition-colors duration-300 ${l.bg}`}>
          <div className={`absolute left-0 top-1/3 h-1 w-full rotate-6 transition-colors duration-300 ${l.road}`} />
          <div className={`absolute left-1/4 top-0 h-full w-1 -rotate-12 transition-colors duration-300 ${l.road}`} />
          <div className={`absolute right-1/4 top-0 h-full w-0.5 rotate-45 transition-colors duration-300 ${l.road}`} />
          {l.sat && <div className="absolute bottom-2 left-3 h-8 w-14 rounded-full bg-emerald-500/25" />}
          <motion.span layout transition={{ duration: 0.3, ease: EASE_OUT }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">
            <HugeiconsIcon icon={MapPinIcon} size={18} />
          </motion.span>
        </motion.div>
        <p className="mt-2 text-[11px] text-muted-foreground">Layer: {l.label}. Pins persist across layer changes.</p>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* TimelineStyleTabs: vertical timeline rail acts as tabs                */

const ERA = [
  { id: "q1", when: "Q1", title: "Discovery", body: "Research interviews, journey maps and the first jobs-to-be-done draft." },
  { id: "q2", when: "Q2", title: "Alpha", body: "Core flows clickable, ten pilot teams onboarded, weekly feedback loops." },
  { id: "q3", when: "Q3", title: "Beta", body: "Public waitlist, performance budget met, pricing page experiments." },
  { id: "q4", when: "Q4", title: "Launch", body: "General availability with the full template gallery and API." },
];

export function TimelineStyleTabs() {
  const [era, setEra] = useState("q1");
  const active = ERA.find((e) => e.id === era)!;
  return (
    <Stage hint="The vertical timeline is the tab strip; nodes are buttons.">
      <div className="flex w-full max-w-[440px] gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="relative flex w-12 shrink-0 flex-col items-stretch">
          <span className="absolute bottom-2 left-[13px] top-2 w-px bg-border" />
          {ERA.map((e) => (
            <button key={e.id} onClick={() => setEra(e.id)} className="relative z-10 flex items-center gap-1.5 py-1.5 text-left">
              <motion.span
                animate={{ scale: era === e.id ? 1 : 0.72 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className={`flex h-3 w-3 items-center justify-center rounded-full border-2 ${era === e.id ? "border-primary bg-primary" : "border-muted-foreground/40 bg-card"}`}
              />
              <span className={`text-[10.5px] font-semibold ${era === e.id ? "text-foreground" : "text-muted-foreground"}`}>{e.when}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={era}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="flex-1 rounded-lg bg-muted/50 p-3.5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{active.when}</p>
            <h4 className="mb-1 text-[13px] font-bold text-foreground">{active.title}</h4>
            <p className="text-[11.5px] leading-4 text-muted-foreground">{active.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Stage>
  );
}
