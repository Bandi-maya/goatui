"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Coupon01Icon,
  DashboardSpeed01Icon,
  LockPasswordIcon,
  PartyIcon,
  PauseIcon,
  PenTool01Icon,
  PlayIcon,
  RefreshIcon,
  Scissor01Icon,
  ShieldCheckIcon,
  ViewIcon,
  ViewOffIcon,
  Wifi01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 26 - Overlays. Kowalski: bottom-up entries, ease-out, press      */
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

/* 1. Clip trimmer with working range handles. */
export function ClipEditorModal() {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(15);
  const [end, setEnd] = useState(70);
  const clamp = (a: number, b: number) => [Math.min(a, b - 5), Math.max(b, a + 5)];
  return (
    <Stage hint="Step the trim handles: the keep-region and duration update for real.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Scissor01Icon} size={13} className="text-muted-foreground" /> Trim clip
      </button>
      <Sheet open={open}>
        <p className="pb-2 text-[12px] font-semibold">Trim to {Math.max(0, end - start)}s</p>
        <div className="relative h-10 overflow-hidden rounded-lg border border-border bg-muted/60">
          <div className="absolute inset-y-0 bg-primary/20" style={{ left: `${start}%`, right: `${100 - end}%` }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="absolute inset-y-2 w-px bg-border" style={{ left: `${20 + i * 15}%` }} />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
          <span className="tabular-nums">in {start}%</span>
          <span className="tabular-nums">out {end}%</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex gap-1">
            <button aria-label="Nudge in point back" onClick={() => setStart((s) => clamp(Math.max(0, s - 5), end)[0])} className={ghostBtn}>-5</button>
            <button aria-label="Nudge in point forward" onClick={() => setStart((s) => clamp(s + 5, end)[0])} className={ghostBtn}>+5</button>
          </div>
          <div className="flex gap-1">
            <button aria-label="Nudge out point back" onClick={() => setEnd((e) => clamp(start, e - 5)[1])} className={ghostBtn}>-5</button>
            <button aria-label="Nudge out point forward" onClick={() => setEnd((e) => clamp(start, Math.min(100, e + 5))[1])} className={ghostBtn}>+5</button>
          </div>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          <button onClick={() => setOpen(false)} className={`${ghostBtn} flex-1 justify-center`}>Cancel</button>
          <button onClick={() => setOpen(false)} className={`${solidBtn} flex-1`}>Save trim</button>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 2. Signature pad: draw, clear, save. */
export function SignaturePadModal() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [strokes, setStrokes] = useState(0);
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const pos = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const down = (e: React.PointerEvent) => {
    drawing.current = true;
    const ctx = ref.current!.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.beginPath(); ctx.moveTo(x, y);
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return;
    const ctx = ref.current!.getContext("2d")!;
    ctx.strokeStyle = "#111"; ctx.lineWidth = 2; ctx.lineCap = "round";
    const [x, y] = pos(e);
    ctx.lineTo(x, y); ctx.stroke();
  };
  const up = () => { if (drawing.current) setStrokes((s) => s + 1); drawing.current = false; };
  const clear = () => { ref.current!.getContext("2d")!.clearRect(0, 0, 300, 120); setStrokes(0); };
  return (
    <Stage hint="Draw on the pad with the pointer; Clear wipes it, Save signs and confirms.">
      <button onClick={() => { setOpen(true); setSaved(false); }} className={ghostBtn}>
        <HugeiconsIcon icon={PenTool01Icon} size={13} className="text-muted-foreground" />
        {saved ? "Signed" : "Sign document"}
      </button>
      <Sheet open={open}>
        <p className="pb-2 text-[12px] font-semibold">Sign below {strokes > 0 && <span className="font-normal text-muted-foreground">({strokes} stroke{strokes === 1 ? "" : "s"})</span>}</p>
        <canvas
          ref={ref}
          width={300}
          height={120}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
          className="w-full touch-none rounded-lg border border-dashed border-border bg-background"
        />
        <div className="mt-2.5 flex gap-1.5">
          <button onClick={clear} className={ghostBtn}>Clear</button>
          <button onClick={() => setOpen(false)} className={ghostBtn}>Cancel</button>
          <button disabled={strokes === 0} onClick={() => { setSaved(true); setOpen(false); }} className={`${solidBtn} flex-1`}>Save signature</button>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 3. Password reset sheet with a live strength meter. */
export function PasswordResetSheet() {
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const score = (pw.length >= 8 ? 1 : 0) + (/[0-9]/.test(pw) ? 1 : 0) + (/[^a-zA-Z0-9]/.test(pw) ? 1 : 0);
  const labels = ["Too weak", "Getting there", "Good", "Strong"];
  const match = pw.length > 0 && pw === pw2;
  return (
    <Stage hint="The meter scores length, digits and symbols live; mismatch blocks the reset.">
      <button onClick={() => { setOpen(true); setDone(false); }} className={ghostBtn}>
        <HugeiconsIcon icon={LockPasswordIcon} size={13} className="text-muted-foreground" />
        {done ? "Password updated" : "Reset password"}
      </button>
      <Sheet open={open}>
        <p className="pb-2 text-[12px] font-semibold">Choose a new password</p>
        <div className="flex items-center gap-1 rounded-lg border border-border px-2 py-1.5">
          <input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password" className="w-full bg-transparent text-[12px] outline-none placeholder:text-muted-foreground" />
          <button aria-label="Toggle visibility" onClick={() => setShow(!show)} className="text-muted-foreground transition-colors hover:text-foreground">
            <HugeiconsIcon icon={show ? ViewOffIcon : ViewIcon} size={13} />
          </button>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          <div className="flex h-1 flex-1 gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`flex-1 rounded-full transition-colors ${score > i ? (score >= 3 ? "bg-green-500" : "bg-amber-500") : "bg-muted"}`} />
            ))}
          </div>
          <span className="text-[9.5px] text-muted-foreground">{labels[score]}</span>
        </div>
        <input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Repeat it" className="mt-1.5 w-full rounded-lg border border-border bg-transparent px-2 py-1.5 text-[12px] outline-none placeholder:text-muted-foreground" />
        {pw2.length > 0 && !match && <p className="pt-1 text-[10px] text-red-600">Passwords do not match</p>}
        <button disabled={score < 2 || !match} onClick={() => { setDone(true); setOpen(false); setPw(""); setPw2(""); }} className={`${solidBtn} mt-2.5 w-full`}>Update password</button>
      </Sheet>
    </Stage>
  );
}

/* 4. Success confetti burst overlay. */
export function ConfettiSuccessOverlay() {
  const [open, setOpen] = useState(false);
  const colors = ["#0d9488", "#d97706", "#2563eb", "#16a34a", "#dc2626", "#0891b2"];
  const pieces = Array.from({ length: 24 }, (_, i) => ({
    x: Math.random() * 220 - 110,
    y: -(40 + Math.random() * 120),
    r: Math.random() * 360,
    c: colors[i % colors.length],
    d: 0.9 + Math.random() * 0.6,
  }));
  return (
    <Stage hint="Fire the celebration: confetti bursts (no purple), then the card settles.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={PartyIcon} size={13} className="text-muted-foreground" /> Celebrate launch
      </button>
      <Sheet open={open}>
        <div className="relative flex flex-col items-center gap-1.5 py-2">
          {pieces.map((p, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              animate={{ opacity: 0, x: p.x, y: 140, rotate: p.r }}
              transition={{ duration: p.d, ease: "easeOut" }}
              className="absolute left-1/2 top-4 h-2 w-1.5 rounded-sm"
              style={{ background: p.c }}
            />
          ))}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} className="text-green-600" />
          </span>
          <p className="text-[13px] font-semibold">Version 2.0 is live</p>
          <p className="text-[10.5px] text-muted-foreground">Deployed just now to production</p>
          <button onClick={() => setOpen(false)} className={`${solidBtn} mt-1.5 px-4`}>Done</button>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 5. Network speed test with an animated gauge. */
export function NetworkSpeedOverlay() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [mbps, setMbps] = useState(0);
  const final = 86;
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setMbps((m) => {
        if (m >= final) { setRunning(false); window.clearInterval(t); return final; }
        return m + Math.ceil(Math.random() * 9);
      });
    }, 120);
    return () => window.clearInterval(t);
  }, [running]);
  return (
    <Stage hint="Run the test: the gauge climbs to a result and the verdict line follows.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Wifi01Icon} size={13} className="text-muted-foreground" /> Test speed
      </button>
      <Sheet open={open}>
        <div className="flex flex-col items-center gap-1.5 py-1">
          <div className="relative flex h-16 w-32 items-end justify-center overflow-hidden">
            <div className="absolute bottom-0 h-16 w-32 rounded-t-full border-8 border-muted" />
            <motion.div
              className="absolute bottom-0 h-16 w-32 rounded-t-full border-8 border-primary"
              style={{ clipPath: `inset(${100 - Math.min(100, (mbps / 100) * 100)}% 0 0 0)` }}
            />
          </div>
          <p className="text-[18px] font-bold tabular-nums">{mbps} <span className="text-[11px] font-medium text-muted-foreground">Mbps</span></p>
          <p className="text-[10.5px] text-muted-foreground">{!running && mbps >= final ? "Fast enough for 4K streaming" : running ? "Measuring download..." : "Ready"}</p>
          <div className="mt-1 flex gap-1.5">
            <button disabled={running} onClick={() => { setMbps(0); setRunning(true); }} className={solidBtn}>
              <HugeiconsIcon icon={DashboardSpeed01Icon} size={12} /> {mbps > 0 && !running ? "Retest" : "Start test"}
            </button>
            <button onClick={() => { setOpen(false); setRunning(false); setMbps(0); }} className={ghostBtn}>Close</button>
          </div>
        </div>
      </Sheet>
    </Stage>
  );
}

