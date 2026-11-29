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

/* 2 ----------------------------------------------------------------- */
/* TypeConfirmDialog: type the word to unlock the danger action          */

export function TypeConfirmDialog({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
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

/* 4 ----------------------------------------------------------------- */
/* PaywallModal: upgrade gate with tier pick and feature list            */

const TIERS = [
  { id: "Pro", price: "$8/mo", feats: ["Unlimited projects", "Custom themes"] },
  { id: "Team", price: "$20/mo", feats: ["Everything in Pro", "5 seats", "Shared library"] },
] as const;

/* 5 ----------------------------------------------------------------- */
/* OnboardingChecklistPopover: setup checklist with a progress ring      */

const CHECKS = ["Name your workspace", "Invite a teammate", "Create a project", "Ship the first build"] as const;

export function OnboardingChecklistPopover({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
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

/* 7 ----------------------------------------------------------------- */
/* NpsSurveyModal: 0-10 score, follow-up text, thanks state              */

/* 8 ----------------------------------------------------------------- */
/* TrialExpiredModal: expired trial wall with plan choices               */

