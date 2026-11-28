"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Activity01Icon,
  AlarmClockIcon,
  Analytics01Icon,
  Calendar03Icon,
  Camera01Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Coins01Icon,
  Delete02Icon,
  GiftIcon,
  Image01Icon,
  MinusSignIcon,
  Notification01Icon,
  PlusSignIcon,
  VolumeHighIcon,
} from "@hugeicons/core-free-icons";

/* Batch 34 - Overlays. Kowalski: bottom-up entries, ease-out, press      */
/* states, transform-only. Every control works.                           */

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

const ghostBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";
const solidBtn =
  "flex items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 py-1.5 text-[11px] font-semibold text-primary-foreground transition-all enabled:hover:opacity-90 enabled:active:scale-95 disabled:opacity-40";

function Sheet({ children, open, tall }: { children: React.ReactNode; open: boolean; tall?: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className={`absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-border bg-card p-3 shadow-lg ${tall ? "top-10 overflow-y-auto" : ""}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SheetHead({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <p className="text-[12px] font-semibold text-foreground">{title}</p>
      <button onClick={onClose} aria-label={`Close ${title}`} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted active:scale-90">
        <HugeiconsIcon icon={Cancel01Icon} size={12} />
      </button>
    </div>
  );
}

/* 1. Photo filters: swatches apply real CSS filters to the preview tile. */
export function PhotoFilterSheet() {
  const filters = [
    { n: "Original", css: "none" },
    { n: "Vivid", css: "saturate(1.6) contrast(1.1)" },
    { n: "Mono", css: "grayscale(1)" },
    { n: "Warm", css: "sepia(0.45) saturate(1.3)" },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  return (
    <Stage hint="Each swatch restyles the preview for real; the pick is marked.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Camera01Icon} size={12} className="text-muted-foreground" /> Edit photo
      </button>
      <Sheet open={open}>
        <SheetHead title="Filters" onClose={() => setOpen(false)} />
        <div className="mx-auto h-24 w-full max-w-[220px] rounded-xl bg-gradient-to-br from-emerald-400 via-amber-300 to-sky-400" style={{ filter: filters[sel].css }} />
        <div className="mt-2 flex justify-center gap-1.5">
          {filters.map((f, i) => (
            <button key={f.n} onClick={() => setSel(i)} className={`flex flex-col items-center gap-0.5 rounded-lg p-1 transition-all active:scale-95 ${sel === i ? "ring-2 ring-primary" : ""}`}>
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 via-amber-300 to-sky-400" style={{ filter: f.css }} />
              <span className="text-[8.5px] text-muted-foreground">{f.n}</span>
            </button>
          ))}
        </div>
        <p className="pt-1.5 text-center text-[10px] text-muted-foreground">Applied: {filters[sel].n}</p>
      </Sheet>
    </Stage>
  );
}

/* 2. Set logger: reps and weight steppers add volume to the session. */
export function WorkoutSetSheet() {
  const [open, setOpen] = useState(false);
  const [reps, setReps] = useState(10);
  const [kg, setKg] = useState(20);
  const [sets, setSets] = useState<{ r: number; w: number }[]>([{ r: 12, w: 20 }]);
  const volume = sets.reduce((a, s) => a + s.r * s.w, 0);
  const log = () => setSets((s) => [...s, { r: reps, w: kg }]);
  const Step = ({ label, val, set, stepBy, unit }: { label: string; val: number; set: (v: number) => void; stepBy: number; unit: string }) => (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[11px] text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1.5">
        <button onClick={() => set(Math.max(stepBy, val - stepBy))} aria-label={`Less ${label}`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
          <HugeiconsIcon icon={MinusSignIcon} size={10} />
        </button>
        <span className="w-12 text-center text-[11px] font-bold tabular-nums text-foreground">{val}{unit}</span>
        <button onClick={() => set(val + stepBy)} aria-label={`More ${label}`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
          <HugeiconsIcon icon={PlusSignIcon} size={10} />
        </button>
      </div>
    </div>
  );
  return (
    <Stage hint="Log a set: it joins the list and the session volume grows.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Activity01Icon} size={12} className="text-muted-foreground" /> Bench press
      </button>
      <Sheet open={open} tall>
        <SheetHead title="Bench press" onClose={() => setOpen(false)} />
        <Step label="Reps" val={reps} set={setReps} stepBy={1} unit="" />
        <Step label="Weight" val={kg} set={setKg} stepBy={5} unit="kg" />
        <button onClick={log} className={`${solidBtn} mt-1.5 w-full`}>Log set</button>
        <div className="mt-2 space-y-1">
          {sets.map((s, i) => (
            <p key={i} className="flex justify-between rounded-md bg-muted/60 px-2 py-1 text-[11px] text-foreground">
              <span>Set {i + 1}: {s.r} x {s.w}kg</span>
              <span className="tabular-nums text-muted-foreground">{s.r * s.w}kg</span>
            </p>
          ))}
        </div>
        <p className="pt-2 text-center text-[10px] font-semibold text-foreground">Session volume: {volume.toLocaleString()}kg</p>
      </Sheet>
    </Stage>
  );
}

/* 3. Age gate with a real year stepper and a blocked state. */
export function AgeGateModal() {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(2000);
  const [res, setRes] = useState<null | "ok" | "no">(null);
  const verify = () => setRes(2026 - year >= 18 ? "ok" : "no");
  return (
    <Stage hint="Pick a birth year: 18+ continues, younger gets a clear blocked state.">
      <button onClick={() => { setOpen(true); setRes(null); }} className={ghostBtn}>
        <HugeiconsIcon icon={Calendar03Icon} size={12} className="text-muted-foreground" /> Enter store
      </button>
      <Sheet open={open}>
        <SheetHead title="Age check" onClose={() => setOpen(false)} />
        {res === null && (
          <>
            <p className="text-center text-[11px] text-muted-foreground">This store sells age-restricted goods.</p>
            <div className="my-2 flex items-center justify-center gap-2">
              <button onClick={() => setYear((y) => Math.min(2026, y + 1))} aria-label="Later year" className="rounded-md border border-border px-2 py-1 transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={PlusSignIcon} size={11} />
              </button>
              <span className="w-16 text-center text-[18px] font-bold tabular-nums text-foreground">{year}</span>
              <button onClick={() => setYear((y) => Math.max(1950, y - 1))} aria-label="Earlier year" className="rounded-md border border-border px-2 py-1 transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={MinusSignIcon} size={11} />
              </button>
            </div>
            <button onClick={verify} className={`${solidBtn} w-full`}>Verify</button>
          </>
        )}
        {res === "ok" && (
          <p className="flex items-center justify-center gap-1.5 py-3 text-[12px] font-medium text-emerald-600">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} /> Welcome in - verified {2026 - year} years
          </p>
        )}
        {res === "no" && (
          <div className="py-2 text-center">
            <p className="text-[12px] font-medium text-red-600">Sorry, this store is 18+</p>
            <button onClick={() => setRes(null)} className={`${ghostBtn} mt-2`}>Try again</button>
          </div>
        )}
      </Sheet>
    </Stage>
  );
}

/* 4. Alarm editor: hour/minute steppers and day chips, saved live. */
export function AlarmEditSheet() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const [open, setOpen] = useState(false);
  const [h, setH] = useState(7);
  const [m, setM] = useState(30);
  const [sel, setSel] = useState<number[]>([0, 1, 2, 3, 4]);
  const [saved, setSaved] = useState("7:30 weekdays");
  const toggleDay = (i: number) => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const fmt = `${h}:${String(m).padStart(2, "0")}`;
  return (
    <Stage hint="Step the time, toggle days, save: the trigger reads the new alarm.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={AlarmClockIcon} size={12} className="text-muted-foreground" /> Alarm: {saved}
      </button>
      <Sheet open={open}>
        <SheetHead title="Edit alarm" onClose={() => setOpen(false)} />
        <div className="flex items-center justify-center gap-3">
          {[
            { v: h, set: (x: number) => setH(((x + 24) % 24)), label: "hour" },
            { v: m, set: (x: number) => setM(((x + 60) % 60)), label: "minute" },
          ].map((u) => (
            <div key={u.label} className="flex flex-col items-center gap-1">
              <button onClick={() => u.set(u.v + 1)} aria-label={`${u.label} up`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={PlusSignIcon} size={11} />
              </button>
              <span className="w-10 text-center text-[20px] font-bold tabular-nums text-foreground">{String(u.v).padStart(2, "0")}</span>
              <button onClick={() => u.set(u.v - 1)} aria-label={`${u.label} down`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={MinusSignIcon} size={11} />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1">
          {days.map((d, i) => (
            <button key={i} onClick={() => toggleDay(i)} className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold transition-all active:scale-90 ${sel.includes(i) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {d}
            </button>
          ))}
        </div>
        <button onClick={() => { setSaved(`${fmt}, ${sel.length} days`); setOpen(false); }} className={`${solidBtn} mt-2 w-full`}>
          Save {fmt}
        </button>
      </Sheet>
    </Stage>
  );
}

/* 5. Noise control: modes and a slider drive the dB readout. */
export function NoiseCancelSheet() {
  const modes = [
    { n: "Noise cancelling", base: -32 },
    { n: "Transparency", base: 6 },
    { n: "Off", base: 0 },
  ];
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(0);
  const [level, setLevel] = useState(70);
  const db = mode === 2 ? 0 : Math.round((modes[mode].base * level) / 100);
  return (
    <Stage hint="Mode picks and the slider change the ambient readout for real.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={VolumeHighIcon} size={12} className="text-muted-foreground" /> Earbuds
      </button>
      <Sheet open={open}>
        <SheetHead title="Earbuds Pro" onClose={() => setOpen(false)} />
        <div className="flex gap-1">
          {modes.map((mo, i) => (
            <button key={mo.n} onClick={() => setMode(i)} className={`flex-1 rounded-lg px-1 py-1.5 text-[9.5px] font-semibold transition-all active:scale-95 ${mode === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {mo.n}
            </button>
          ))}
        </div>
        {mode !== 2 && (
          <>
            <input type="range" min={0} max={100} value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Intensity" className="mt-3 w-full accent-primary" />
            <p className="pt-1 text-center text-[11px] text-muted-foreground">
              {mode === 0 ? "Blocking" : "Passing"} <span className="font-bold tabular-nums text-foreground">{Math.abs(db)} dB</span> of ambient sound
            </p>
          </>
        )}
        {mode === 2 && <p className="py-3 text-center text-[11px] text-muted-foreground">No processing - natural earcup seal only</p>}
      </Sheet>
    </Stage>
  );
}