/* 6. Coupon redeem modal with a working discount. */
export function CouponRedeemModal() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const valid: Record<string, number> = { LAUNCH20: 20, FRIEND10: 10 };
  const apply = () => {
    const c = code.trim().toUpperCase();
    if (valid[c]) { setApplied(c); setErr(false); } else setErr(true);
  };
  const total = 148;
  const discount = applied ? Math.round((total * valid[applied]) / 100) : 0;
  return (
    <Stage hint="Try LAUNCH20: the order total recalculates; unknown codes get an inline error.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={Coupon01Icon} size={13} className="text-muted-foreground" />
        {applied ? `${applied} applied` : "Add coupon"}
      </button>
      <Sheet open={open}>
        <p className="pb-2 text-[12px] font-semibold">Coupon code</p>
        <div className="flex gap-1.5">
          <input value={code} onChange={(e) => { setCode(e.target.value); setErr(false); }} placeholder="LAUNCH20" className="w-full rounded-lg border border-border bg-transparent px-2 py-1.5 text-[12px] uppercase outline-none placeholder:normal-case placeholder:text-muted-foreground" />
          <button onClick={apply} disabled={!code.trim()} className={solidBtn}>Apply</button>
        </div>
        {err && <p className="pt-1 text-[10px] text-red-600">That code is not valid</p>}
        <div className="mt-2.5 space-y-1 border-t border-border pt-2 text-[11.5px]">
          <p className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="tabular-nums">${total}</span></p>
          {applied && <p className="flex justify-between font-medium text-green-600"><span>{applied} (-{valid[applied]}%)</span><span className="tabular-nums">-${discount}</span></p>}
          <p className="flex justify-between font-semibold"><span>Total</span><span className="tabular-nums">${total - discount}</span></p>
        </div>
        <button onClick={() => setOpen(false)} className={`${solidBtn} mt-2.5 w-full`}>Checkout</button>
      </Sheet>
    </Stage>
  );
}

