"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  CricketBatIcon,
  FavouriteIcon,
  GlassWaterIcon,
  Message01Icon,
  PackageIcon,
  TrophyIcon,
  TShirtIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 45 - Menus. Kowalski: origin-at-trigger scale+fade, ease-out.    */
/* Every menu item really does something. Chevrons for left/right only.   */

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
const menuBox = "absolute right-0 top-6 z-10 w-40 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Pickup point: choose where the parcel waits, code appears. */
export function PickupPointMenu() {
  const points = [
    { n: "HSR locker", d: "Open 24x7" }, { n: "Koramangala store", d: "Till 9 PM" }, { n: "Front desk", d: "Office hours" },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(points[0]);
  return (
    <Stage hint="Switch the pickup point: the collection code follows.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={PackageIcon} size={13} className="text-muted-foreground" /> Order IK-4821
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Pickup: {sel.n}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {points.map((p) => (
                  <button key={p.n} onClick={() => { setSel(p); setOpen(false); }} className={menuItem}>
                    <span className="flex-1">{p.n}</span><span className="text-[9px] text-muted-foreground">{p.d}</span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg bg-muted/50 px-2 py-1.5 text-center text-[11px] text-foreground">Code <span className="font-mono font-bold">PKP-{sel.n.length}{sel.n[0]}7</span> at {sel.n}</p>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{sel.d}</p>
      </div>
    </Stage>
  );
}

/* 2. Tone menu: rewrite the same reply formal, friendly or funny. */
export function VoiceToneMenu() {
  const tones: Record<string, string> = {
    Formal: "Dear Mr. Sharma, your appointment is confirmed for Tuesday at 11 AM.",
    Friendly: "Hi Raj! You're all set for Tuesday, 11 AM. See you then!",
    Funny: "Raj, Tuesday 11 AM. Mark it, tattoo it, whatever works.",
  };
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("Friendly");
  return (
    <Stage hint="Pick a tone from the menu: the draft rewrites itself.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Message01Icon} size={13} className="text-muted-foreground" /> Reply draft
          </p>
          <button onClick={() => setOpen((o) => !o)} className={smallBtn}>Tone: {tone}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(tones).map((t) => (
                  <button key={t} onClick={() => { setTone(t); setOpen(false); }} className={menuItem}>{t}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence mode="wait">
          <motion.p key={tone} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="min-h-16 rounded-lg border border-border bg-muted/30 p-2 text-[11px] leading-relaxed text-foreground">
            {tones[tone]}
          </motion.p>
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 3. Donation: pick a cause and an amount, the yearly total grows. */
export function DonationCauseMenu() {
  const causes = ["Midday meals", "Tree planting", "Girl education"];
  const amounts = [100, 500, 1000];
  const [open, setOpen] = useState(false);
  const [cause, setCause] = useState(causes[0]);
  const [total, setTotal] = useState(500);
  return (
    <Stage hint="Choose a cause from the menu, then add donations.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={FavouriteIcon} size={13} className="text-muted-foreground" /> Giving
          </p>
          <span className="text-[11px] font-bold tabular-nums text-primary">₹{total.toLocaleString("en-IN")} this year</span>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Cause: {cause}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {causes.map((c) => (
                  <button key={c} onClick={() => { setCause(c); setOpen(false); }} className={menuItem}>{c}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="flex gap-1">
          {amounts.map((a) => (
            <button key={a} onClick={() => setTotal((t) => t + a)} className={`${chip} flex-1 bg-muted text-muted-foreground`}>+₹{a}</button>
          ))}
        </div>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">to {cause}</p>
      </div>
    </Stage>
  );
}

/* 4. Fantasy XI: pick players from the menu within a budget. */
export function CricketTeamMenu() {
  const pool = [
    { n: "Gill", c: 9 }, { n: "Bumrah", c: 10 }, { n: "Rinku", c: 7 }, { n: "Kuldeep", c: 8 },
  ];
  const [team, setTeam] = useState<string[]>(["Gill"]);
  const [open, setOpen] = useState(false);
  const used = pool.filter((p) => team.includes(p.n)).reduce((s, p) => s + p.c, 0);
  const toggle = (n: string) => setTeam((t) => (t.includes(n) ? t.filter((x) => x !== n) : [...t, n]));
  return (
    <Stage hint="Toggle players in the menu: the credit meter keeps score.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={CricketBatIcon} size={13} className="text-muted-foreground" /> Fantasy XI
          </p>
          <span className={`text-[10px] font-bold tabular-nums ${used > 30 ? "text-red-600" : "text-primary"}`}>{used}/30 credits</span>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Players ({team.length})</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {pool.map((p) => (
                  <button key={p.n} onClick={() => toggle(p.n)} className={menuItem}>
                    <span className={`h-2 w-2 rounded-full ${team.includes(p.n) ? "bg-emerald-500" : "bg-muted"}`} />
                    <span className="flex-1">{p.n}</span><span className="text-[9px] text-muted-foreground">{p.c}c</span>
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap gap-1">
          {team.map((n) => (
            <span key={n} className="rounded-full bg-primary/10 px-2 py-0.5 text-[9.5px] font-semibold text-primary">{n}</span>
          ))}
          {used > 30 && <span className="text-[9.5px] font-semibold text-red-600">Over budget - drop someone</span>}
        </div>
      </div>
    </Stage>
  );
}

/* 5. Movie night: genre and mood menus steer the suggestion. */
export function MovieNightMenu() {
  const genres = ["Thriller", "Comedy", "Drama"];
  const moods = ["Edge of seat", "Light", "Cry a little"];
  const picks: Record<string, Record<string, string>> = {
    Thriller: { "Edge of seat": "Drishyam", Light: "Khosla Ka Ghosla", "Cry a little": "A Wednesday" },
    Comedy: { "Edge of seat": "Andaz Apna Apna", Light: "Hera Pheri", "Cry a little": "3 Idiots" },
    Drama: { "Edge of seat": "Article 15", Light: "Piku", "Cry a little": "Taare Zameen Par" },
  };
  const [g, setG] = useState("Comedy");
  const [m, setM] = useState("Light");
  const [openFor, setOpenFor] = useState<"g" | "m" | null>(null);
  return (
    <Stage hint="Two small menus steer one suggestion card.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Video01Icon} size={13} className="text-muted-foreground" /> Movie night
        </p>
        <div className="relative mb-1">
          <button onClick={() => setOpenFor(openFor === "g" ? null : "g")} className={`${smallBtn} w-full justify-center`}>Genre: {g}</button>
          <AnimatePresence>
            {openFor === "g" && (
              <PopMenu onClose={() => setOpenFor(null)}>
                {genres.map((x) => (
                  <button key={x} onClick={() => { setG(x); setOpenFor(null); }} className={menuItem}>{x}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpenFor(openFor === "m" ? null : "m")} className={`${smallBtn} w-full justify-center`}>Mood: {m}</button>
          <AnimatePresence>
            {openFor === "m" && (
              <PopMenu onClose={() => setOpenFor(null)}>
                {moods.map((x) => (
                  <button key={x} onClick={() => { setM(x); setOpenFor(null); }} className={menuItem}>{x}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg bg-primary/5 px-2 py-2 text-center text-[12px] font-bold text-foreground">{picks[g][m]}</p>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{g} - {m}</p>
      </div>
    </Stage>
  );
}

/* 6. Water intake: glass size menu plus a log button and goal ring. */
export function WaterIntakeMenu() {
  const sizes = [200, 300, 500];
  const [size, setSize] = useState(300);
  const [ml, setMl] = useState(600);
  const [open, setOpen] = useState(false);
  const goal = 2500;
  const pct = Math.min(100, Math.round((ml / goal) * 100));
  return (
    <Stage hint="Log a glass: the day ring fills toward 2.5 litres.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={GlassWaterIcon} size={13} className="text-muted-foreground" /> Hydration
          </p>
          <span className="text-[10px] font-bold tabular-nums text-primary">{pct}%</span>
        </div>
        <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${pct}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full bg-primary" />
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Glass: {size} ml</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {sizes.map((s) => (
                  <button key={s} onClick={() => { setSize(s); setOpen(false); }} className={menuItem}>{s} ml</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setMl((v) => Math.min(goal, v + size))} className={`${chip} w-full bg-primary text-primary-foreground`}>Log a {size} ml glass</button>
        <p className="pt-1 text-center text-[9.5px] tabular-nums text-muted-foreground">{ml} / {goal} ml</p>
      </div>
    </Stage>
  );
}

/* 7. Pickup game: join or leave slots, player counts move. */
export function PickupGameMenu() {
  const [games, setGames] = useState([
    { g: "Badminton", t: "6 PM", p: 3, max: 4 },
    { g: "Football", t: "7 PM", p: 9, max: 10 },
    { g: "Cricket", t: "5 PM", p: 8, max: 12 },
  ]);
  const [joined, setJoined] = useState<string[]>([]);
  const toggle = (g: string) => {
    setJoined((j) => (j.includes(g) ? j.filter((x) => x !== g) : [...j, g]));
    setGames((gs) => gs.map((x) => (x.g === g ? { ...x, p: x.p + (joined.includes(g) ? -1 : 1) } : x)));
  };
  return (
    <Stage hint="Join a game from the list: headcounts move both ways.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={TrophyIcon} size={13} className="text-muted-foreground" /> Turf park
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{joined.length} joined</span>
        </div>
        <div className="space-y-1">
          {games.map((x) => (
            <div key={x.g} className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${joined.includes(x.g) ? "border-primary" : "border-border"}`}>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] text-foreground">{x.g} <span className="text-[9.5px] text-muted-foreground">{x.t}</span></p>
                <p className="text-[9.5px] text-muted-foreground">{x.p}/{x.max} players</p>
              </div>
              <button onClick={() => toggle(x.g)} disabled={!joined.includes(x.g) && x.p >= x.max} className={`${smallBtn} disabled:opacity-40 ${joined.includes(x.g) ? "border-primary text-primary" : ""}`}>{joined.includes(x.g) ? "Leave" : "Join"}</button>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 8. Tailor fit: pick a fit from the menu, measurements adjust. */
export function TailorFitMenu() {
  const fits: Record<string, { chest: number; waist: number }> = {
    Slim: { chest: 38, waist: 30 },
    Regular: { chest: 40, waist: 32 },
    Relaxed: { chest: 42, waist: 34 },
  };
  const [open, setOpen] = useState(false);
  const [fit, setFit] = useState("Regular");
  const f = fits[fit];
  return (
    <Stage hint="Change the fit: the measurement card recalculates.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={TShirtIcon} size={13} className="text-muted-foreground" /> Kurta order
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Fit: {fit}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {Object.keys(fits).map((x) => (
                  <button key={x} onClick={() => { setFit(x); setOpen(false); }} className={menuItem}>{x}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="grid grid-cols-2 gap-1">
          <p className="rounded-lg border border-border px-2 py-1.5 text-center text-[11px] text-foreground">Chest <span className="font-bold tabular-nums">{f.chest}"</span></p>
          <p className="rounded-lg border border-border px-2 py-1.5 text-center text-[11px] text-foreground">Waist <span className="font-bold tabular-nums">{f.waist}"</span></p>
        </div>
        <p className="pt-2 text-center text-[9.5px] text-muted-foreground">{fit} fit, size M</p>
      </div>
    </Stage>
  );
}
