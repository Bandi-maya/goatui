"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  BellIcon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Comment01Icon,
  Delete02Icon,
  Image01Icon,
  LockIcon,
  SentIcon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";

/* Bandi modal rule: open bottom -> top, close top -> bottom, one       */
/* continuous motion. Kowalski: strong ease-out, Esc + backdrop close.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function useEscape(active: boolean, onEsc: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onEsc(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [active, onEsc]);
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

const primaryBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.97]";
const ghostBtn =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-[13px] font-medium text-foreground transition-all hover:bg-muted active:scale-[0.97]";

function Backdrop({ onClick, children, align = "center" }: { onClick: () => void; children: React.ReactNode; align?: "center" | "bottom" | "right" }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => {
      const first = root.querySelector<HTMLElement>("input, textarea") ?? focusablesIn(root)[0];
      if (first) first.focus();
      else { root.tabIndex = -1; root.focus(); }
    }, 60);
    const onKey = (e: KeyboardEvent) => trapTab(e, root);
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
      onClick={onClick}
      className="absolute inset-0 z-20 bg-black/50 p-3"
    >
      <div onClick={(e) => e.stopPropagation()} className={`flex h-full w-full ${align === "right" ? "items-center justify-end" : align === "bottom" ? "items-end justify-center" : "items-center justify-center"}`}>{children}</div>
    </motion.div>
  );
}

function Stage({ children, hint }: { children: React.ReactNode; hint: string }) {
  return (
    <div className="flex h-[360px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

/* 1 ----------------------------------------------------------------- */
/* DrawerFormSheet: right slide-over with a working form                */

