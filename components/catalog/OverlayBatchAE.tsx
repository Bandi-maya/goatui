"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArmchairIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  DatabaseIcon,
  Delete02Icon,
  Download04Icon,
  Location01Icon,
  LockPasswordIcon,
  Mic01Icon,
  MinusSignIcon,
  Money03Icon,
  PackageIcon,
  PauseIcon,
  PlayIcon,
  PlusSignIcon,
  RefreshIcon,
  StopIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

/* Batch 30 - Overlays. Kowalski: bottom-up entries, ease-out, press      */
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

/* 1. Order tracking sheet: refresh walks the courier timeline forward. */
export function OrderTrackingSheet() {
  const steps = ["Order placed", "Packed", "Out for delivery", "Delivered"];
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(1);
  const refresh = () => setAt((a) => Math.min(steps.length - 1, a + 1));
  return (
    <Stage hint="Refresh fetches a newer tracking state: the timeline advances and ETAs update.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={PackageIcon} size={12} className="text-muted-foreground" /> Track order
      </button>
      <Sheet open={open}>
        <SheetHead title="Order #5821" onClose={() => setOpen(false)} />
        <div className="space-y-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <motion.span
                animate={{ scale: i === at ? [1, 1.15, 1] : 1 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className={`flex h-5 w-5 items-center justify-center rounded-full ${i <= at ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground"}`}
              >
                {i <= at ? <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} /> : <span className="text-[9px]">{i + 1}</span>}
              </motion.span>
              <p className={`text-[12px] ${i <= at ? "font-medium text-foreground" : "text-muted-foreground"}`}>{s}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[10px] text-muted-foreground">{at === steps.length - 1 ? "Delivered just now" : `ETA ${25 - at * 8} min`}</p>
          <button onClick={refresh} disabled={at === steps.length - 1} className={solidBtn}>
            <HugeiconsIcon icon={RefreshIcon} size={11} /> Refresh
          </button>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 2. Storage manager: clearing the cache frees space and shrinks the bar. */
export function StorageManagerSheet() {
  const [open, setOpen] = useState(false);
  const [cache, setCache] = useState(820);
  const media = 2140;
  const apps = 1310;
  const total = 5120;
  const used = media + apps + cache;
  const pct = (v: number) => `${(v / total) * 100}%`;
  return (
    <Stage hint="Clear cache really frees it: the bar and the free-space line update.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={DatabaseIcon} size={12} className="text-muted-foreground" /> Storage
      </button>
      <Sheet open={open}>
        <SheetHead title="Storage" onClose={() => setOpen(false)} />
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div layout style={{ width: pct(media) }} className="bg-primary" />
          <motion.div layout style={{ width: pct(apps) }} className="bg-emerald-500" />
          <motion.div layout style={{ width: pct(cache) }} className="bg-amber-500" />
        </div>
        <div className="mt-2 space-y-1 text-[11px] text-muted-foreground">
          <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Media {(media / 1024).toFixed(1)} GB</p>
          <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Apps {(apps / 1024).toFixed(1)} GB</p>
          <p className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" /> Cache {cache} MB</p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[10px] font-medium text-foreground">{((total - used) / 1024).toFixed(2)} GB free of 5 GB</p>
          <button onClick={() => setCache(0)} disabled={cache === 0} className={solidBtn}>
            <HugeiconsIcon icon={Delete02Icon} size={11} /> Clear cache
          </button>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 3. Passcode sheet: real 4-digit pad, wrong codes shake, 1234 unlocks. */
export function PasscodeLockSheet() {
  const [open, setOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [state, setState] = useState<"idle" | "err" | "ok">("idle");
  const press = (d: string) => {
    if (state === "ok") return;
    const next = (pin + d).slice(0, 4);
    setPin(next);
    setState("idle");
    if (next.length === 4) setState(next === "1234" ? "ok" : "err");
    if (next.length === 4 && next !== "1234") setTimeout(() => setPin(""), 450);
  };
  return (
    <Stage hint="Type 1234 to unlock; any other 4 digits shake and clear.">
      <button onClick={() => { setOpen(true); setPin(""); setState("idle"); }} className={ghostBtn}>
        <HugeiconsIcon icon={LockPasswordIcon} size={12} className="text-muted-foreground" /> Unlock vault
      </button>
      <Sheet open={open}>
        <SheetHead title="Enter passcode" onClose={() => setOpen(false)} />
        {state === "ok" ? (
          <p className="flex items-center justify-center gap-1.5 py-4 text-[12px] font-medium text-emerald-600">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} /> Vault unlocked
          </p>
        ) : (
          <>
            <motion.div animate={state === "err" ? { x: [0, -6, 6, -3, 0] } : {}} transition={{ duration: 0.25 }} className="mb-2 flex justify-center gap-2">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-2.5 w-2.5 rounded-full ${i < pin.length ? (state === "err" ? "bg-red-500" : "bg-primary") : "bg-muted"}`} />
              ))}
            </motion.div>
            {state === "err" && <p className="pb-1 text-center text-[10px] font-medium text-red-600">Wrong code - try again</p>}
            <div className="grid grid-cols-3 gap-1">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((d) =>
                d === "" ? (
                  <span key="x" />
                ) : (
                  <button
                    key={d}
                    onClick={() => (d === "del" ? (setPin((p) => p.slice(0, -1)), setState("idle")) : press(d))}
                    className="rounded-lg bg-muted py-2 text-[12px] font-semibold text-foreground transition-all hover:bg-muted/70 active:scale-95"
                  >
                    {d === "del" ? "⌫" : d}
                  </button>
                )
              )}
            </div>
          </>
        )}
      </Sheet>
    </Stage>
  );
}

/* 4. Split-the-bill sheet: people and tip change the per-person amount. */
export function SplitBillSheet() {
  const bill = 1840;
  const [open, setOpen] = useState(false);
  const [people, setPeople] = useState(2);
  const [tip, setTip] = useState(10);
  const totalBill = bill + Math.round((bill * tip) / 100);
  const per = Math.ceil(totalBill / people);
  return (
    <Stage hint="Step the people, pick a tip: the per-person total updates live.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={UserGroupIcon} size={12} className="text-muted-foreground" /> Split bill
      </button>
      <Sheet open={open}>
        <SheetHead title="Split ₹1,840" onClose={() => setOpen(false)} />
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-muted-foreground">People</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setPeople((p) => Math.max(1, p - 1))} aria-label="Fewer people" className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={MinusSignIcon} size={11} />
            </button>
            <span className="w-5 text-center text-[12px] font-bold tabular-nums text-foreground">{people}</span>
            <button onClick={() => setPeople((p) => Math.min(8, p + 1))} aria-label="More people" className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
              <HugeiconsIcon icon={PlusSignIcon} size={11} />
            </button>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-[11px] text-muted-foreground">Tip</p>
          <div className="flex gap-1">
            {[0, 10, 15].map((t) => (
              <button
                key={t}
                onClick={() => setTip(t)}
                className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-all active:scale-95 ${tip === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {t}%
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-muted/60 p-2.5 text-center">
          <p className="text-[10px] text-muted-foreground">Each pays (incl. ₹{Math.round((bill * tip) / 100)} tip)</p>
          <motion.p key={per} initial={{ scale: 0.94, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="text-[20px] font-bold tabular-nums text-foreground">
            ₹{per.toLocaleString("en-IN")}
          </motion.p>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 5. Download queue: progress advances; pause, resume and cancel all work. */
export function DownloadQueueSheet() {
  const seed = [
    { n: "Design kit.fig", p: 68, run: true },
    { n: "Brand video.mp4", p: 24, run: true },
    { n: "Fonts.zip", p: 92, run: false },
  ];
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(seed);
  useEffect(() => {
    if (!open) return;
    const id = setInterval(() => {
      setItems((list) => list.map((it) => (it.run && it.p < 100 ? { ...it, p: Math.min(100, it.p + 3) } : it)));
    }, 600);
    return () => clearInterval(id);
  }, [open]);
  const toggle = (n: string) => setItems((l) => l.map((it) => (it.n === n ? { ...it, run: !it.run } : it)));
  const remove = (n: string) => setItems((l) => l.filter((it) => it.n !== n));
  return (
    <Stage hint="Bars advance live; pause halts one download, cancel removes it.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Download04Icon} size={12} className="text-muted-foreground" /> Downloads ({items.length})
      </button>
      <Sheet open={open}>
        <SheetHead title="Downloads" onClose={() => setOpen(false)} />
        {items.length === 0 && <p className="py-3 text-center text-[11px] text-muted-foreground">Queue is empty</p>}
        <div className="space-y-2">
          {items.map((it) => (
            <div key={it.n} className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] text-foreground">{it.n}</p>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div animate={{ width: `${it.p}%` }} transition={{ duration: 0.4, ease: EASE_OUT }} className={`h-full ${it.p >= 100 ? "bg-emerald-500" : "bg-primary"}`} />
                </div>
              </div>
              <span className="w-8 text-right text-[10px] tabular-nums text-muted-foreground">{it.p >= 100 ? "Done" : `${it.p}%`}</span>
              {it.p < 100 && (
                <button onClick={() => toggle(it.n)} aria-label={`${it.run ? "Pause" : "Resume"} ${it.n}`} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={it.run ? PauseIcon : PlayIcon} size={11} />
                </button>
              )}
              <button onClick={() => remove(it.n)} aria-label={`Cancel ${it.n}`} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted active:scale-90">
                <HugeiconsIcon icon={Cancel01Icon} size={11} />
              </button>
            </div>
          ))}
        </div>
      </Sheet>
    </Stage>
  );
}

/* 6. Voice note recorder: record animates bars, stop locks a take, play. */
export function VoiceNoteSheet() {
  const [open, setOpen] = useState(false);
  const [rec, setRec] = useState(false);
  const [secs, setSecs] = useState(0);
  const [take, setTake] = useState<number | null>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!rec) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [rec]);
  useEffect(() => {
    if (!play || take === null) return;
    const id = setTimeout(() => setPlay(false), take * 1000);
    return () => clearTimeout(id);
  }, [play, take]);
  const stop = () => {
    setRec(false);
    if (secs > 0) setTake(secs);
  };
  return (
    <Stage hint="Record for real seconds, stop to keep the take, then play it back.">
      <button onClick={() => { setOpen(true); setTake(null); setSecs(0); setRec(false); }} className={ghostBtn}>
        <HugeiconsIcon icon={Mic01Icon} size={12} className="text-muted-foreground" /> Voice note
      </button>
      <Sheet open={open}>
        <SheetHead title="Voice note" onClose={() => setOpen(false)} />
        <div className="flex h-10 items-end justify-center gap-1">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              animate={rec ? { height: [6, 8 + ((i * 13 + secs * 7) % 22), 6] } : { height: 6 }}
              transition={rec ? { duration: 0.5, repeat: Infinity, delay: i * 0.04 } : { duration: 0.2 }}
              className={`w-1 rounded-full ${rec ? "bg-primary" : "bg-muted-foreground/40"}`}
            />
          ))}
        </div>
        <p className="pt-1 text-center font-mono text-[16px] font-bold tabular-nums text-foreground">
          {String(Math.floor(secs / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}
        </p>
        <div className="mt-2 flex justify-center gap-2">
          {!rec ? (
            <button onClick={() => { setSecs(0); setRec(true); setTake(null); }} className={solidBtn}>
              <HugeiconsIcon icon={Mic01Icon} size={11} /> {take === null ? "Record" : "Re-record"}
            </button>
          ) : (
            <button onClick={stop} className={solidBtn}>
              <HugeiconsIcon icon={StopIcon} size={11} /> Stop
            </button>
          )}
          {take !== null && !rec && (
            <button onClick={() => setPlay((p) => !p)} className={ghostBtn}>
              <HugeiconsIcon icon={play ? PauseIcon : PlayIcon} size={11} /> {play ? "Playing..." : `Play ${take}s`}
            </button>
          )}
        </div>
      </Sheet>
    </Stage>
  );
}

/* 7. Seat picker modal: tap seats, total and selection update. */
export function SeatSelectModal() {
  const rows = ["A", "B", "C"];
  const cols = [1, 2, 3, 4, 5, 6];
  const taken = ["A2", "B5", "C1"];
  const price = 320;
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (s: string) => setSel((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  return (
    <Stage hint="Pick seats in the map: the count and total follow every tap.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={ArmchairIcon} size={12} className="text-muted-foreground" /> Pick seats
      </button>
      <Sheet open={open}>
        <SheetHead title="Screen 4 - evening show" onClose={() => setOpen(false)} />
        <div className="mx-auto mb-2 h-1.5 w-2/3 rounded-full bg-muted" />
        <div className="space-y-1">
          {rows.map((r) => (
            <div key={r} className="flex items-center justify-center gap-1">
              {cols.map((c) => {
                const id = `${r}${c}`;
                const isTaken = taken.includes(id);
                const isSel = sel.includes(id);
                return (
                  <button
                    key={id}
                    disabled={isTaken}
                    onClick={() => toggle(id)}
                    aria-label={`Seat ${id}`}
                    className={`h-7 w-7 rounded-t-lg text-[8px] font-bold transition-all active:scale-90 ${isTaken ? "cursor-not-allowed bg-muted text-muted-foreground/40" : isSel ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary"}`}
                  >
                    {id}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[10px] text-muted-foreground">{sel.length === 0 ? "No seats selected" : `${sel.length} seat${sel.length > 1 ? "s" : ""}: ${[...sel].sort().join(", ")}`}</p>
          <p className="text-[12px] font-bold tabular-nums text-foreground">₹{(sel.length * price).toLocaleString("en-IN")}</p>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 8. Live-location share sheet: pick a window, a real countdown runs. */
export function LocationShareSheet() {
  const opts = [
    { label: "15 min", s: 15 * 60 },
    { label: "1 hour", s: 60 * 60 },
    { label: "8 hours", s: 8 * 60 * 60 },
  ];
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(1);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (left === null || left <= 0) return;
    const id = setInterval(() => setLeft((l) => (l === null || l <= 1 ? 0 : l - 1)), 1000);
    return () => clearInterval(id);
  }, [left]);
  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return h > 0 ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m ${String(s % 60).padStart(2, "0")}s`;
  };
  return (
    <Stage hint="Start sharing for a window: the countdown ticks and Stop ends it.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Location01Icon} size={12} className="text-muted-foreground" /> Share location
      </button>
      <Sheet open={open}>
        <SheetHead title="Share live location" onClose={() => setOpen(false)} />
        {left === null || left === 0 ? (
          <>
            {left === 0 && <p className="pb-2 text-center text-[10px] font-medium text-muted-foreground">Sharing window ended</p>}
            <div className="flex gap-1">
              {opts.map((o, i) => (
                <button
                  key={o.label}
                  onClick={() => setPick(i)}
                  className={`flex-1 rounded-lg px-2 py-2 text-[11px] font-semibold transition-all active:scale-95 ${pick === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <button onClick={() => setLeft(opts[pick].s)} className={`${solidBtn} mt-2 w-full`}>
              Start sharing with Asha
            </button>
          </>
        ) : (
          <div className="py-2 text-center">
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Sharing live with Asha
            </p>
            <p className="py-1 font-mono text-[20px] font-bold tabular-nums text-foreground" data-testid="loc-left">{fmt(left)}</p>
            <button onClick={() => setLeft(null)} className={ghostBtn}>
              <HugeiconsIcon icon={Cancel01Icon} size={11} /> Stop sharing
            </button>
          </div>
        )}
      </Sheet>
    </Stage>
  );
}
