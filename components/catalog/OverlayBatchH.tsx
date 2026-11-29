"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  ChevronRightIcon,
  CloudUploadIcon,
  ComputerIcon,
  CookieIcon,
  File02Icon,
  Globe02Icon,
  Location01Icon,
  Mail01Icon,
  Megaphone01Icon,
  Moon02Icon,
  SparklesIcon,
  Sun03Icon,
  Tick01Icon,
  Upload04Icon,
  UserMultiple02Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 10 - Overlays. Kowalski: modals rise from the trigger with      */
/* ease-out + slight scale; backdrop fades; press states on buttons.     */
/* Panels use w-[NNNpx] max-w-full inside a flex wrapper for 360 cells.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

function Backdrop({ children, onClose, center = true }: { children: React.ReactNode; onClose: () => void; center?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => {
      const first = root.querySelector<HTMLElement>("input, textarea") ?? focusablesIn(root)[0];
      if (first) first.focus();
      else { root.tabIndex = -1; root.focus(); }
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); closeRef.current(); return; }
      trapTab(e, root);
    };
    document.addEventListener("keydown", onKey, true);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey, true); prev?.focus?.(); };
  }, []);
  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className={`absolute inset-0 z-20 flex bg-black/45 p-3 backdrop-blur-[2px] ${center ? "items-center justify-center" : "items-end justify-center"}`}
    >
      {children}
    </motion.div>
  );
}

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

const panelIn = {
  initial: { opacity: 0, y: 24, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -14, scale: 0.98 },
  transition: { duration: 0.22, ease: EASE_OUT },
};

const primaryBtn =
  "rounded-lg bg-primary px-3 py-1.5 text-[12px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95";
const ghostBtn =
  "rounded-lg border border-border px-3 py-1.5 text-[12px] font-medium text-foreground transition-all hover:bg-muted active:scale-95";

/* 1 ----------------------------------------------------------------- */
/* WhatsNewModal: release highlights modal                               */

const WHATS_NEW = [
  { icon: SparklesIcon, title: "Smart summaries", desc: "Long threads now collapse into a short digest." },
  { icon: UserMultiple02Icon, title: "Guest access", desc: "Invite clients to a single project, free." },
  { icon: Video01Icon, title: "Clip sharing", desc: "Record and attach 30-second screen clips." },
];

/* 2 ----------------------------------------------------------------- */
/* CookiePreferencesModal: granular consent toggles                      */

const COOKIE_GROUPS = [
  { id: "necessary", label: "Strictly necessary", desc: "Required for sign-in and security.", locked: true },
  { id: "analytics", label: "Analytics", desc: "Anonymous usage statistics.", locked: false },
  { id: "functional", label: "Functional", desc: "Remembers your preferences.", locked: false },
  { id: "marketing", label: "Marketing", desc: "Personalised ads and tracking.", locked: false },
];

/* 3 ----------------------------------------------------------------- */
/* InviteTeamModal: email chips + role select + send                     */

const ROLES = ["Member", "Admin", "Viewer"];

/* 4 ----------------------------------------------------------------- */
/* LanguageRegionModal: searchable language radio list                   */

const LANGS = [
  { id: "en", name: "English", native: "English" },
  { id: "hi", name: "Hindi", native: "हिन्दी" },
  { id: "te", name: "Telugu", native: "తెలుగు" },
  { id: "ta", name: "Tamil", native: "தமிழ்" },
  { id: "es", name: "Spanish", native: "Español" },
  { id: "fr", name: "French", native: "Français" },
  { id: "ja", name: "Japanese", native: "日本語" },
];

/* 5 ----------------------------------------------------------------- */
/* ThemeAppearanceModal: mode cards + accent dots applied to a preview   */

const ACCENTS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500"];

/* 6 ----------------------------------------------------------------- */
/* UploadDropzoneModal: staged file list with progress + retry           */

interface UploadFile { name: string; size: string; progress: number; failed?: boolean }

/* 7 ----------------------------------------------------------------- */
/* EventDetailPopover: calendar-style event popover anchored to trigger  */

export function EventDetailPopover({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [rsvp, setRsvp] = useState<string | null>(null);
  return (
    <Stage hint="Click the event chip; RSVP buttons update the popover live.">
      <span className="relative inline-block">
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left shadow-sm transition-all hover:bg-muted active:scale-95"
        >
          <span className="h-7 w-1 rounded-full bg-emerald-500" />
          <span>
            <span className="block text-[12px] font-semibold leading-4 text-foreground">Design sync</span>
            <span className="block text-[10.5px] text-muted-foreground">Today, 3:00 - 3:30 PM</span>
          </span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute bottom-full left-1/2 z-20 mb-2 w-[260px] max-w-[86vw] -translate-x-1/2 rounded-xl border border-border bg-popover p-3.5 shadow-2xl"
            >
              <div className="mb-2 flex items-start justify-between">
                <span>
                  <span className="block text-[13px] font-bold text-popover-foreground">Design sync</span>
                  <span className="block text-[11px] text-muted-foreground">Today, 3:00 - 3:30 PM IST</span>
                </span>
                <button aria-label="Close" onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                  <HugeiconsIcon icon={Cancel01Icon} size={12} />
                </button>
              </div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <HugeiconsIcon icon={Location01Icon} size={11} /> Studio room 2 + video call
              </p>
              <div className="mb-3 flex items-center gap-1.5">
                {["AR", "AM", "BS", "+4"].map((a, i) => (
                  <span key={a} className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-popover text-[9px] font-bold ${i === 3 ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"}`}>{a}</span>
                ))}
                <span className="ml-1 text-[10.5px] text-muted-foreground">7 attending</span>
              </div>
              <div className="flex gap-1.5">
                {["Going", "Maybe", "No"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRsvp(r)}
                    className={`flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-all active:scale-95 ${rsvp === r ? "bg-primary text-primary-foreground" : "border border-border text-popover-foreground hover:bg-muted"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              {rsvp && <p className="mt-2 text-center text-[10.5px] text-muted-foreground">RSVP saved: {rsvp}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* MobileFilterOverlay: full-sheet filter panel with live result count   */

const F_PRICES = ["Under $50", "$50-100", "$100+"] as const;
const F_CATS = ["Audio", "Wearables", "Home"] as const;
const F_SORTS = ["Popular", "Newest", "Price: low to high"] as const;

