"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Airplane01Icon,
  BikeIcon,
  Bus01Icon,
  ChefHatIcon,
  Coffee01Icon,
  MinusSignIcon,
  MusicNote01Icon,
  PlusSignIcon,
  SecurityCheckIcon,
  ZapIcon,
} from "@hugeicons/core-free-icons";

/* Batch 41 - Menus. Kowalski: origin-at-trigger scale+fade, ease-out.    */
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
const menuBox = "absolute right-0 top-6 z-10 w-36 rounded-lg border border-border bg-popover p-1 shadow-lg";
const menuItem = "flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] text-foreground transition-colors hover:bg-muted";
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";

function PopMenu({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18, ease: EASE_OUT }} style={{ transformOrigin: "top right" }} className={menuBox} onMouseLeave={onClose}>
      {children}
    </motion.div>
  );
}

/* 1. Coffee order: size menu plus a shot toggle, price follows. */
export function CoffeeOrderMenu() {
  const sizes = [
    { n: "Small", p: 180 }, { n: "Medium", p: 220 }, { n: "Large", p: 260 },
  ];
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(sizes[1]);
  const [shot, setShot] = useState(false);
  const total = size.p + (shot ? 40 : 0);
  return (
    <Stage hint="Pick a size from the menu, add a shot: the price keeps up.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Coffee01Icon} size={13} className="text-muted-foreground" /> Flat white
          </p>
          <span className="text-[11px] font-bold tabular-nums text-primary">₹{total}</span>
        </div>
        <div className="relative mb-2 flex gap-1">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} flex-1 justify-center`}>Size: {size.n}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {sizes.map((s) => (
                  <button key={s.n} onClick={() => { setSize(s); setOpen(false); }} className={menuItem}>{s.n} - ₹{s.p}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setShot((s) => !s)} className={`${chip} w-full ${shot ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{shot ? "Extra shot added (+₹40)" : "Add an extra shot"}</button>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">{size.n} flat white{shot ? ", double shot" : ""}</p>
      </div>
    </Stage>
  );
}