export function DrawerFormSheet() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  useEscape(open, () => setOpen(false));
  const valid = name.trim().length > 1 && /.+@.+\..+/.test(email);
  return (
    <Stage hint="Slide-over form; Save validates and confirms inline.">
      <button onClick={() => setOpen(true)} className={primaryBtn}>New member</button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)} align="right">
            <motion.div
              initial={{ x: 320, opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 320, opacity: 0.6 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="h-[300px] w-[280px] max-w-full rounded-l-xl border border-border bg-popover p-4 text-popover-foreground shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Invite member</p>
                <button aria-label="Close" onClick={() => setOpen(false)} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={2} />
                </button>
              </div>
              {saved ? (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="flex h-[210px] flex-col items-center justify-center gap-2 text-center">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={30} className="text-primary" />
                  <p className="text-sm font-semibold">Invite sent</p>
                  <p className="text-xs text-muted-foreground">{name} - {email}</p>
                  <button onClick={() => { setSaved(false); setName(""); setEmail(""); }} className={ghostBtn}>Add another</button>
                </motion.div>
              ) : (
                <div className="mt-4 space-y-3">
                  <div>
                    <label className="text-[11px] font-medium text-muted-foreground">Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-2.5 text-[13px] outline-none focus:ring-2 focus:ring-ring/40" />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-muted-foreground">Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ada@example.com" className="mt-1 h-9 w-full rounded-lg border border-input bg-background px-2.5 text-[13px] outline-none focus:ring-2 focus:ring-ring/40" />
                  </div>
                  <button disabled={!valid} onClick={() => setSaved(true)} className={`${primaryBtn} w-full disabled:opacity-40`}>
                    Send invite
                  </button>
                </div>
              )}
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* StackedConfirmModal: a modal that stacks a second confirm            */

export function StackedConfirmModal() {
  const [level, setLevel] = useState(0);
  useEscape(level > 0, () => setLevel(0));
  return (
    <Stage hint="Publish asks twice; the second modal stacks on the first.">
      <button onClick={() => setLevel(1)} className={primaryBtn}>Publish site</button>
      <AnimatePresence>
        {level >= 1 && (
          <Backdrop onClick={() => setLevel(0)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className={`w-[280px] max-w-full rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-2xl transition-transform ${level === 2 ? "-rotate-1 scale-95" : ""}`}
            >
              <p className="text-sm font-semibold">Publish changes?</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">14 components changed since the last deploy.</p>
              <div className="mt-3 flex justify-end gap-1.5">
                <button onClick={() => setLevel(0)} className={ghostBtn}>Cancel</button>
                <button onClick={() => setLevel(2)} className={primaryBtn}>Continue</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {level === 2 && (
          <Backdrop onClick={() => setLevel(0)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-[280px] max-w-full rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-2xl"
            >
              <p className="text-sm font-semibold">Really publish to production?</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Everyone will see it immediately.</p>
              <div className="mt-3 flex justify-end gap-1.5">
                <button onClick={() => setLevel(1)} className={ghostBtn}>Back</button>
                <button onClick={() => setLevel(3)} className={primaryBtn}>Publish now</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {level === 3 && (
          <Backdrop onClick={() => setLevel(0)}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.2, ease: EASE_OUT }} className="flex w-[240px] flex-col items-center gap-2 rounded-xl border border-border bg-popover p-5 text-center text-popover-foreground shadow-2xl">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={28} className="text-primary" />
              <p className="text-sm font-semibold">Published</p>
              <button onClick={() => setLevel(0)} className={ghostBtn}>Done</button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* ImageZoomModal: thumbnail zooms into a full view                     */

export function ImageZoomModal() {
  const [open, setOpen] = useState(false);
  useEscape(open, () => setOpen(false));
  return (
    <Stage hint="Shared-element zoom from thumbnail to full view.">
      <motion.button layoutId="zoom-img" onClick={() => setOpen(true)} transition={{ duration: 0.25, ease: EASE_OUT }} className="flex h-28 w-44 items-center justify-center rounded-xl border border-border bg-card shadow-sm transition-transform active:scale-[0.98]">
        <span className="flex flex-col items-center gap-1 text-muted-foreground">
          <HugeiconsIcon icon={Image01Icon} size={22} strokeWidth={1.5} />
          <span className="text-[11px]">cover-photo.png</span>
        </span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)}>
            <motion.div layoutId="zoom-img" transition={{ duration: 0.25, ease: EASE_OUT }} className="flex h-[240px] w-[300px] max-w-full items-center justify-center rounded-xl border border-border bg-card shadow-2xl">
              <span className="flex flex-col items-center gap-1.5 text-muted-foreground">
                <HugeiconsIcon icon={Image01Icon} size={44} strokeWidth={1.2} />
                <span className="text-xs">cover-photo.png - 2400 x 1600</span>
                <span className="text-[10px]">Click outside or Esc to close</span>
              </span>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* DockedChatPanel: bottom-right support chat that opens and sends      */

export function DockedChatPanel() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [open]);
  const [draft, setDraft] = useState("");
  const [msgs, setMsgs] = useState<string[]>(["Hi! How can we help?"]);
  useEscape(open, () => setOpen(false));
  const send = () => {
    if (!draft.trim()) return;
    setMsgs((m) => [...m, draft.trim()]);
    setDraft("");
  };
  return (
    <Stage hint="Docked chat; messages append live.">
      <div className="absolute inset-x-3 bottom-3 flex flex-col items-end gap-2">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              style={{ transformOrigin: "100% 100%" }}
              className="flex h-[240px] w-[260px] max-w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
            >
              <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"><HugeiconsIcon icon={Comment01Icon} size={13} /></span>
                <p className="flex-1 text-[12.5px] font-semibold">Support</p>
                <button aria-label="Close chat" onClick={() => setOpen(false)} className="rounded p-0.5 text-muted-foreground transition-all hover:bg-muted active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2} />
                </button>
              </div>
              <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
                {msgs.map((m, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className={`max-w-[85%] rounded-xl px-2.5 py-1.5 text-[12px] ${i % 2 ? "ml-auto bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
                  >
                    {m}
                  </motion.p>
                ))}
              </div>
              <div className="flex items-center gap-1.5 border-t border-border p-2">
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type a message..."
                  className="h-8 min-w-0 flex-1 rounded-lg border border-input bg-background px-2.5 text-[12px] outline-none focus:ring-2 focus:ring-ring/40"
                />
                <button aria-label="Send" onClick={send} disabled={!draft.trim()} className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:opacity-90 active:scale-90 disabled:opacity-40">
                  <HugeiconsIcon icon={SentIcon} size={14} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button aria-label="Open chat" onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:opacity-90 active:scale-95">
          <HugeiconsIcon icon={open ? Cancel01Icon : Comment01Icon} size={18} strokeWidth={1.8} />
        </button>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* PermissionPromptModal: browser-style permission ask                  */

export function PermissionPromptModal() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("");
  useEscape(open, () => setOpen(false));
  return (
    <Stage hint="Allow and Not now both record a choice.">
      <button onClick={() => setOpen(true)} className={ghostBtn}>
        <HugeiconsIcon icon={BellIcon} size={15} strokeWidth={1.8} /> Enable notifications
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-[280px] max-w-full rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-2xl"
            >
              <div className="flex items-start gap-2.5">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                  <HugeiconsIcon icon={BellIcon} size={17} strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-sm font-semibold">Allow notifications?</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">GOAT UI will tell you when new components ship. Never more than once a week.</p>
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-1.5">
                <button onClick={() => { setChoice("Not now"); setOpen(false); }} className={ghostBtn}>Not now</button>
                <button onClick={() => { setChoice("Allowed"); setOpen(false); }} className={primaryBtn}>Allow</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
      {choice && (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-3 text-xs font-medium text-foreground">
          Choice: {choice}
        </motion.p>
      )}
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* SessionTimeoutModal: live countdown with Extend                      */

export function SessionTimeoutModal() {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(30);
  const [msg, setMsg] = useState("");
  useEscape(open, () => setOpen(false));
  useEffect(() => {
    if (!open) return;
    setLeft(30);
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [open]);
  useEffect(() => {
    if (open && left === 0) { setOpen(false); setMsg("Session expired."); }
  }, [left, open]);
  return (
    <Stage hint="The countdown is real; Extend resets it to 30s.">
      <button onClick={() => { setMsg(""); setOpen(true); }} className={ghostBtn}>
        <HugeiconsIcon icon={Timer01Icon} size={15} strokeWidth={1.8} /> Simulate timeout
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-[280px] max-w-full rounded-xl border border-border bg-popover p-4 text-center text-popover-foreground shadow-2xl"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <HugeiconsIcon icon={LockIcon} size={20} strokeWidth={1.8} />
              </span>
              <p className="mt-2 text-sm font-semibold">Session expiring</p>
              <p className="mt-1 text-xs text-muted-foreground">
                You will be signed out in <b className={`font-bold ${left <= 10 ? "text-destructive" : "text-foreground"}`}>{left}s</b>.
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                <motion.div animate={{ width: `${(left / 30) * 100}%` }} transition={{ duration: 0.5, ease: "linear" }} className={`h-full rounded-full ${left <= 10 ? "bg-destructive" : "bg-primary"}`} />
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-1.5">
                <button onClick={() => { setOpen(false); setMsg("Signed out."); }} className={ghostBtn}>Sign out</button>
                <button onClick={() => setLeft(30)} className={primaryBtn}>Extend</button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
      {msg && <p className="absolute bottom-3 text-xs font-medium text-foreground">{msg}</p>}
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* TypeToConfirmModal: delete gate that needs the exact word            */

export function TypeToConfirmModal() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  useEscape(open, () => setOpen(false));
  const match = typed.trim().toUpperCase() === "DELETE";
  return (
    <Stage hint="The button unlocks only when you type DELETE.">
      <button
        disabled={done}
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-destructive px-3.5 text-[13px] font-semibold text-destructive-foreground transition-all hover:opacity-90 active:scale-[0.97] disabled:opacity-40"
      >
        <HugeiconsIcon icon={Delete02Icon} size={15} strokeWidth={1.8} /> Delete workspace
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)}>
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-[300px] max-w-full rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-2xl"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 text-destructive"><HugeiconsIcon icon={Alert02Icon} size={17} strokeWidth={1.8} /></span>
                <div>
                  <p className="text-sm font-semibold">Delete "goat-ui"?</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">All 720 components go with it. Type <b className="font-bold text-foreground">DELETE</b> to confirm.</p>
                </div>
              </div>
              <input
                autoFocus
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="DELETE"
                className="mt-3 h-9 w-full rounded-lg border border-input bg-background px-2.5 text-[13px] font-medium tracking-wide outline-none focus:ring-2 focus:ring-destructive/40"
              />
              <div className="mt-3 grid grid-cols-2 gap-1.5">
                <button onClick={() => { setOpen(false); setTyped(""); }} className={ghostBtn}>Keep it</button>
                <button
                  disabled={!match}
                  onClick={() => { setDone(true); setOpen(false); setTyped(""); }}
                  className="inline-flex h-9 items-center justify-center rounded-lg bg-destructive px-3.5 text-[13px] font-semibold text-destructive-foreground transition-all hover:opacity-90 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Delete forever
                </button>
              </div>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
      {done && (
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-3 text-xs font-medium text-foreground">
          Workspace deleted. <button className="text-primary underline" onClick={() => setDone(false)}>Undo</button>
        </motion.p>
      )}
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* MediaPickerSheet: bottom sheet grid with multi-select                */

const MEDIA = ["Cover", "Avatar", "Banner", "Icon", "Logo", "Poster", "Thumb", "Intro"];

export function MediaPickerSheet() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  useEscape(open, () => setOpen(false));
  const flip = (m: string) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  return (
    <Stage hint="Bottom sheet; tap tiles to multi-select, Insert confirms.">
      <button onClick={() => setOpen(true)} className={primaryBtn}>
        <HugeiconsIcon icon={Image01Icon} size={15} strokeWidth={1.8} /> Add media
      </button>
      <AnimatePresence>
        {open && (
          <Backdrop onClick={() => setOpen(false)} align="bottom">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="absolute inset-x-2 bottom-0 mx-auto max-w-[320px] rounded-t-2xl border border-b-0 border-border bg-popover p-3.5 text-popover-foreground shadow-2xl"
            >
              <span className="mx-auto mb-2.5 block h-1 w-9 rounded-full bg-muted" />
              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-sm font-semibold">Choose media</p>
                <span className="text-[11px] text-muted-foreground">{picked.length} selected</span>
              </div>
              <div className="grid max-h-[180px] grid-cols-4 gap-1.5 overflow-y-auto">
                {MEDIA.map((m) => {
                  const on = picked.includes(m);
                  return (
                    <button
                      key={m}
                      onClick={() => flip(m)}
                      className={`relative flex h-16 flex-col items-center justify-center gap-1 rounded-lg border transition-all active:scale-95 ${on ? "border-primary bg-primary/10" : "border-border bg-muted/50 hover:bg-muted"}`}
                    >
                      <HugeiconsIcon icon={Image01Icon} size={18} className={on ? "text-primary" : "text-muted-foreground"} />
                      <span className="text-[10px] font-medium">{m}</span>
                      {on && (
                        <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.15, ease: EASE_OUT }} className="absolute right-1 top-1 text-primary">
                          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} />
                        </motion.span>
                      )}
                    </button>
                  );
                })}
              </div>
              <button disabled={picked.length === 0} onClick={() => setOpen(false)} className={`${primaryBtn} mt-3 w-full disabled:opacity-40`}>
                Insert {picked.length > 0 ? picked.length : ""} {picked.length === 1 ? "item" : "items"}
              </button>
            </motion.div>
          </Backdrop>
        )}
      </AnimatePresence>
    </Stage>
  );
}
