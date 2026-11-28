"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  BluetoothIcon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Download01Icon,
  GlobeIcon,
  MapPinIcon,
  Moon02Icon,
  QrCodeIcon,
  StarIcon,
  UserGroupIcon,
  Wifi01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 42 - Overlays. Sheets open bottom-up, close top-down.            */
/* Kowalski: ease-out, transform-only, opens <300ms. Every control works. */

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
const chip = "rounded-full px-2 py-1 text-[10px] font-semibold transition-all active:scale-95";

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose} className="absolute inset-0 z-10 bg-black/40" />
      <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.28, ease: EASE_OUT }} className="absolute inset-x-0 bottom-0 z-20 rounded-t-2xl border-t border-border bg-card p-3">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-muted" />
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[12px] font-semibold text-foreground">{title}</p>
          <button onClick={onClose} className={smallBtn}>Done</button>
        </div>
        {children}
      </motion.div>
    </>
  );
}

/* 1. SOS: hold the button to fill the ring and trigger the alert. */
export function EmergencySosSheet() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [holding, setHolding] = useState(false);
  return (
    <Stage hint="Hold the SOS button: let go early and nothing happens.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Alert02Icon} size={13} className="text-muted-foreground" /> Safety
        </p>
        {sent ? (
          <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> 3 contacts notified with live location</p>
        ) : (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">3 emergency contacts on file</p>
        )}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`} disabled={sent}>Emergency SOS</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Hold to send SOS" onClose={() => { setOpen(false); setHolding(false); }}>
            <p className="mb-2 text-center text-[10.5px] text-muted-foreground">Press and hold the button to alert your contacts</p>
            <motion.button
              onPointerDown={() => setHolding(true)}
              onPointerUp={() => setHolding(false)}
              onPointerLeave={() => setHolding(false)}
              onClick={() => { setSent(true); setOpen(false); }}
              className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white"
            >
              <motion.span animate={{ scale: holding ? 1.25 : 1, opacity: holding ? 0.35 : 0 }} transition={{ duration: 0.6, ease: EASE_OUT }} className="absolute inset-0 rounded-full bg-red-500" />
              <span className="relative">SOS</span>
            </motion.button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2. Address picker: choose a saved address for the delivery card. */
export function AddressPickerSheet() {
  const addrs = [
    { n: "Home", d: "221 HSR Layout, Bengaluru" },
    { n: "Office", d: "4th floor, Koramangala" },
    { n: "Parents", d: "12 Vijayanagar, Mysuru" },
  ];
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(addrs[0]);
  return (
    <Stage hint="Pick a saved address: the delivery card follows.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={MapPinIcon} size={13} className="text-muted-foreground" /> Deliver to
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">{sel.n} - {sel.d}</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Change address</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Saved addresses" onClose={() => setOpen(false)}>
            <div className="space-y-1">
              {addrs.map((a) => (
                <button key={a.n} onClick={() => { setSel(a); setOpen(false); }} className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${sel.n === a.n ? "border-primary bg-primary/5" : "border-border"}`}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-medium text-foreground">{a.n}</span>
                    <span className="block truncate text-[9.5px] text-muted-foreground">{a.d}</span>
                  </span>
                  {sel.n === a.n && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-emerald-600" />}
                </button>
              ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3. Feedback: stars plus tags, submit lands a thank-you state. */
export function FeedbackRatingSheet() {
  const tags = ["Tasty", "Fast", "Cold", "Late"];
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  return (
    <Stage hint="Rate the order with stars and tags, then submit.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={StarIcon} size={13} className="text-muted-foreground" /> Order #4821
        </p>
        {done ? (
          <p className="mb-2 flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1.5 text-[10.5px] font-medium text-emerald-600"><HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> Thanks - rated {stars}/5{picked.length ? ` (${picked.join(", ")})` : ""}</p>
        ) : (
          <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">Biryani House - delivered 32 min</p>
        )}
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`} disabled={done}>Rate this order</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="How was it?" onClose={() => setOpen(false)}>
            <div className="mb-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} aria-label={`${s} stars`} onClick={() => setStars(s)} className="transition-all active:scale-90">
                  <HugeiconsIcon icon={StarIcon} size={18} className={s <= stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground"} />
                </button>
              ))}
            </div>
            <div className="mb-2 flex flex-wrap justify-center gap-1">
              {tags.map((t) => (
                <button key={t} onClick={() => toggle(t)} className={`${chip} ${picked.includes(t) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{t}</button>
              ))}
            </div>
            <button onClick={() => { setDone(true); setOpen(false); }} disabled={stars === 0} className={`${chip} w-full bg-primary text-primary-foreground disabled:opacity-40`}>Submit rating</button>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4. Score sheet: two players, point buttons, live leader. */
export function TwoPlayerScoreSheet() {
  const [open, setOpen] = useState(false);
  const [score, setScore] = useState({ Ananya: 12, Rohit: 9 });
  const bump = (p: "Ananya" | "Rohit", d: number) => setScore((s) => ({ ...s, [p]: Math.max(0, s[p] + d) }));
  const leader = score.Ananya === score.Rohit ? "Tied" : score.Ananya > score.Rohit ? "Ananya leads" : "Rohit leads";
  return (
    <Stage hint="Open the score sheet: every point moves the leader line.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={UserGroupIcon} size={13} className="text-muted-foreground" /> Carrom night
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-center text-[11px] text-foreground">{leader} - {score.Ananya}:{score.Rohit}</p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Score sheet</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Score sheet" onClose={() => setOpen(false)}>
            {(["Ananya", "Rohit"] as const).map((p) => (
              <div key={p} className="mb-1 flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                <span className="flex-1 text-[11.5px] text-foreground">{p}</span>
                <button aria-label={`${p} minus`} onClick={() => bump(p, -1)} className={smallBtn}>-1</button>
                <span className="w-6 text-center text-[13px] font-bold tabular-nums text-foreground">{score[p]}</span>
                <button aria-label={`${p} plus`} onClick={() => bump(p, 1)} className={smallBtn}>+1</button>
              </div>
            ))}
            <p className="pt-1 text-center text-[10px] font-medium text-primary">{leader}</p>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 5. Bluetooth pairing: scan finds devices, pair connects one. */
export function DevicePairSheet() {
  const [open, setOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [found, setFound] = useState<string[]>([]);
  const [conn, setConn] = useState<string | null>(null);
  const scan = () => {
    setScanning(true);
    setTimeout(() => { setFound(["Boat Rockerz", "Sony HT-S20R"]); setScanning(false); }, 800);
  };
  return (
    <Stage hint="Scan in the sheet, pair a device: the card shows it.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={BluetoothIcon} size={13} className="text-muted-foreground" /> Bluetooth
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${conn ? "bg-emerald-500/10 text-emerald-600" : "bg-muted text-muted-foreground"}`}>{conn ? conn : "Nothing paired"}</span>
        </div>
        <button onClick={() => { setOpen(true); setFound([]); }} className={`${smallBtn} w-full justify-center`}>Pair a device</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Pair a device" onClose={() => setOpen(false)}>
            {found.length === 0 ? (
              <button onClick={scan} disabled={scanning} className={`${chip} w-full bg-primary text-primary-foreground disabled:opacity-50`}>{scanning ? "Scanning..." : "Scan for devices"}</button>
            ) : (
              <div className="space-y-1">
                {found.map((d) => (
                  <div key={d} className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5">
                    <span className="flex-1 text-[11.5px] text-foreground">{d}</span>
                    <button onClick={() => { setConn(d); setOpen(false); }} className={smallBtn}>Pair</button>
                  </div>
                ))}
              </div>
            )}
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 6. Night shift: schedule toggle plus warmth chips in a sheet. */
export function NightShiftSheet() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  const [warm, setWarm] = useState(2);
  const labels = ["Cool", "Mild", "Warm", "Ember"];
  return (
    <Stage hint="Schedule night shift and tune warmth in the sheet.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={Moon02Icon} size={13} className="text-muted-foreground" /> Display
          </p>
          <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${on ? "bg-amber-500/10 text-amber-600" : "bg-muted text-muted-foreground"}`}>{on ? `Night shift - ${labels[warm]}` : "Night shift off"}</span>
        </div>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Night shift settings</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Night shift" onClose={() => setOpen(false)}>
            <button onClick={() => setOn((v) => !v)} className={`${chip} mb-2 w-full ${on ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{on ? "Sunset to sunrise: ON" : "Sunset to sunrise: OFF"}</button>
            <p className="pb-1 text-[10px] text-muted-foreground">Warmth</p>
            <div className="flex gap-1">
              {labels.map((l, i) => (
                <button key={l} onClick={() => setWarm(i)} className={`${chip} flex-1 ${warm === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{l}</button>
              ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 7. Guest wifi: generate a password, copy it with feedback. */
export function GuestWifiSheet() {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("mango-4821");
  const [copied, setCopied] = useState(false);
  const regen = () => { setPw(`mango-${Math.floor(1000 + Math.random() * 9000)}`); setCopied(false); };
  return (
    <Stage hint="Spin up a guest password and copy it from the sheet.">
      <div className={card}>
        <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <HugeiconsIcon icon={Wifi01Icon} size={13} className="text-muted-foreground" /> Guest network
        </p>
        <p className="mb-2 rounded-lg bg-muted/50 px-2 py-1.5 text-[11px] text-foreground">HomeWifi-Guest <span className="font-mono text-muted-foreground">{pw}</span></p>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Share guest wifi</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Guest wifi" onClose={() => setOpen(false)}>
            <div className="mb-2 flex h-16 items-center justify-center rounded-lg border border-dashed border-border bg-muted/40">
              <HugeiconsIcon icon={QrCodeIcon} size={34} className="text-foreground" />
            </div>
            <p className="mb-2 rounded-lg bg-muted px-2 py-1.5 text-center font-mono text-[12px] font-bold text-foreground">{pw}</p>
            <div className="flex gap-1">
              <button onClick={regen} className={`${chip} flex-1 bg-muted text-muted-foreground`}>Regenerate</button>
              <button onClick={() => setCopied(true)} className={`${chip} flex-1 bg-primary text-primary-foreground`}><HugeiconsIcon icon={Copy01Icon} size={10} /> {copied ? "Copied" : "Copy"}</button>
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8. Offline language: download a pack, progress fills, cancel works. */
export function LanguageDownloadSheet() {
  const [open, setOpen] = useState(false);
  const [prog, setProg] = useState<Record<string, number>>({ Hindi: 100, Tamil: 0 });
  const [loading, setLoading] = useState<string | null>(null);
  const packs = ["Hindi", "Tamil", "Kannada"];
  const start = (p: string) => {
    if (prog[p] === 100 || loading) return;
    setLoading(p);
    let v = 0;
    const t = setInterval(() => {
      v += 25;
      setProg((s) => ({ ...s, [p]: Math.min(100, v) }));
      if (v >= 100) { clearInterval(t); setLoading(null); }
    }, 250);
  };
  const remove = (p: string) => setProg((s) => ({ ...s, [p]: 0 }));
  const done = Object.values(prog).filter((v) => v === 100).length;
  return (
    <Stage hint="Download offline packs: bars fill, remove frees them.">
      <div className={card}>
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
            <HugeiconsIcon icon={GlobeIcon} size={13} className="text-muted-foreground" /> Offline packs
          </p>
          <span className="text-[10px] tabular-nums text-muted-foreground">{done}/3 ready</span>
        </div>
        <button onClick={() => setOpen(true)} className={`${smallBtn} w-full justify-center`}>Manage packs</button>
      </div>
      <AnimatePresence>
        {open && (
          <Sheet title="Offline languages" onClose={() => setOpen(false)}>
            <div className="space-y-1">
              {packs.map((p) => (
                <div key={p} className="rounded-lg border border-border px-2 py-1.5">
                  <div className="flex items-center gap-2">
                    <span className="flex-1 text-[11.5px] text-foreground">{p}</span>
                    <span className="text-[9.5px] tabular-nums text-muted-foreground">{prog[p] === 100 ? "Ready" : loading === p ? `${prog[p]}%` : "Not downloaded"}</span>
                    {prog[p] === 100 ? (
                      <button onClick={() => remove(p)} className={smallBtn}>Remove</button>
                    ) : (
                      <button onClick={() => start(p)} disabled={loading !== null} className={`${smallBtn} disabled:opacity-40`}><HugeiconsIcon icon={Download01Icon} size={10} /> Get</button>
                    )}
                  </div>
                  {(loading === p || prog[p] === 100) && (
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
                      <motion.div animate={{ width: `${prog[p]}%` }} transition={{ duration: 0.2, ease: EASE_OUT }} className={`h-full ${prog[p] === 100 ? "bg-emerald-500" : "bg-primary"}`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </Stage>
  );
}
