"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  CloudBackupIcon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Copy01Icon,
  Mail01Icon,
  MinusSignIcon,
  MoonIcon,
  NotificationOff01Icon,
  PlusSignIcon,
  RefreshIcon,
  StarIcon,
  UserGroupIcon,
  VolumeOffIcon,
} from "@hugeicons/core-free-icons";

/* Batch 33 - Menus. Kowalski: origin-at-trigger entries, ease-out.      */
/* Every control works; picks change real demo state. Chevrons only.      */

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

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-all hover:bg-muted active:scale-95 sm:text-[11.5px]";
const item =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-popover-foreground transition-colors hover:bg-muted";
const popCls =
  "absolute top-full z-20 mt-1.5 w-full max-w-[260px] rounded-xl border border-border bg-popover p-1.5 shadow-lg shadow-black/5";
const check = <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} className="ml-auto text-primary" />;

function Panel({ children, open }: { children: React.ReactNode; open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -3 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          style={{ transformOrigin: "top left" }}
          className={popCls}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Chev({ open }: { open: boolean }) {
  return (
    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="ml-auto">
      <HugeiconsIcon icon={ArrowDown01Icon} size={11} className="text-muted-foreground" />
    </motion.span>
  );
}

/* 1. Minimum-rating filter with a live matching-places count. */
export function RatingFilterMenu() {
  const places = [
    { n: "Blue Tokai", r: 4.6 },
    { n: "Cafe Lota", r: 4.3 },
    { n: "Chai Point", r: 3.8 },
    { n: "Third Wave", r: 4.7 },
    { n: "Keventers", r: 3.4 },
  ];
  const [min, setMin] = useState(4);
  const [open, setOpen] = useState(false);
  const match = places.filter((p) => p.r >= min);
  return (
    <Stage hint="Each rating tier re-filters the list; the count follows instantly.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={StarIcon} size={12} className="text-amber-500" />
          <span>{min}+ stars</span>
          <span className="text-[10px] text-muted-foreground">{match.length} places</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {[3, 4, 4.5].map((m) => (
            <button key={m} onClick={() => setMin(m)} className={item}>
              <span className="flex items-center gap-0.5">
                {Array.from({ length: Math.ceil(m) }).map((_, i) => (
                  <HugeiconsIcon key={i} icon={StarIcon} size={10} className="text-amber-500" />
                ))}
              </span>
              <span>{m}+</span>
              <span className="ml-auto text-[10px] text-muted-foreground">{places.filter((p) => p.r >= m).length}</span>
              {min === m && check}
            </button>
          ))}
          <div className="mt-1 border-t border-border px-2 pb-1 pt-1.5">
            {match.map((p) => (
              <p key={p.n} className="flex justify-between py-0.5 text-[11px] text-muted-foreground"><span>{p.n}</span><span className="tabular-nums">{p.r}</span></p>
            ))}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 2. Backup schedule picker plus a real back-up-now progress run. */
export function BackupScheduleMenu() {
  const freqs = ["Daily", "Weekly", "Monthly"];
  const [freq, setFreq] = useState("Daily");
  const [open, setOpen] = useState(false);
  const [prog, setProg] = useState<number | null>(null);
  useEffect(() => {
    if (prog === null) return;
    const id = setInterval(() => setProg((p) => (p === null || p >= 100 ? p : p + 10)), 180);
    return () => clearInterval(id);
  }, [prog]);
  return (
    <Stage hint="Back up now runs a real progress bar to 100%; the schedule pick sticks.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={CloudBackupIcon} size={12} className="text-muted-foreground" />
          <span>Backups: {freq.toLowerCase()}</span>
          <span className="text-[10px] text-muted-foreground">{prog === 100 ? "just now" : "last 2h ago"}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {freqs.map((f) => (
            <button key={f} onClick={() => setFreq(f)} className={item}>
              <span>{f}</span>
              {freq === f && check}
            </button>
          ))}
          <div className="mt-1 border-t border-border p-1.5">
            {prog === null || prog === 100 ? (
              <button onClick={() => setProg(0)} className="flex w-full items-center justify-center gap-1 rounded-md bg-primary px-2 py-1.5 text-[10px] font-semibold text-primary-foreground transition-all active:scale-95">
                <HugeiconsIcon icon={RefreshIcon} size={10} /> {prog === 100 ? "Back up again" : "Back up now"}
              </button>
            ) : (
              <div className="px-1 py-1">
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div animate={{ width: `${prog}%` }} transition={{ duration: 0.15 }} className="h-full bg-primary" />
                </div>
                <p className="pt-1 text-center text-[10px] tabular-nums text-muted-foreground">Backing up... {prog}%</p>
              </div>
            )}
            {prog === 100 && <p className="pt-1 text-center text-[10px] font-medium text-emerald-600">Backup complete</p>}
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 3. Mute durations with a live muted-until state and unmute. */
export function MuteChannelMenu() {
  const opts = ["1 hour", "8 hours", "1 week", "Always"];
  const [muted, setMuted] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Pick a mute window and the trigger flips to muted; Unmute restores it.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={muted ? VolumeOffIcon : NotificationOff01Icon} size={12} className={muted ? "text-amber-500" : "text-muted-foreground"} />
          <span className="truncate"># general</span>
          <span className={`text-[10px] ${muted ? "font-semibold text-amber-600" : "text-muted-foreground"}`}>{muted ? `Muted: ${muted}` : "Notifications on"}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <p className="px-2 pb-1 pt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Mute for</p>
          {opts.map((o) => (
            <button key={o} onClick={() => setMuted(o)} className={item}>
              <span>{o}</span>
              {muted === o && check}
            </button>
          ))}
          {muted && (
            <button onClick={() => setMuted(null)} className="mt-1 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-red-600 transition-colors hover:bg-red-500/10">
              <HugeiconsIcon icon={VolumeOffIcon} size={12} /> Unmute channel
            </button>
          )}
        </Panel>
      </div>
    </Stage>
  );
}

/* 4. Guest steppers that recompute the stay total. */
export function BookingGuestsMenu() {
  const rate = 3200;
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [open, setOpen] = useState(false);
  const total = rate + (adults - 1) * 800 + kids * 400;
  const Stepper = ({ label, val, set, min }: { label: string; val: number; set: (v: number) => void; min: number }) => (
    <div className="flex items-center justify-between px-2 py-1">
      <span className="text-[12px] text-popover-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <button onClick={() => set(Math.max(min, val - 1))} aria-label={`Fewer ${label}`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
          <HugeiconsIcon icon={MinusSignIcon} size={10} />
        </button>
        <span className="w-4 text-center text-[11px] font-bold tabular-nums text-popover-foreground">{val}</span>
        <button onClick={() => set(Math.min(6, val + 1))} aria-label={`More ${label}`} className="rounded-md border border-border p-1 transition-all hover:bg-muted active:scale-90">
          <HugeiconsIcon icon={PlusSignIcon} size={10} />
        </button>
      </div>
    </div>
  );
  return (
    <Stage hint="Every step recalculates the nightly total in the trigger.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={UserGroupIcon} size={12} className="text-muted-foreground" />
          <span>{adults} adult{adults > 1 ? "s" : ""}{kids ? `, ${kids} kid${kids > 1 ? "s" : ""}` : ""}</span>
          <span className="font-bold text-foreground">₹{total.toLocaleString("en-IN")}/night</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <Stepper label="Adults" val={adults} set={setAdults} min={1} />
          <Stepper label="Children" val={kids} set={setKids} min={0} />
          <p className="border-t border-border px-2 pb-1 pt-1.5 text-[10px] text-muted-foreground">Base ₹{rate.toLocaleString("en-IN")} + ₹800/adult + ₹400/kid</p>
        </Panel>
      </div>
    </Stage>
  );
}

/* 5. Signature picker with a live formatted preview. */
export function EmailSignatureMenu() {
  const sigs = [
    { n: "Formal", body: "Regards,\nBandi Maya\nProduct Lead" },
    { n: "Short", body: "- Bandi" },
    { n: "With phone", body: "Best,\nBandi Maya\n+91 99516 72843" },
  ];
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Switch signatures and the preview card rewrites itself.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={Mail01Icon} size={12} className="text-muted-foreground" />
          <span>Signature: {sigs[sel].n}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {sigs.map((s, i) => (
            <button key={s.n} onClick={() => setSel(i)} className={item}>
              <span>{s.n}</span>
              {sel === i && check}
            </button>
          ))}
          <motion.div key={sel} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18, ease: EASE_OUT }} className="mt-1 rounded-lg bg-muted/60 p-2">
            <p className="whitespace-pre-line font-mono text-[10.5px] leading-snug text-foreground">{sigs[sel].body}</p>
          </motion.div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 6. Round-up donations: toggling updates the monthly donated total. */
export function RoundUpMenu() {
  const txns = [
    { n: "Groceries", amt: 476 },
    { n: "Cab ride", amt: 232 },
    { n: "Coffee", amt: 180 },
  ];
  const [on, setOn] = useState(true);
  const [open, setOpen] = useState(false);
  const roundup = (a: number) => Math.ceil(a / 10) * 10 - a;
  const monthTotal = txns.reduce((a, t) => a + roundup(t.amt), 0);
  return (
    <Stage hint="Toggle round-ups and the donated total drops to zero for real.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={MoonIcon} size={12} className="text-muted-foreground" />
          <span>Round-up giving</span>
          <span className={`text-[10px] font-semibold ${on ? "text-emerald-600" : "text-muted-foreground"}`}>{on ? `₹${monthTotal} this month` : "Off"}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-[12px] text-popover-foreground">Round up purchases</span>
            <button onClick={() => setOn((v) => !v)} aria-label="Toggle round-up" className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${on ? "justify-end bg-primary" : "justify-start bg-muted"}`}>
              <motion.span layout transition={{ duration: 0.15, ease: EASE_OUT }} className="h-4 w-4 rounded-full bg-white shadow" />
            </button>
          </div>
          <div className="mt-1 border-t border-border px-2 pb-1 pt-1.5">
            {txns.map((t) => (
              <p key={t.n} className="flex justify-between py-0.5 text-[11px] text-muted-foreground">
                <span>{t.n} ₹{t.amt}</span>
                <span className={`tabular-nums ${on ? "text-emerald-600" : ""}`}>{on ? `+₹${roundup(t.amt)}` : "-"}</span>
              </p>
            ))}
            <p className="flex justify-between border-t border-border pt-1 text-[11px] font-semibold text-foreground"><span>Donated</span><span>₹{on ? monthTotal : 0}</span></p>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}

/* 7. Calendar feed subscriptions that change the event count. */
export function CalendarFeedMenu() {
  const feeds = [
    { n: "Public holidays", ev: 14, on: true },
    { n: "Team birthdays", ev: 9, on: false },
    { n: "Release calendar", ev: 6, on: true },
    { n: "Sports fixtures", ev: 21, on: false },
  ];
  const [rows, setRows] = useState(feeds);
  const [open, setOpen] = useState(false);
  const total = rows.filter((f) => f.on).reduce((a, f) => a + f.ev, 0);
  const toggle = (n: string) => setRows((rs) => rs.map((f) => (f.n === n ? { ...f, on: !f.on } : f)));
  return (
    <Stage hint="Subscribe or drop feeds; your calendar total changes by their events.">
      <div className="relative w-full max-w-[240px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <HugeiconsIcon icon={Calendar03Icon} size={12} className="text-muted-foreground" />
          <span>Calendar feeds</span>
          <span className="text-[10px] text-muted-foreground">{total} events</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          {rows.map((f) => (
            <button key={f.n} onClick={() => toggle(f.n)} className={item}>
              <span className={`h-2 w-2 rounded-full ${f.on ? "bg-primary" : "bg-muted"}`} />
              <span className="flex-1">{f.n}</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">{f.ev}</span>
              {f.on && check}
            </button>
          ))}
          <p className="border-t border-border px-2 pb-1 pt-1.5 text-[10px] text-muted-foreground">{total} events land in your calendar</p>
        </Panel>
      </div>
    </Stage>
  );
}

/* 8. Passphrase generator: length slider, regenerate, strength meter. */
export function PassphraseGenMenu() {
  const words = ["orbit", "lumen", "cedar", "maple", "quartz", "river", "ember", "frost", "willow", "atlas", "coral", "drift"];
  const [len, setLen] = useState(4);
  const [seedN, setSeedN] = useState(3);
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const phrase = Array.from({ length: len }).map((_, i) => words[(seedN * 5 + i * 3) % words.length]).join("-");
  const strength = len <= 3 ? ["Weak", "text-red-600"] : len <= 5 ? ["Good", "text-amber-600"] : ["Strong", "text-emerald-600"];
  const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 1200); };
  return (
    <Stage hint="Drag the length, regenerate the words, copy with feedback.">
      <div className="relative w-full max-w-[250px]">
        <button onClick={() => setOpen((o) => !o)} className={`${triggerBtn} w-full`}>
          <span className="truncate font-mono text-[11px]">{phrase}</span>
          <Chev open={open} />
        </button>
        <Panel open={open}>
          <div className="flex justify-between px-2 pt-0.5 text-[11px] text-popover-foreground">
            <span>Words: {len}</span>
            <span className={`font-semibold ${strength[1]}`}>{strength[0]}</span>
          </div>
          <input type="range" min={3} max={8} value={len} onChange={(e) => setLen(Number(e.target.value))} aria-label="Words count" className="mx-2 mt-1 w-[calc(100%-16px)] accent-primary" />
          <div className="h-1.5 mx-2 mt-1 overflow-hidden rounded-full bg-muted">
            <motion.div animate={{ width: `${(len / 8) * 100}%` }} transition={{ duration: 0.25, ease: EASE_OUT }} className={`h-full ${len <= 3 ? "bg-red-500" : len <= 5 ? "bg-amber-500" : "bg-emerald-500"}`} />
          </div>
          <p className="mt-2 truncate rounded-lg bg-muted/60 px-2 py-1.5 font-mono text-[10.5px] text-foreground">{phrase}</p>
          <div className="mt-1 flex gap-1 px-0.5 pb-0.5">
            <button onClick={() => { setSeedN((s) => s + 1); setCopied(false); }} className="flex flex-1 items-center justify-center gap-1 rounded-md border border-border px-2 py-1.5 text-[10px] font-semibold text-foreground transition-all hover:bg-muted active:scale-95">
              <HugeiconsIcon icon={RefreshIcon} size={10} /> Regenerate
            </button>
            <button onClick={copy} className="flex flex-1 items-center justify-center gap-1 rounded-md bg-primary px-2 py-1.5 text-[10px] font-semibold text-primary-foreground transition-all active:scale-95">
              <HugeiconsIcon icon={copied ? CheckmarkCircle02Icon : Copy01Icon} size={10} /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </Panel>
      </div>
    </Stage>
  );
}
