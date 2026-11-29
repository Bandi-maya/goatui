"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Cancel01Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Copy01Icon,
  Flag01Icon,
  FullScreenIcon,
  KeyboardIcon,
  Link01Icon,
  Mail01Icon,
  Notification01Icon,
  QrCodeIcon,
  Search01Icon,
  Share08Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

/* Batch 14 - Overlays. Kowalski: backdrop fade + panel rise (ease-out), */
/* origin-aware motion, press states. Modals enter bottom->top, exit     */
/* top->bottom. Panels capped at max-h-[330px] to fit the 380px stage.   */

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

const triggerBtn =
  "flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-[12px] font-medium text-foreground shadow-sm transition-all hover:bg-muted active:scale-95";

const panel =
  "absolute z-30 w-[320px] max-w-full max-h-[330px] overflow-y-auto rounded-xl border border-border bg-card shadow-2xl";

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
  align = "center",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  align?: "center" | "bottom";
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
            style={align === "bottom" ? { x: "-50%" } : undefined}
            className={`${panel} ${align === "bottom" ? "bottom-3 left-1/2" : ""}`}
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
    <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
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
/* ShareSheetOverlay: bottom sheet with copy-link + channel rows         */

const SHARE_ROWS = [
  { id: "Email", icon: Mail01Icon },
  { id: "Embed code", icon: QrCodeIcon },
  { id: "Copy as markdown", icon: Copy01Icon },
] as const;

export function ShareSheetOverlay({ defaultOpen = false }: { defaultOpen?: boolean } = {}) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  return (
    <Stage hint="Open the share sheet, copy the link, or pick a channel.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={Share08Icon} size={13} /> Share
      </button>
      <Overlay open={open} onClose={() => setOpen(false)} align="bottom">
        <PanelHead title="Share this page" onClose={() => setOpen(false)} />
        <div className="p-3.5">
          <div className="flex items-center gap-1.5 rounded-lg border border-input bg-background p-1 pl-2.5">
            <HugeiconsIcon icon={Link01Icon} size={12} className="shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground">goat-ui.dev/components</span>
            <button
              onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }}
              className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[10.5px] font-semibold text-primary-foreground transition-all active:scale-95"
            >
              <HugeiconsIcon icon={copied ? Tick01Icon : Copy01Icon} size={11} />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="mt-2 space-y-0.5">
            {SHARE_ROWS.map((r) => (
              <button
                key={r.id}
                onClick={() => setSent(r.id)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-[12px] text-foreground transition-colors hover:bg-muted"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <HugeiconsIcon icon={r.icon} size={13} />
                </span>
                <span className="flex-1">{r.id}</span>
                {sent === r.id && <HugeiconsIcon icon={Tick01Icon} size={13} className="text-emerald-500" />}
              </button>
            ))}
          </div>
          {sent && <p className="mt-1 text-center text-[10.5px] text-muted-foreground">Shared via {sent}.</p>}
        </div>
      </Overlay>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* ImageLightboxOverlay: thumbnails open a lightbox with prev/next       */

const SHOTS = [
  { id: 1, cls: "from-sky-500/40 to-emerald-500/30" },
  { id: 2, cls: "from-amber-500/40 to-rose-500/30" },
  { id: 3, cls: "from-blue-500/40 to-cyan-500/30" },
] as const;

export function ImageLightboxOverlay() {
  const [idx, setIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const go = (d: number) => setIdx((i) => i === null ? i : (i + d + SHOTS.length) % SHOTS.length);
  return (
    <Stage hint="Click a thumbnail, then arrow through or zoom the shot.">
      <div className="flex gap-2">
        {SHOTS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => { setIdx(i); setZoom(false); }}
            aria-label={`Open image ${s.id}`}
            className={`h-16 w-20 rounded-lg bg-gradient-to-br ${s.cls} transition-transform hover:scale-105 active:scale-95`}
          />
        ))}
      </div>
      <AnimatePresence>
        {idx !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIdx(null)}
              className="absolute inset-0 z-20 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="absolute z-30 flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-2">
                <button onClick={() => go(-1)} aria-label="Previous" className="rounded-full bg-background/90 p-1.5 text-foreground transition-all hover:bg-background active:scale-90">
                  <HugeiconsIcon icon={ChevronLeftIcon} size={14} />
                </button>
                <motion.button
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  onClick={() => setZoom(!zoom)}
                  aria-label="Toggle zoom"
                  className={`rounded-xl bg-gradient-to-br ${SHOTS[idx].cls} shadow-2xl transition-all duration-300 ${zoom ? "h-[200px] w-[280px]" : "h-[140px] w-[190px]"}`}
                />
                <button onClick={() => go(1)} aria-label="Next" className="rounded-full bg-background/90 p-1.5 text-foreground transition-all hover:bg-background active:scale-90">
                  <HugeiconsIcon icon={ChevronRightIcon} size={14} />
                </button>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-medium text-foreground">
                {idx + 1} / {SHOTS.length}
                <HugeiconsIcon icon={FullScreenIcon} size={10} className="text-muted-foreground" />
                <button onClick={() => setIdx(null)} aria-label="Close" className="rounded-full p-0.5 text-muted-foreground hover:text-foreground">
                  <HugeiconsIcon icon={Cancel01Icon} size={11} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* OnboardingSpotlight: step-through tour with a spotlight ring          */

const TOUR = [
  { id: "compose", label: "Compose", tip: "Start a new message here. Drafts save as you type." },
  { id: "inbox", label: "Inbox", tip: "Everything lands in the inbox until you triage it." },
  { id: "search", label: "Search", tip: "Search covers messages, files and people." },
] as const;

/* 4 ----------------------------------------------------------------- */
/* ConfirmLeaveDialog: discard-changes confirmation                      */

/* 5 ----------------------------------------------------------------- */
/* ReportIssueDialog: categorized report form with a thanks state        */

const REPORT_CATS = ["Bug", "Content", "Abuse", "Other"] as const;

/* 6 ----------------------------------------------------------------- */
/* KeyboardShortcutsOverlay: shortcut cheat sheet with kbd chips         */

const SHORTCUTS: [string, string[]][] = [
  ["New message", ["C"]],
  ["Search", ["/"]],
  ["Archive", ["E"]],
  ["Mark read", ["Shift", "I"]],
  ["Reply", ["R"]],
  ["Command bar", ["Cmd", "K"]],
  ["Undo", ["Cmd", "Z"]],
  ["Shortcuts", ["?"]],
];

/* 7 ----------------------------------------------------------------- */
/* FullscreenSearchOverlay: full-stage search with live filtered hits    */

const DOCS = [
  { t: "Getting started", k: "Guide" },
  { t: "Theming tokens", k: "Guide" },
  { t: "Navigation patterns", k: "Reference" },
  { t: "Overlay motion", k: "Reference" },
  { t: "Menu anatomy", k: "Reference" },
  { t: "Release notes 1.9", k: "Changelog" },
] as const;

/* 8 ----------------------------------------------------------------- */
/* NotificationPermissionDialog: permission ask with a live preview      */

