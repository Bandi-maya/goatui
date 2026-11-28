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

export function ShareSheetOverlay() {
  const [open, setOpen] = useState(false);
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

export function OnboardingSpotlight() {
  const [step, setStep] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  return (
    <Stage hint="Run the tour; Next walks the spotlight across the toolbar.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {TOUR.map((t, i) => (
            <span key={t.id} className="relative">
              <button
                onClick={() => setStep(i)}
                className="rounded-md border border-border px-2.5 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
              >
                {t.label}
              </button>
              {step === i && (
                <motion.span
                  layoutId="spotring"
                  className="pointer-events-none absolute -inset-1 z-30 rounded-lg ring-2 ring-primary ring-offset-2 ring-offset-card"
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                />
              )}
            </span>
          ))}
          <span className="sm:ml-auto">
            <button
              onClick={() => setStep(seen ? null : 0)}
              className="rounded-md bg-primary px-2.5 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95"
            >
              {seen ? "Replay tour" : "Take the tour"}
            </button>
          </span>
        </div>
        <AnimatePresence mode="wait">
          {step !== null && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="mt-3 rounded-lg border border-border bg-background p-3 shadow-lg"
            >
              <p className="text-[12px] font-semibold text-foreground">{TOUR[step].label}</p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{TOUR[step].tip}</p>
              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex gap-1">
                  {TOUR.map((_, i) => (
                    <span key={i} className={`h-1.5 rounded-full transition-all duration-200 ${i === step ? "w-4 bg-primary" : "w-1.5 bg-muted-foreground/30"}`} />
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground transition-all hover:bg-muted active:scale-95">
                      Back
                    </button>
                  )}
                  <button
                    onClick={() => { if (step < TOUR.length - 1) setStep(step + 1); else { setStep(null); setSeen(true); } }}
                    className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground transition-all active:scale-95"
                  >
                    {step < TOUR.length - 1 ? "Next" : "Done"}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {step === null && seen && (
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
            <HugeiconsIcon icon={Tick01Icon} size={12} /> Tour complete. Replay any time.
          </p>
        )}
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* ConfirmLeaveDialog: discard-changes confirmation                      */

export function ConfirmLeaveDialog() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("Untitled launch email");
  return (
    <Stage hint="Try to leave with unsaved edits; Discard really clears it.">
      <div className="w-full max-w-[340px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-foreground">
            {draft ?? "Untitled launch email"}
          </span>
          <button onClick={() => setOpen(true)} className={triggerBtn}>
            Close editor
          </button>
        </div>
        <p className="mt-2 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground">
          {draft ? "3 unsaved edits in this draft." : "Draft discarded. Nothing to recover."}
        </p>
      </div>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <div className="p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <HugeiconsIcon icon={Alert02Icon} size={16} />
          </span>
          <p className="mt-2.5 text-[13px] font-semibold text-foreground">Discard unsaved changes?</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
            The 3 edits you made to this draft will be lost. This cannot be undone.
          </p>
          <div className="mt-3.5 flex justify-end gap-1.5">
            <button
              onClick={() => setOpen(false)}
              className="rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              Keep editing
            </button>
            <button
              onClick={() => { setDraft(""); setOpen(false); }}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-[11.5px] font-semibold text-white transition-all hover:bg-rose-500 active:scale-95"
            >
              Discard
            </button>
          </div>
        </div>
      </Overlay>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* ReportIssueDialog: categorized report form with a thanks state        */

const REPORT_CATS = ["Bug", "Content", "Abuse", "Other"] as const;

export function ReportIssueDialog() {
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState<(typeof REPORT_CATS)[number]>("Bug");
  const [done, setDone] = useState(false);
  return (
    <Stage hint="File a report: pick a category, send it, see the receipt.">
      <button onClick={() => { setOpen(true); setDone(false); }} className={triggerBtn}>
        <HugeiconsIcon icon={Flag01Icon} size={13} /> Report issue
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="Report an issue" onClose={() => setOpen(false)} />
        {done ? (
          <div className="flex flex-col items-center p-6 text-center">
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              <HugeiconsIcon icon={Tick01Icon} size={18} />
            </motion.span>
            <p className="mt-2.5 text-[12.5px] font-semibold text-foreground">Report received</p>
            <p className="mt-1 text-[11.5px] text-muted-foreground">Ticket #4821, filed under {cat}. We reply within a day.</p>
            <button onClick={() => setOpen(false)} className="mt-3 rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95">
              Done
            </button>
          </div>
        ) : (
          <div className="p-3.5">
            <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {REPORT_CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-95 ${cat === c ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="mb-1.5 mt-3 text-[11px] font-medium text-muted-foreground">What happened?</p>
            <textarea
              rows={3}
              placeholder="Describe the issue"
              className="w-full resize-none rounded-lg border border-input bg-background p-2 text-[11.5px] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
            />
            <button
              onClick={() => setDone(true)}
              className="mt-2.5 w-full rounded-lg bg-primary px-3 py-2 text-[12px] font-semibold text-primary-foreground transition-all active:scale-[0.98]"
            >
              Submit report
            </button>
          </div>
        )}
      </Overlay>
    </Stage>
  );
}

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

export function KeyboardShortcutsOverlay() {
  const [open, setOpen] = useState(false);
  return (
    <Stage hint="Open the cheat sheet; every shortcut renders as key caps.">
      <button onClick={() => setOpen(true)} className={triggerBtn}>
        <HugeiconsIcon icon={KeyboardIcon} size={13} /> Shortcuts
      </button>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <PanelHead title="Keyboard shortcuts" onClose={() => setOpen(false)} />
        <ul className="grid grid-cols-2 gap-x-3 p-3.5">
          {SHORTCUTS.map(([label, keys]) => (
            <li key={label} className="flex items-center justify-between gap-2 py-1.5">
              <span className="truncate text-[11.5px] text-foreground">{label}</span>
              <span className="flex shrink-0 gap-0.5">
                {keys.map((k) => (
                  <kbd key={k} className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-foreground shadow-[0_1px_0_hsl(var(--border))]">
                    {k}
                  </kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </Overlay>
    </Stage>
  );
}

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

export function FullscreenSearchOverlay() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open]);
  const hits = DOCS.filter((d) => d.t.toLowerCase().includes(q.toLowerCase()));
  return (
    <Stage hint="Open search and type; results filter as you go.">
      <button onClick={() => { setOpen(true); setQ(""); }} className={triggerBtn}>
        <HugeiconsIcon icon={Search01Icon} size={13} /> Search docs
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={rootRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search docs"
            onKeyDown={(e) => trapTab(e.nativeEvent, rootRef.current)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 z-30 flex flex-col bg-background/95 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 18, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="mx-auto w-full max-w-[300px]"
            >
              <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 shadow-lg">
                <HugeiconsIcon icon={Search01Icon} size={14} className="shrink-0 text-muted-foreground" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search the docs"
                  className="min-w-0 flex-1 bg-transparent text-[12.5px] text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button onClick={() => setOpen(false)} aria-label="Close search" className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={12} />
                </button>
              </div>
              <ul className="mt-2 max-h-[220px] overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-lg">
                <AnimatePresence initial={false}>
                  {hits.map((h) => (
                    <motion.li
                      key={h.t}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <button onClick={() => setOpen(false)} className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-muted">
                        <span className="truncate text-[12px] text-foreground">{h.t}</span>
                        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">{h.k}</span>
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {hits.length === 0 && (
                  <li className="px-2.5 py-4 text-center text-[11.5px] text-muted-foreground">No results for "{q}".</li>
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* NotificationPermissionDialog: permission ask with a live preview      */

export function NotificationPermissionDialog() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  return (
    <Stage hint="Answer the permission prompt; the bell state follows.">
      <div className="flex flex-col items-center gap-2">
        <button onClick={() => setOpen(true)} className={triggerBtn}>
          <HugeiconsIcon icon={Notification01Icon} size={13} />
          {allowed === true ? "Notifications on" : allowed === false ? "Notifications off" : "Enable notifications"}
        </button>
        {allowed !== null && (
          <p className={`flex items-center gap-1 text-[10.5px] ${allowed ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`}>
            {allowed ? <><HugeiconsIcon icon={Tick01Icon} size={11} /> You will get mentions and replies.</> : "No alerts. Change this any time."}
          </p>
        )}
      </div>
      <Overlay open={open} onClose={() => setOpen(false)}>
        <div className="p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Notification01Icon} size={16} />
          </span>
          <p className="mt-2.5 text-[13px] font-semibold text-foreground">Allow notifications?</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted-foreground">
            Only mentions and direct replies. Never marketing.
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-muted/50 p-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">G</span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-foreground">Priya mentioned you</p>
              <p className="truncate text-[10.5px] text-muted-foreground">"can you review the new nav today?"</p>
            </div>
          </div>
          <div className="mt-3.5 flex justify-end gap-1.5">
            <button
              onClick={() => { setAllowed(false); setOpen(false); }}
              className="rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95"
            >
              Not now
            </button>
            <button
              onClick={() => { setAllowed(true); setOpen(false); }}
              className="rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95"
            >
              Allow
            </button>
          </div>
        </div>
      </Overlay>
    </Stage>
  );
}
