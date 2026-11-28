"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  CropIcon,
  CrownIcon,
  FlipHorizontalIcon,
  PauseIcon,
  PlayIcon,
  RotateRight01Icon,
  ShoppingBag01Icon,
  StarIcon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 17 - Overlays. Kowalski: backdrop fade + panel rise, ease-out,  */
/* press states. Responsive-first: tight padding at 360, max-w-full.     */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-2.5 sm:p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-[12px] font-medium text-foreground shadow-sm transition-all hover:bg-muted active:scale-95";

const panel =
  "absolute z-30 w-[300px] max-w-full max-h-[330px] overflow-y-auto rounded-xl border border-border bg-card shadow-2xl";


/* A11y (tester findings C/D): focus moves into the panel on open, Tab  */
/* cycles inside it, Esc closes, focus returns to the trigger.          */
const FOCUSABLE = 'button, input, textarea, select, [href], [tabindex]:not([tabindex="-1"])';
function focusablesIn(root: HTMLElement | null) {
  return Array.from(root?.querySelectorAll<HTMLElement>(FOCUSABLE) || []).filter(
    (n) => !n.hasAttribute("disabled") && (n.offsetWidth > 0 || n.offsetHeight > 0)
  );
}
function trapTab(e: KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== "Tab") return;
  const f = focusablesIn(root);
  if (!f.length) { e.preventDefault(); return; }
  const i = f.indexOf(document.activeElement as HTMLElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  else if (i === -1) { e.preventDefault(); f[0].focus(); }
}

function Overlay({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => {
      const el = panelRef.current;
      const first = el?.querySelector<HTMLElement>("input, textarea") ?? focusablesIn(el)[0];
      if (first) first.focus();
      else if (el) { el.tabIndex = -1; el.focus(); }
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); closeRef.current(); return; }
      trapTab(e, panelRef.current);
    };
    document.addEventListener("keydown", onKey, true);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey, true); prev?.focus?.(); };
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 z-20 bg-black/50 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className={panel}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function PanelHead({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-3 py-2">
      <p className="text-[12.5px] font-semibold text-foreground">{title}</p>
      <button
        onClick={onClose}
        aria-label="Close"
        className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90"
      >
        <HugeiconsIcon icon={Cancel01Icon} size={13} />
      </button>
    </div>
  );
}

/* 1 ----------------------------------------------------------------- */
/* QuickViewModal: product quick view with size, qty, add-to-bag         */

const SIZES = ["S", "M", "L", "XL"] as const;

export function QuickViewModal() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <Stage hint="Open quick view; size and qty feed the bag line.">
      <button onClick={() => { setOpen(true); setAdded(false); setQty(1); }} className={triggerBtn}>
        <HugeiconsIcon icon={ShoppingBag01Icon} size={13} /> Quick view
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="Everyday tote" onClose={() => setOpen(false)} />
        <div className="p-3">
          <div className="flex gap-3">
            <div className="h-20 w-20 shrink-0 rounded-lg bg-gradient-to-br from-amber-500/40 to-rose-500/30" />
            <div className="min-w-0">
              <p className="text-[14px] font-bold text-foreground">$38</p>
              <p className="flex items-center gap-1 text-[10.5px] text-muted-foreground">
                <HugeiconsIcon icon={StarIcon} size={10} className="text-amber-500" /> 4.8, 212 reviews
              </p>
              <p className="mt-1 text-[10.5px] leading-4 text-muted-foreground">Waxed canvas, laptop sleeve, 3 colours.</p>
            </div>
          </div>
          <p className="mb-1 mt-3 text-[10.5px] font-medium text-muted-foreground">Size</p>
          <div className="flex gap-1.5">
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`flex-1 rounded-md border py-1 text-[11px] font-medium transition-all active:scale-95 ${size === s ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center rounded-lg border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less" className="px-2.5 py-1.5 text-[13px] text-muted-foreground transition-all hover:text-foreground active:scale-90">-</button>
              <span className="w-6 text-center text-[12px] font-semibold tabular-nums text-foreground">{qty}</span>
              <button onClick={() => setQty(Math.min(9, qty + 1))} aria-label="More" className="px-2.5 py-1.5 text-[13px] text-muted-foreground transition-all hover:text-foreground active:scale-90">+</button>
            </div>
            <button
              onClick={() => setAdded(true)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[11.5px] font-semibold transition-all active:scale-[0.98] ${added ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-primary text-primary-foreground"}`}
            >
              <HugeiconsIcon icon={added ? Tick01Icon : ShoppingBag01Icon} size={12} />
              {added ? "In the bag" : "Add to bag"}
            </button>
          </div>
          {added && (
            <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-center text-[10.5px] text-muted-foreground">
              {qty} x size {size}, ${38 * qty} total.
            </motion.p>
          )}
        </div>
      </Overlay>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* TypeConfirmDialog: type the word to unlock the danger action          */