/* 2. Bike gears: terrain menu sets a gear, stepper fine-tunes it. */
export function BikeGearsMenu() {
  const terrains = [
    { n: "Flat road", g: 14 }, { n: "Rolling hills", g: 8 }, { n: "Steep climb", g: 3 },
  ];
  const [gear, setGear] = useState(14);
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="The terrain menu jumps the gear; step it yourself too.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={BikeIcon} size={13} className="text-muted-foreground" /> Drivetrain
        </p>
        <p className="mb-2 text-center text-[16px] font-bold tabular-nums text-foreground">Gear {gear}<span className="block text-[9.5px] font-normal text-muted-foreground">of 21 - {gear > 11 ? "fast" : gear > 5 ? "steady" : "grinder"}</span></p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Terrain presets</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {terrains.map((t) => (
                  <button key={t.n} onClick={() => { setGear(t.g); setOpen(false); }} className={menuItem}>{t.n} - gear {t.g}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="flex gap-1">
          <button aria-label="Gear down" onClick={() => setGear((g) => Math.max(1, g - 1))} className={`${smallBtn} flex-1 justify-center`}><HugeiconsIcon icon={MinusSignIcon} size={10} /> Down</button>
          <button aria-label="Gear up" onClick={() => setGear((g) => Math.min(21, g + 1))} className={`${smallBtn} flex-1 justify-center`}><HugeiconsIcon icon={PlusSignIcon} size={10} /> Up</button>
        </div>
      </div>
    </Stage>
  );
}

/* 3. EV route: add charging stops from a menu, trip time grows. */
export function ChargingStopsMenu() {
  const chargers = ["Krishnagiri 60kW", "Vellore 120kW", "Ranipet 50kW"];
  const [stops, setStops] = useState<string[]>(["Vellore 120kW"]);
  const [open, setOpen] = useState(false);
  const mins = 270 + stops.length * 25;
  const toggle = (c: string) => setStops((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));
  return (
    <Stage hint="Toggle chargers in the menu: total trip time recalcs.">
      <div className={card}>
        <p className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ZapIcon} size={13} className="text-muted-foreground" /> BLR to Chennai
        </p>
        <p className="mb-2 text-[10px] text-muted-foreground">{Math.floor(mins / 60)}h {String(mins % 60).padStart(2, "0")}m total - {stops.length} charging {stops.length === 1 ? "stop" : "stops"}</p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Charging stops ({stops.length})</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {chargers.map((c) => (
                  <button key={c} onClick={() => toggle(c)} className={menuItem}>
                    <span className={`h-2 w-2 rounded-full ${stops.includes(c) ? "bg-emerald-500" : "bg-muted"}`} /> {c}
                  </button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="space-y-1">
          {stops.map((s) => (
            <p key={s} className="rounded-lg border border-border px-2 py-1 text-[10.5px] text-foreground">{s} <span className="text-muted-foreground">- 25 min</span></p>
          ))}
          {stops.length === 0 && <p className="py-1 text-center text-[10px] text-amber-600">Range risk: add a stop</p>}
        </div>
      </div>
    </Stage>
  );
}

/* 4. Cabin class: pick a class from the menu, fare total updates. */
export function SeatingClassMenu() {
  const classes = [
    { n: "Economy", f: 5200 }, { n: "Premium", f: 8400 }, { n: "Business", f: 15800 },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(classes[0]);
  return (
    <Stage hint="Change cabin class from the menu: the fare follows.">
      <div className={card}>
        <p className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Airplane01Icon} size={13} className="text-muted-foreground" /> BLR to DEL
        </p>
        <p className="mb-2 text-[10px] text-muted-foreground">1 adult - Nov 30</p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Class: {sel.n}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {classes.map((c) => (
                  <button key={c.n} onClick={() => { setSel(c); setOpen(false); }} className={menuItem}>{c.n} - ₹{c.f.toLocaleString("en-IN")}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg bg-muted/50 px-2 py-1.5 text-center text-[13px] font-bold tabular-nums text-foreground">₹{sel.f.toLocaleString("en-IN")}</p>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{sel.n} fare, all taxes in</p>
      </div>
    </Stage>
  );
}

/* 5. Transpose: shift the song key and every chord follows. */
export function MusicKeyMenu() {
  const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const base = ["C", "G", "Am", "F"];
  const [shift, setShift] = useState(0);
  const [open, setOpen] = useState(false);
  const tp = (ch: string) => {
    const minor = ch.endsWith("m");
    const root = minor ? ch.slice(0, -1) : ch;
    const i = NOTES.indexOf(root);
    return NOTES[(i + shift + 12) % 12] + (minor ? "m" : "");
  };
  return (
    <Stage hint="Transpose from the menu: all four chords shift together.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MusicNote01Icon} size={13} className="text-muted-foreground" /> Song key
        </p>
        <div className="mb-2 flex justify-center gap-1">
          {base.map((c) => (
            <span key={c} className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] font-bold text-foreground">{tp(c)}</span>
          ))}
        </div>
        <div className="relative">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Transpose: {shift >= 0 ? `+${shift}` : shift}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {[-2, -1, 0, 1, 2].map((s) => (
                  <button key={s} onClick={() => { setShift(s); setOpen(false); }} className={menuItem}>{s >= 0 ? `+${s}` : s} {s === 0 ? " (original)" : ""}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 6. Servings: scale a recipe and the ingredients multiply. */
export function ServingSizeMenu() {
  const base = [
    { n: "Rice", g: 200 }, { n: "Dal", g: 80 }, { n: "Ghee", g: 12 },
  ];
  const [servings, setServings] = useState(2);
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Change servings from the menu: every ingredient scales.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={ChefHatIcon} size={13} className="text-muted-foreground" /> Khichdi
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Serves {servings}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {[1, 2, 4, 6].map((s) => (
                  <button key={s} onClick={() => { setServings(s); setOpen(false); }} className={menuItem}>Serves {s}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <div className="space-y-1">
          {base.map((i) => (
            <div key={i.n} className="flex justify-between rounded-lg border border-border px-2 py-1 text-[11px]">
              <span className="text-foreground">{i.n}</span>
              <span className="tabular-nums text-muted-foreground">{(i.g * servings) / 2} g</span>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* 7. Bus pass: pick a pass from the menu, per-day cost shows. */
export function BusPassMenu() {
  const passes = [
    { n: "Daily", p: 60, d: 1 }, { n: "Weekly", p: 350, d: 7 }, { n: "Monthly", p: 1200, d: 30 },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(passes[1]);
  return (
    <Stage hint="Compare passes in the menu: per-day cost does the math.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Bus01Icon} size={13} className="text-muted-foreground" /> BMTC pass
        </p>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>{sel.n} pass - ₹{sel.p}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {passes.map((p) => (
                  <button key={p.n} onClick={() => { setSel(p); setOpen(false); }} className={menuItem}>{p.n} - ₹{p.p}</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <p className="rounded-lg bg-muted/50 px-2 py-1.5 text-center text-[12px] font-bold text-foreground">₹{Math.round(sel.p / sel.d)}/day</p>
        <p className="pt-1 text-center text-[9.5px] text-muted-foreground">{sel.n} pass, unlimited rides</p>
      </div>
    </Stage>
  );
}

/* 8. Insurance cover: tier menu plus a dependent toggle, premium updates. */
export function InsuranceCoverMenu() {
  const tiers = [
    { n: "Basic", p: 6000 }, { n: "Plus", p: 11000 }, { n: "Max", p: 18000 },
  ];
  const [open, setOpen] = useState(false);
  const [tier, setTier] = useState(tiers[1]);
  const [dep, setDep] = useState(false);
  const total = tier.p + (dep ? 4000 : 0);
  return (
    <Stage hint="Switch tiers from the menu, add a dependent: premium follows.">
      <div className={card}>
        <div className="relative mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={SecurityCheckIcon} size={13} className="text-muted-foreground" /> Health cover
          </p>
          <span className="text-[11px] font-bold tabular-nums text-primary">₹{total.toLocaleString("en-IN")}/yr</span>
        </div>
        <div className="relative mb-2">
          <button onClick={() => setOpen((o) => !o)} className={`${smallBtn} w-full justify-center`}>Tier: {tier.n}</button>
          <AnimatePresence>
            {open && (
              <PopMenu onClose={() => setOpen(false)}>
                {tiers.map((t) => (
                  <button key={t.n} onClick={() => { setTier(t); setOpen(false); }} className={menuItem}>{t.n} - ₹{t.p.toLocaleString("en-IN")}/yr</button>
                ))}
              </PopMenu>
            )}
          </AnimatePresence>
        </div>
        <button onClick={() => setDep((d) => !d)} className={`${chip} w-full ${dep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{dep ? "Dependent added (+₹4,000)" : "Add a dependent"}</button>
        <p className="pt-2 text-center text-[10px] text-muted-foreground">{tier.n} tier{dep ? ", 2 members" : ", just you"}</p>
      </div>
    </Stage>
  );
}