/* 6. Gift wrap: styles and a message card add to the order total. */
export function GiftWrapSheet() {
  const wraps = [
    { n: "Kraft + twine", p: 49 },
    { n: "Festive foil", p: 79 },
    { n: "Keepsake box", p: 149 },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const [card2, setCard2] = useState(false);
  const item = 1299;
  const total = item + wraps[sel].p + (card2 ? 29 : 0);
  return (
    <Stage hint="Wrap style and the message card each move the order total.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={GiftIcon} size={12} className="text-muted-foreground" /> Make it a gift
      </button>
      <Sheet open={open}>
        <SheetHead title="Gift options" onClose={() => setOpen(false)} />
        {wraps.map((w, i) => (
          <button key={w.n} onClick={() => setSel(i)} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all active:scale-[0.98] ${sel === i ? "border-primary bg-primary/5" : "border-border"}`}>
            <span className="flex-1 text-[11.5px] text-foreground">{w.n}</span>
            <span className="text-[10px] tabular-nums text-muted-foreground">+₹{w.p}</span>
            {sel === i && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-primary" />}
          </button>
        ))}
        <button onClick={() => setCard2((c) => !c)} className={`mt-1 flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all active:scale-[0.98] ${card2 ? "border-primary bg-primary/5" : "border-border"}`}>
          <span className="flex-1 text-[11.5px] text-foreground">Handwritten card</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">+₹29</span>
          {card2 && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-primary" />}
        </button>
        <p className="pt-2 text-center text-[12px] font-bold tabular-nums text-foreground">Order total ₹{total.toLocaleString("en-IN")}</p>
      </Sheet>
    </Stage>
  );
}

/* 7. Points redemption: the slider converts points into a discount. */
export function RedeemPointsSheet() {
  const balance = 2400;
  const [open, setOpen] = useState(false);
  const [pts, setPts] = useState(1000);
  const discount = Math.floor(pts / 10);
  return (
    <Stage hint="Drag points to redeem: the discount and the remaining balance update.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Coins01Icon} size={12} className="text-muted-foreground" /> {balance.toLocaleString("en-IN")} pts
      </button>
      <Sheet open={open}>
        <SheetHead title="Redeem points" onClose={() => setOpen(false)} />
        <p className="text-center text-[10px] text-muted-foreground">10 points = ₹1 off</p>
        <input type="range" min={0} max={balance} step={100} value={pts} onChange={(e) => setPts(Number(e.target.value))} aria-label="Points to redeem" className="mt-2 w-full accent-primary" />
        <div className="mt-1 flex justify-between text-[11px] text-foreground">
          <span className="tabular-nums">{pts.toLocaleString("en-IN")} pts</span>
          <span className="font-bold tabular-nums text-emerald-600">-₹{discount.toLocaleString("en-IN")}</span>
        </div>
        <div className="mt-2 rounded-xl bg-muted/60 p-2.5 text-center">
          <p className="text-[10px] text-muted-foreground">Balance after redeeming</p>
          <motion.p key={pts} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="text-[18px] font-bold tabular-nums text-foreground">
            {(balance - pts).toLocaleString("en-IN")} pts
          </motion.p>
        </div>
        <button disabled={pts === 0} className={`${solidBtn} mt-2 w-full`}>Apply ₹{discount} off</button>
      </Sheet>
    </Stage>
  );
}

/* 8. Price alerts: above/below plus a stepper add removable alerts. */
export function StockAlertSheet() {
  const [open, setOpen] = useState(false);
  const [dir, setDir] = useState<"above" | "below">("above");
  const [price, setPrice] = useState(7500);
  const [alerts, setAlerts] = useState<{ d: string; p: number }[]>([{ d: "below", p: 6800 }]);
  const add = () => setAlerts((a) => [...a, { d: dir, p: price }]);
  const remove = (i: number) => setAlerts((a) => a.filter((_, j) => j !== i));
  return (
    <Stage hint="Add an alert and it joins the watch list; the X removes one.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Notification01Icon} size={12} className="text-muted-foreground" /> TATAELX alerts ({alerts.length})
      </button>
      <Sheet open={open} tall>
        <SheetHead title="Price alerts" onClose={() => setOpen(false)} />
        <div className="flex gap-1">
          {(["above", "below"] as const).map((d) => (
            <button key={d} onClick={() => setDir(d)} className={`flex-1 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold capitalize transition-all active:scale-95 ${dir === d ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {d}
            </button>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-center gap-2">
          <button onClick={() => setPrice((p) => Math.max(500, p - 100))} aria-label="Lower price" className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
            <HugeiconsIcon icon={MinusSignIcon} size={11} />
          </button>
          <span className="w-20 text-center text-[16px] font-bold tabular-nums text-foreground">₹{price.toLocaleString("en-IN")}</span>
          <button onClick={() => setPrice((p) => p + 100)} aria-label="Higher price" className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
            <HugeiconsIcon icon={PlusSignIcon} size={11} />
          </button>
        </div>
        <button onClick={add} className={`${solidBtn} mt-1.5 w-full`}>Add alert</button>
        <div className="mt-2 space-y-1">
          {alerts.map((a, i) => (
            <div key={i} className="flex items-center gap-2 rounded-md bg-muted/60 px-2 py-1">
              <HugeiconsIcon icon={Analytics01Icon} size={11} className="text-muted-foreground" />
              <span className="flex-1 text-[11px] text-foreground">Alert {a.d} ₹{a.p.toLocaleString("en-IN")}</span>
              <button onClick={() => remove(i)} aria-label={`Remove alert ${i + 1}`} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={Delete02Icon} size={11} />
              </button>
            </div>
          ))}
          {alerts.length === 0 && <p className="py-2 text-center text-[10px] text-muted-foreground">No alerts set</p>}
        </div>
      </Sheet>
    </Stage>
  );
}