/* 7. Two-factor setup with auto-advancing digit boxes. */
export function TwoFactorSetupSheet() {
  const [open, setOpen] = useState(false);
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [verified, setVerified] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    setDigits((ds) => ds.map((x, j) => (j === i ? d : x)));
    if (d && i < 5) refs.current[i + 1]?.focus();
  };
  const complete = digits.every((d) => d !== "");
  return (
    <Stage hint="Type six digits - focus hops forward; Verify unlocks only when complete.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={ShieldCheckIcon} size={13} className="text-muted-foreground" />
        {verified ? "2FA enabled" : "Set up 2FA"}
      </button>
      <Sheet open={open}>
        <p className="pb-2 text-[12px] font-semibold">Enter the 6-digit code</p>
        <div className="flex justify-center gap-1.5">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={d}
              inputMode="numeric"
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => setDigit(i, e.target.value)}
              className={`h-9 w-8 rounded-lg border text-center text-[14px] font-semibold outline-none transition-colors ${d ? "border-primary bg-primary/5" : "border-border"}`}
            />
          ))}
        </div>
        <button
          disabled={!complete}
          onClick={() => { setVerified(true); setOpen(false); setDigits(["", "", "", "", "", ""]); }}
          className={`${solidBtn} mt-3 w-full`}
        >
          {verified ? "Verified" : "Verify and enable"}
        </button>
      </Sheet>
    </Stage>
  );
}

/* 8. Chapter sheet that really seeks the player. */
export function VideoChaptersSheet() {
  const chapters = [["Intro", 0], ["Setup", 45], ["Deep dive", 130], ["Wrap up", 210]];
  const [open, setOpen] = useState(false);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const i = window.setInterval(() => setT((s) => s + 1), 500);
    return () => window.clearInterval(i);
  }, [playing]);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <Stage hint="Play advances the clock; picking a chapter seeks to it for real.">
      <div className="flex w-full max-w-[250px] flex-col gap-2">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2">
          <button aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} className="rounded-full bg-primary p-1.5 text-primary-foreground transition-transform hover:scale-105 active:scale-90">
            <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={12} />
          </button>
          <span className="text-[12px] font-semibold tabular-nums">{fmt(t)}</span>
          <button onClick={() => setOpen(true)} className={ghostBtn}>Chapters</button>
        </div>
      </div>
      <Sheet open={open}>
        <p className="pb-1.5 text-[12px] font-semibold">Chapters</p>
        {chapters.map(([c, s]) => (
          <button
            key={c as string}
            onClick={() => { setT(s as number); setOpen(false); }}
            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted ${t >= (s as number) && (chapters.find((x) => x[1] === (s as number)) ? t < ((chapters[chapters.findIndex((x) => x[1] === (s as number)) + 1]?.[1] as number) ?? 9999) : false) ? "bg-primary/10 font-semibold" : ""}`}
          >
            <span className="tabular-nums text-muted-foreground">{fmt(s as number)}</span>
            <span className="flex-1">{c}</span>
          </button>
        ))}
        <button onClick={() => setOpen(false)} className={`${ghostBtn} mt-2 w-full justify-center`}>Close</button>
      </Sheet>
    </Stage>
  );
}
