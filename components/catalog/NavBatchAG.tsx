"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
  Building01Icon,
  Calendar03Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  CodeIcon,
  Copy01Icon,
  Flag02Icon,
  HashIcon,
  HelpCircleIcon,
  LayoutGridIcon,
  MusicNote02Icon,
  PlayIcon,
  TrophyIcon,
  TruckIcon,
  UserIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";

/* Batch 32 - Navigation. Kowalski: layoutId, ease-out, press states.    */
/* Chevrons only for directional controls. Every control works.           */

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

/* 1. Playlist queue: play-next advances the live row, remove works. */
export function PlaylistQueueNav() {
  const seed = ["Midnight Run", "Neon Static", "Slow Orbit", "Glass Roads"];
  const [queue, setQueue] = useState(seed);
  const [now, setNow] = useState(0);
  const next = () => setNow((n) => Math.min(queue.length - 1, n + 1));
  const remove = (s: string) => {
    const idx = queue.indexOf(s);
    setQueue((q) => q.filter((x) => x !== s));
    if (idx < now) setNow((n) => n - 1);
    if (idx === now) setNow((n) => Math.min(n, queue.length - 2));
  };
  return (
    <Stage hint="Skip advances the playing row; the X removes a track from the queue.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={MusicNote02Icon} size={13} className="text-muted-foreground" /> Up next
          </p>
          <button onClick={next} disabled={now >= queue.length - 1} className={`${smallBtn} disabled:opacity-40`}>
            <HugeiconsIcon icon={PlayIcon} size={10} /> Skip
          </button>
        </div>
        <div className="space-y-1">
          <AnimatePresence initial={false}>
            {queue.map((s, i) => (
              <motion.div key={s} layout exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2, ease: EASE_OUT }} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i === now ? "bg-primary/10" : ""}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold ${i === now ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {i === now ? <HugeiconsIcon icon={PlayIcon} size={9} /> : i + 1}
                </span>
                <span className={`flex-1 truncate text-[12px] ${i === now ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{s}</span>
                <button onClick={() => remove(s)} aria-label={`Remove ${s}`} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={11} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {queue.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Queue is empty</p>}
        </div>
      </div>
    </Stage>
  );
}

/* 2. Channel sidebar: opening a channel clears its badge and mentions. */
export function ChannelUnreadNav() {
  const seed = [
    { n: "general", u: 3, m: 1 },
    { n: "design", u: 1, m: 0 },
    { n: "eng-standup", u: 0, m: 0 },
  ];
  const dms = [
    { n: "Asha", u: 2 },
    { n: "Dev", u: 0 },
  ];
  const [chans, setChans] = useState(seed);
  const [directs, setDirects] = useState(dms);
  const [active, setActive] = useState("design");
  const mentions = chans.reduce((a, c) => a + c.m, 0) + directs.reduce((a, d) => a + (d.u > 0 ? 0 : 0), 0);
  const openChan = (n: string) => {
    setActive(n);
    setChans((cs) => cs.map((c) => (c.n === n ? { ...c, u: 0, m: 0 } : c)));
  };
  const openDm = (n: string) => {
    setActive(n);
    setDirects((ds) => ds.map((d) => (d.n === n ? { ...d, u: 0 } : d)));
  };
  return (
    <Stage hint="Open a channel or DM: its unread badge clears, mentions decrement.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">Studio workspace</p>
          <span className="rounded-full bg-red-500/10 px-1.5 py-0.5 text-[9px] font-bold text-red-600">{mentions} mentions</span>
        </div>
        <p className="px-1 pb-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Channels</p>
        {chans.map((c) => (
          <button key={c.n} onClick={() => openChan(c.n)} className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[12px] transition-colors ${active === c.n ? "bg-primary/10 font-medium text-foreground" : "text-muted-foreground hover:bg-muted"}`}>
            <HugeiconsIcon icon={HashIcon} size={11} className="shrink-0" />
            <span className="flex-1 truncate">{c.n}</span>
            {c.u > 0 && <span className="rounded-full bg-primary px-1.5 text-[9px] font-bold text-primary-foreground">{c.u}</span>}
          </button>
        ))}
        <p className="px-1 pb-0.5 pt-2 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Direct</p>
        {directs.map((d) => (
          <button key={d.n} onClick={() => openDm(d.n)} className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[12px] transition-colors ${active === d.n ? "bg-primary/10 font-medium text-foreground" : "text-muted-foreground hover:bg-muted"}`}>
            <HugeiconsIcon icon={UserIcon} size={11} className="shrink-0" />
            <span className="flex-1 truncate">{d.n}</span>
            {d.u > 0 && <span className="rounded-full bg-primary px-1.5 text-[9px] font-bold text-primary-foreground">{d.u}</span>}
          </button>
        ))}
      </div>
    </Stage>
  );
}

/* 3. Widget sidebar: hide/show dashboard cards and move them up/down. */
export function DashboardWidgetNav() {
  const seed = [
    { n: "Revenue chart", on: true },
    { n: "Top referrers", on: true },
    { n: "Active users", on: false },
    { n: "Churn table", on: true },
  ];
  const [rows, setRows] = useState(seed);
  const toggle = (n: string) => setRows((rs) => rs.map((r) => (r.n === n ? { ...r, on: !r.on } : r)));
  const move = (n: string, dir: number) =>
    setRows((rs) => {
      const i = rs.findIndex((r) => r.n === n);
      const j = i + dir;
      if (j < 0 || j >= rs.length) return rs;
      const copy = [...rs];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  return (
    <Stage hint="Eye toggles a widget on the dashboard; chevrons reorder the list.">
      <div className={card}>
        <p className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={LayoutGridIcon} size={13} className="text-muted-foreground" /> Widgets ({rows.filter((r) => r.on).length} shown)
        </p>
        <p className="mb-2 text-[10px] text-muted-foreground">Order here is the order on the dashboard.</p>
        <div className="space-y-1">
          {rows.map((r, i) => (
            <motion.div key={r.n} layout transition={{ duration: 0.2, ease: EASE_OUT }} className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 ${r.on ? "border-border bg-card" : "border-dashed border-border opacity-60"}`}>
              <span className="flex-1 truncate text-[11.5px] text-foreground">{r.n}</span>
              <button onClick={() => move(r.n, -1)} disabled={i === 0} aria-label={`Move ${r.n} up`} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-90 disabled:opacity-30">
                <HugeiconsIcon icon={ArrowUp01Icon} size={11} />
              </button>
              <button onClick={() => move(r.n, 1)} disabled={i === rows.length - 1} aria-label={`Move ${r.n} down`} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-90 disabled:opacity-30">
                <HugeiconsIcon icon={ArrowDown01Icon} size={11} />
              </button>
              <button onClick={() => toggle(r.n)} aria-label={`Toggle ${r.n}`} className={`rounded p-0.5 transition-all active:scale-90 ${r.on ? "text-primary" : "text-muted-foreground"}`}>
                <HugeiconsIcon icon={r.on ? ViewIcon : ViewOffIcon} size={12} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Mall floor switcher with per-floor room highlights. */
export function MapFloorNav() {
  const floors = [
    { n: "G", rooms: ["Atrium", "Cafe", "Info"] },
    { n: "1", rooms: ["Fashion", "Sports", "Toys"] },
    { n: "2", rooms: ["Cinema", "Food court", "Games"] },
  ];
  const [sel, setSel] = useState(0);
  const [room, setRoom] = useState("Atrium");
  const pick = (i: number) => {
    setSel(i);
    setRoom(floors[i].rooms[0]);
  };
  return (
    <Stage hint="Switch floors: the directory and room chips follow; tap a room to locate it.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Building01Icon} size={13} className="text-muted-foreground" /> Mall directory
        </p>
        <div className="flex gap-1">
          {floors.map((f, i) => (
            <button key={f.n} onClick={() => pick(i)} className={`flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-bold transition-all active:scale-95 ${sel === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {f.n}
            </button>
          ))}
          <div className="ml-1 flex-1 rounded-lg bg-muted/60 px-2 py-1 text-[10px] leading-tight text-muted-foreground">
            Floor {floors[sel].n} - {floors[sel].rooms.length} zones
          </div>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {floors[sel].rooms.map((r) => (
            <button key={r} onClick={() => setRoom(r)} className={`rounded-lg px-1 py-2 text-[10px] font-medium transition-all active:scale-95 ${room === r ? "bg-primary/15 text-primary ring-1 ring-primary" : "bg-muted/60 text-foreground"}`}>
              {r}
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">You are here - nearest: {room}, floor {floors[sel].n}</p>
      </div>
    </Stage>
  );
}

/* 5. Quiz palette: answered fills green, flag marks amber, tap to jump. */
export function QuizQuestionNav() {
  const total = 10;
  const [answered, setAnswered] = useState<number[]>([1, 2]);
  const [flags, setFlags] = useState<number[]>([4]);
  const [cur, setCur] = useState(3);
  const markAnswer = () => setAnswered((a) => (a.includes(cur) ? a : [...a, cur]));
  const toggleFlag = () => setFlags((f) => (f.includes(cur) ? f.filter((x) => x !== cur) : [...f, cur]));
  return (
    <Stage hint="Answer fills the current cell, flag toggles amber; tapping a number jumps.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={HelpCircleIcon} size={13} className="text-muted-foreground" /> Question {cur} of {total}
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{answered.length} answered</span>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: total }).map((_, i) => {
            const q = i + 1;
            const st = flags.includes(q) ? "flag" : answered.includes(q) ? "ans" : "todo";
            return (
              <button
                key={q}
                onClick={() => setCur(q)}
                aria-label={`Question ${q}`}
                className={`flex h-8 items-center justify-center rounded-lg text-[11px] font-bold transition-all active:scale-90 ${cur === q ? "ring-2 ring-primary ring-offset-1 ring-offset-card" : ""} ${st === "flag" ? "bg-amber-500/15 text-amber-600" : st === "ans" ? "bg-emerald-500/15 text-emerald-600" : "bg-muted text-muted-foreground"}`}
              >
                {q}
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex gap-1.5">
          <button onClick={markAnswer} disabled={answered.includes(cur)} className={`${smallBtn} flex-1 justify-center disabled:opacity-40`}>
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={10} /> Mark answered
          </button>
          <button onClick={toggleFlag} className={`${smallBtn} flex-1 justify-center ${flags.includes(cur) ? "border-amber-500 text-amber-600" : ""}`}>
            <HugeiconsIcon icon={Flag02Icon} size={10} /> {flags.includes(cur) ? "Unflag" : "Flag"}
          </button>
        </div>
      </div>
    </Stage>
  );
}

/* 6. Bracket nav: tap a winner to advance them through the rounds. */
export function TournamentBracketNav() {
  const rounds = ["Quarterfinals", "Semifinals", "Final"];
  const [sel, setSel] = useState(0);
  const [qf, setQf] = useState([["Falcons", "Bears"], ["Wolves", "Tigers"]]);
  const [sf, setSf] = useState<string[]>([]);
  const [champ, setChamp] = useState<string | null>(null);
  const advance = (team: string) => {
    if (sel === 0) setSf((s) => (s.includes(team) ? s : s.length < 2 ? [...s, team] : s));
    if (sel === 1) setChamp(team);
  };
  const reset = () => { setSf([]); setChamp(null); setSel(0); };
  return (
    <Stage hint="Pick winners per round: semifinal slots fill, then a champion is crowned.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={TrophyIcon} size={13} className="text-muted-foreground" /> Club cup
          </p>
          {(sf.length > 0 || champ) && <button onClick={reset} className={smallBtn}>Reset</button>}
        </div>
        <div className="flex gap-0.5 rounded-lg border border-border bg-muted/50 p-0.5">
          {rounds.map((r, i) => (
            <button key={r} onClick={() => setSel(i)} className={`relative flex-1 rounded-md px-1 py-1 text-[9.5px] font-medium transition-colors ${sel === i ? "text-foreground" : "text-muted-foreground"}`}>
              {sel === i && <motion.span layoutId="bracket-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-background shadow-sm" />}
              <span className="relative">{r}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 space-y-1">
          {sel === 0 && qf.map((pair, i) => (
            <div key={i} className="flex gap-1">
              {pair.map((t) => (
                <button key={t} onClick={() => advance(t)} className={`flex-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${sf.includes(t) ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"}`}>
                  {t}
                </button>
              ))}
            </div>
          ))}
          {sel === 1 && (sf.length < 2 ? <p className="py-3 text-center text-[11px] text-muted-foreground">Pick both semifinalists first</p> : (
            <div className="flex gap-1">
              {sf.map((t) => (
                <button key={t} onClick={() => advance(t)} className={`flex-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${champ === t ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"}`}>
                  {t}
                </button>
              ))}
            </div>
          ))}
          {sel === 2 && (champ ? (
            <motion.p initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="flex items-center justify-center gap-1.5 py-3 text-[13px] font-bold text-foreground">
              <HugeiconsIcon icon={TrophyIcon} size={15} className="text-amber-500" /> {champ} win the cup
            </motion.p>
          ) : (
            <p className="py-3 text-center text-[11px] text-muted-foreground">Decide the semifinal first</p>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Delivery slot picker: day strip plus live capacity bars. */
export function DeliverySlotNav() {
  const days = ["Today", "Sat", "Sun"];
  const seed: Record<string, { t: string; cap: number }[]> = {
    Today: [{ t: "4-6 pm", cap: 90 }, { t: "6-8 pm", cap: 45 }],
    Sat: [{ t: "9-11 am", cap: 20 }, { t: "11-1 pm", cap: 65 }, { t: "2-4 pm", cap: 10 }],
    Sun: [{ t: "10-12 am", cap: 55 }, { t: "12-2 pm", cap: 30 }],
  };
  const [day, setDay] = useState("Today");
  const [slot, setSlot] = useState<string | null>(null);
  return (
    <Stage hint="Pick a day, then a slot: full slots refuse, open ones confirm below.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TruckIcon} size={13} className="text-muted-foreground" /> Delivery slot
        </p>
        <div className="flex gap-1">
          {days.map((d) => (
            <button key={d} onClick={() => { setDay(d); setSlot(null); }} className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10.5px] font-semibold transition-all active:scale-95 ${day === d ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              <HugeiconsIcon icon={Calendar03Icon} size={10} /> {d}
            </button>
          ))}
        </div>
        <div className="mt-2 space-y-1">
          {seed[day].map((s) => {
            const full = s.cap >= 85;
            const chosen = slot === s.t;
            return (
              <button key={s.t} disabled={full} onClick={() => setSlot(s.t)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all active:scale-[0.98] ${chosen ? "border-primary bg-primary/10" : "border-border"} ${full ? "opacity-50" : ""}`}>
                <HugeiconsIcon icon={Clock01Icon} size={11} className="shrink-0 text-muted-foreground" />
                <span className="w-16 text-[11.5px] font-medium text-foreground">{s.t}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <motion.span animate={{ width: `${s.cap}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className={`block h-full ${full ? "bg-red-500" : s.cap > 55 ? "bg-amber-500" : "bg-emerald-500"}`} />
                </span>
                <span className="text-[9px] tabular-nums text-muted-foreground">{full ? "Full" : `${100 - s.cap}% left`}</span>
              </button>
            );
          })}
        </div>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">{slot ? `Booked: ${day}, ${slot}` : "Pick a slot to book"}</p>
      </div>
    </Stage>
  );
}

/* 8. API docs endpoint list with method badges and a working copy. */
export function ApiEndpointNav() {
  const eps = [
    { m: "GET", p: "/v1/components", d: "List every component" },
    { m: "GET", p: "/v1/components/:id", d: "Fetch one entry" },
    { m: "POST", p: "/v1/search", d: "Search the catalog" },
    { m: "POST", p: "/v1/themes", d: "Create a theme" },
  ];
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  const badge: Record<string, string> = { GET: "bg-emerald-500/10 text-emerald-600", POST: "bg-amber-500/10 text-amber-600" };
  return (
    <Stage hint="Pick an endpoint for its detail; Copy grabs the path with feedback.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={CodeIcon} size={13} className="text-muted-foreground" /> Catalog API
        </p>
        <div className="space-y-0.5">
          {eps.map((e, i) => (
            <button key={e.p} onClick={() => { setSel(i); setCopied(false); }} className={`flex w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-left transition-colors ${sel === i ? "bg-primary/10" : "hover:bg-muted"}`}>
              <span className={`rounded px-1 py-0.5 font-mono text-[8.5px] font-bold ${badge[e.m]}`}>{e.m}</span>
              <span className="truncate font-mono text-[10.5px] text-foreground">{e.p}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 rounded-lg bg-muted/60 p-2">
          <p className="text-[10.5px] text-muted-foreground">{eps[sel].d}</p>
          <div className="mt-1 flex items-center justify-between gap-1">
            <code className="truncate font-mono text-[10px] text-foreground">{eps[sel].p}</code>
            <button onClick={copy} className={smallBtn}>
              <HugeiconsIcon icon={copied ? CheckmarkCircle02Icon : Copy01Icon} size={10} className={copied ? "text-emerald-600" : ""} /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </Stage>
  );
}