export function TypeConfirmDialog() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [gone, setGone] = useState(false);
  const ok = typed.trim() === "DELETE";
  return (
    <Stage hint="The confirm button stays dead until you type DELETE.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground">
            {gone ? "legacy-archive (deleted)" : "legacy-archive"}
          </span>
          <button
            onClick={() => setOpen(true)}
            disabled={gone}
            className="rounded-lg border border-rose-500/40 px-2.5 py-1.5 text-[11px] font-medium text-rose-600 transition-all hover:bg-rose-500/10 active:scale-95 disabled:opacity-40 dark:text-rose-400"
          >
            Delete project
          </button>
        </div>
        <p className="mt-2 rounded-lg bg-muted/60 p-2 text-[11px] text-muted-foreground">
          {gone ? "Removed for everyone. This demo resets on reload." : "14 components, 3 collaborators."}
        </p>
      </div>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <div className="p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
            <HugeiconsIcon icon={Alert02Icon} size={16} />
          </span>
          <p className="mt-2.5 text-[13px] font-semibold text-foreground">Delete legacy-archive?</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
            This removes the project for all 3 collaborators. Type <b className="font-mono text-[11px] font-semibold text-foreground">DELETE</b> to confirm.
          </p>
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="DELETE"
            className="mt-3 h-8 w-full rounded-lg border border-input bg-background px-2.5 font-mono text-[11.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40"
          />
          <div className="mt-3 flex justify-end gap-1.5">
            <button onClick={() => { setOpen(false); setTyped(""); }} className="rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95">
              Cancel
            </button>
            <button
              onClick={() => { setGone(true); setOpen(false); setTyped(""); }}
              disabled={!ok}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11.5px] font-semibold text-white transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Delete forever
            </button>
          </div>
        </div>
      </Overlay>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* VideoPlayerModal: modal player with working play/pause + progress     */

export function VideoPlayerModal() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const total = 42;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x + 1 > total ? 0 : x + 1)), 500);
    return () => clearInterval(id);
  }, [playing]);
  const mm = Math.floor(t / 60);
  const ss = String(t % 60).padStart(2, "0");
  return (
    <Stage hint="Open the player; play advances the timeline for real.">
      <button onClick={() => { setOpen(true); setT(0); setPlaying(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={PlayIcon} size={13} /> Watch teaser
      </button>
      <Overlay open={open} onClose={() => { setOpen(false); setPlaying(false); }}>
        <PanelHead title="Launch teaser" onClose={() => { setOpen(false); setPlaying(false); }} />
        <div className="p-3">
          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-sky-600/50 to-indigo-600/40">
            {playing && (
              <motion.span
                animate={{ opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-white/10"
              />
            )}
            <button
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause" : "Play"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-background/85 text-foreground shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={17} />
            </button>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-[10px] tabular-nums text-muted-foreground">{mm}:{ss}</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-1 rounded-full bg-primary transition-all duration-500" style={{ width: `${(t / total) * 100}%` }} />
            </div>
            <span className="text-[10px] tabular-nums text-muted-foreground">0:{total}</span>
          </div>
          <p className="mt-2 text-center text-[10.5px] text-muted-foreground">
            {playing ? "Playing the teaser loop." : t > 0 ? "Paused. Tap play to resume." : "Tap play to start."}
          </p>
        </div>
      </Overlay>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* PaywallModal: upgrade gate with tier pick and feature list            */

const TIERS = [
  { id: "Pro", price: "$8/mo", feats: ["Unlimited projects", "Custom themes"] },
  { id: "Team", price: "$20/mo", feats: ["Everything in Pro", "5 seats", "Shared library"] },
] as const;

export function PaywallModal() {
  const [open, setOpen] = useState(false);
  const [tier, setTier] = useState<(typeof TIERS)[number]["id"]>("Pro");
  const [done, setDone] = useState(false);
  return (
    <Stage hint="Hit the locked feature, pick a tier, unlock it.">
      <button onClick={() => { setOpen(true); setDone(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={CrownIcon} size={13} /> Try custom domains
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="Custom domains are Pro" onClose={() => setOpen(false)} />
        {done ? (
          <div className="flex flex-col items-center p-6 text-center">
            <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <HugeiconsIcon icon={Tick01Icon} size={18} />
            </motion.span>
            <p className="mt-2.5 text-[12.5px] font-semibold text-foreground">Welcome to {tier}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Custom domains unlocked. Trial runs 14 days.</p>
            <button onClick={() => setOpen(false)} className="mt-3 rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95">
              Start building
            </button>
          </div>
        ) : (
          <div className="p-3">
            <div className="space-y-1.5">
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id)}
                  aria-pressed={tier === t.id}
                  className={`w-full rounded-lg border p-2.5 text-left transition-all active:scale-[0.99] ${tier === t.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted/60"}`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-foreground">{t.id}</span>
                    <span className="text-[12px] font-bold text-primary">{t.price}</span>
                  </span>
                  <span className="mt-1 block space-y-0.5">
                    {t.feats.map((f) => (
                      <span key={f} className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground">
                        <HugeiconsIcon icon={Tick01Icon} size={10} className="text-emerald-500" /> {f}
                      </span>
                    ))}
                  </span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setDone(true)}
              className="mt-2.5 w-full rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition-all active:scale-[0.98]"
            >
              Start 14-day trial, {tier}
            </button>
            <p className="mt-1.5 text-center text-[9.5px] text-muted-foreground">No card needed for the trial.</p>
          </div>
        )}
      </Overlay>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* OnboardingChecklistPopover: setup checklist with a progress ring      */

const CHECKS = ["Name your workspace", "Invite a teammate", "Create a project", "Ship the first build"] as const;

export function OnboardingChecklistPopover() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<number[]>([0]);
  const pct = done.length / CHECKS.length;
  const R = 9;
  const C = 2 * Math.PI * R;
  return (
    <Stage hint="Tick the setup items; the ring fills as you finish.">
      <span className="relative">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={triggerBtn}>
          <svg width="20" height="20" viewBox="0 0 20 20" className="-rotate-90">
            <circle cx="10" cy="10" r={R} fill="none" strokeWidth="2.5" className="stroke-muted" />
            <motion.circle
              cx="10" cy="10" r={R} fill="none" strokeWidth="2.5" strokeLinecap="round"
              className="stroke-primary"
              animate={{ strokeDasharray: C, strokeDashoffset: C * (1 - pct) }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            />
          </svg>
          Setup, {done.length}/{CHECKS.length}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -3 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 0%", x: "-50%" }}
              className="absolute left-1/2 top-full z-30 mt-1 w-56 max-w-[calc(100vw-2rem)] rounded-lg border border-border bg-popover p-1 shadow-xl"
            >
              {CHECKS.map((c, i) => {
                const isDone = done.includes(i);
                return (
                  <button
                    key={c}
                    onClick={() => setDone(isDone ? done.filter((x) => x !== i) : [...done, i])}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-muted"
                  >
                    <HugeiconsIcon
                      icon={isDone ? CheckmarkCircle02Icon : Tick01Icon}
                      size={14}
                      className={isDone ? "text-emerald-500" : "text-muted-foreground/30"}
                    />
                    <span className={`flex-1 text-[11.5px] ${isDone ? "text-muted-foreground line-through" : "text-popover-foreground"}`}>{c}</span>
                  </button>
                );
              })}
              <span className="block border-t border-border px-2 py-1.5 text-[10px] text-muted-foreground">
                {pct === 1 ? "All done. The workspace is live." : `${CHECKS.length - done.length} left to finish setup.`}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* ImageCropModal: aspect/rotate/flip controls reshape the crop box      */

const ASPECTS = [
  { id: "1:1", w: 120, h: 120 },
  { id: "4:3", w: 150, h: 112 },
  { id: "16:9", w: 170, h: 96 },
] as const;

export function ImageCropModal() {
  const [open, setOpen] = useState(false);
  const [aspect, setAspect] = useState<(typeof ASPECTS)[number]["id"]>("1:1");
  const [rot, setRot] = useState(0);
  const [flip, setFlip] = useState(false);
  const a = ASPECTS.find((x) => x.id === aspect)!;
  const [saved, setSaved] = useState(false);
  return (
    <Stage hint="Crop controls really reshape, rotate and flip the image.">
      <button onClick={() => { setOpen(true); setSaved(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={CropIcon} size={13} /> Edit photo
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="Crop photo" onClose={() => setOpen(false)} />
        <div className="p-3">
          <div className="flex h-[130px] items-center justify-center rounded-lg bg-muted/50">
            <motion.div
              animate={{ width: a.w, height: a.h, rotate: rot, scaleX: flip ? -1 : 1 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="rounded-md border-2 border-dashed border-primary/70 bg-gradient-to-br from-emerald-500/40 to-sky-500/30"
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-1.5">
            <div className="flex gap-1">
              {ASPECTS.map((x) => (
                <button
                  key={x.id}
                  onClick={() => setAspect(x.id)}
                  aria-pressed={aspect === x.id}
                  className={`rounded-md border px-2 py-1 text-[10.5px] font-medium transition-all active:scale-95 ${aspect === x.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}
                >
                  {x.id}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <button onClick={() => setRot((rot + 90) % 360)} aria-label="Rotate" className="rounded-md border border-border p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
                <HugeiconsIcon icon={RotateRight01Icon} size={12} />
              </button>
              <button onClick={() => setFlip(!flip)} aria-label="Flip" aria-pressed={flip} className={`rounded-md border p-1.5 transition-all active:scale-90 ${flip ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                <HugeiconsIcon icon={FlipHorizontalIcon} size={12} />
              </button>
            </div>
          </div>
          <button
            onClick={() => { setSaved(true); setTimeout(() => setOpen(false), 700); }}
            className={`mt-2.5 w-full rounded-lg py-2 text-[12px] font-semibold transition-all active:scale-[0.98] ${saved ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-primary text-primary-foreground"}`}
          >
            {saved ? "Saved" : `Save ${aspect} crop${rot ? `, ${rot} deg` : ""}${flip ? ", flipped" : ""}`}
          </button>
        </div>
      </Overlay>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* NpsSurveyModal: 0-10 score, follow-up text, thanks state              */

export function NpsSurveyModal() {
  const [open, setOpen] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  return (
    <Stage hint="Score 0-10, send it, get the thanks state.">
      <button onClick={() => { setOpen(true); setScore(null); setSent(false); }} className={triggerBtn}>
        Rate this product
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="One quick question" onClose={() => setOpen(false)} />
        {sent ? (
          <div className="flex flex-col items-center p-6 text-center">
            <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25, ease: EASE_OUT }} className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <HugeiconsIcon icon={Tick01Icon} size={18} />
            </motion.span>
            <p className="mt-2.5 text-[12.5px] font-semibold text-foreground">Thanks for the {score}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {score !== null && score >= 9 ? "A promoter. Glad it clicks for you." : score !== null && score >= 7 ? "Noted. We will earn that 10." : "Heard. Your notes go straight to the team."}
            </p>
            <button onClick={() => setOpen(false)} className="mt-3 rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95">
              Close
            </button>
          </div>
        ) : (
          <div className="p-3.5">
            <p className="text-[12px] font-medium text-foreground">How likely are you to recommend us?</p>
            <div className="mt-2.5 grid grid-cols-11 gap-0.5">
              {Array.from({ length: 11 }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setScore(i)}
                  aria-pressed={score === i}
                  className={`rounded-md py-1.5 text-[10.5px] font-semibold tabular-nums transition-all active:scale-90 ${score === i ? "bg-primary text-primary-foreground" : i >= 9 ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400" : i >= 7 ? "bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-400" : "bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-400"}`}
                >
                  {i}
                </button>
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
              <span>Not likely</span>
              <span>Very likely</span>
            </div>
            <textarea
              rows={2}
              placeholder="Why that score? (optional)"
              className="mt-2.5 w-full resize-none rounded-lg border border-input bg-background p-2 text-[11.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            <button
              onClick={() => setSent(true)}
              disabled={score === null}
              className="mt-2.5 w-full rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition-all active:scale-[0.98] disabled:opacity-40"
            >
              Send feedback
            </button>
          </div>
        )}
      </Overlay>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* TrialExpiredModal: expired trial wall with plan choices               */

export function TrialExpiredModal() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <Stage hint="The trial wall blocks until you pick a plan or compare.">
      <button onClick={() => { setOpen(true); setPicked(null); }} className={triggerBtn}>
        <HugeiconsIcon icon={Alert02Icon} size={13} /> Open locked project
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <div className="p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <HugeiconsIcon icon={CrownIcon} size={16} />
          </span>
          <p className="mt-2.5 text-[13px] font-semibold text-foreground">Your trial ended 2 days ago</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
            legacy-archive is read-only until you pick a plan. Nothing is deleted for 30 days.
          </p>
          <div className="mt-3 space-y-1.5">
            {[
              { id: "Pro", line: "$8/mo, solo work" },
              { id: "Team", line: "$20/mo, up to 5 seats" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPicked(p.id)}
                aria-pressed={picked === p.id}
                className={`flex w-full items-center justify-between rounded-lg border p-2.5 text-left transition-all active:scale-[0.99] ${picked === p.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted/60"}`}
              >
                <span>
                  <span className="block text-[12px] font-semibold text-foreground">{p.id}</span>
                  <span className="block text-[10.5px] text-muted-foreground">{p.line}</span>
                </span>
                {picked === p.id && <HugeiconsIcon icon={Tick01Icon} size={13} className="text-primary" />}
              </button>
            ))}
          </div>
          <button
            disabled={!picked}
            onClick={() => setOpen(false)}
            className="mt-2.5 w-full rounded-lg bg-primary py-2 text-[12px] font-semibold text-primary-foreground transition-all active:scale-[0.98] disabled:opacity-40"
          >
            {picked ? `Continue with ${picked}` : "Pick a plan to continue"}
          </button>
          <button onClick={() => setOpen(false)} className="mt-1.5 w-full rounded-lg py-1.5 text-[11px] font-medium text-muted-foreground transition-all hover:bg-muted active:scale-95">
            Compare plans first
          </button>
        </div>
      </Overlay>
    </Stage>
  );
}
