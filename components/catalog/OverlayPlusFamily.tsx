"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowUpRight01Icon,
  BellIcon,
  Bookmark01Icon,
  CheckmarkCircle02Icon,
  Comment01Icon,
  Copy01Icon,
  Delete02Icon,
  Edit02Icon,
  FavouriteIcon,
  Link01Icon,
  Link02Icon,
  Mail01Icon,
  MapsIcon,
  NewTwitterIcon,
  SentIcon,
  Share08Icon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Shared ------------------------------------------------------------ */
/* Kowalski rules: enter with a strong ease-out, scale 0.96 + fade     */
/* (nothing appears from nothing), origin at the trigger, buttons get  */
/* a :active press state, tooltips wait ~250ms before showing.         */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function useEscape(active: boolean, onEsc: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onEsc();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [active, onEsc]);
}

function useClickOutside(active: boolean, ref: React.RefObject<HTMLElement | null>, out: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) out();
    };
    document.addEventListener("pointerdown", h);
    return () => document.removeEventListener("pointerdown", h);
  }, [active, ref, out]);
}

/* Tooltip with hover intent + keyboard focus support. */
function Tooltip({ label, kbd, children }: { label: string; kbd?: string; children: React.ReactElement }) {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = () => {
    timer.current = setTimeout(() => setShow(true), 250);
  };
  const close = () => {
    if (timer.current) clearTimeout(timer.current);
    setShow(false);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <span className="relative inline-flex" onMouseEnter={open} onMouseLeave={close} onFocus={open} onBlur={close}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.span
            initial={{ opacity: 0, scale: 0.96, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 4 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            style={{ transformOrigin: "50% 100%" }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs font-medium text-popover-foreground shadow-lg"
          >
            {label}
            {kbd && <kbd className="ml-1.5 rounded border border-border bg-muted px-1 text-[10px] text-muted-foreground">{kbd}</kbd>}
            <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1 rotate-45 border-b border-r border-border bg-popover" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

const btn =
  "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-foreground transition-all hover:bg-muted active:scale-[0.97]";

/* 1 ----------------------------------------------------------------- */
/* RichTooltipBar: a toolbar whose icons explain themselves            */

export function RichTooltipBar() {
  const tools = [
    { icon: Edit02Icon, label: "Edit page", kbd: "E" },
    { icon: Bookmark01Icon, label: "Bookmark", kbd: "⌘D" },
    { icon: Comment01Icon, label: "Comments", kbd: "C" },
    { icon: Share08Icon, label: "Share", kbd: "⌘S" },
    { icon: Delete02Icon, label: "Delete", kbd: "⌫" },
  ];
  const [last, setLast] = useState("");
  return (
    <div className="flex h-[280px] w-full flex-col items-center justify-center gap-6 rounded-xl border border-border bg-background p-4">
      <div className="flex items-center gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm">
        {tools.map((t) => (
          <Tooltip key={t.label} label={t.label} kbd={t.kbd}>
            <button
              aria-label={t.label}
              onClick={() => setLast(t.label)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            >
              <HugeiconsIcon icon={t.icon} size={16} strokeWidth={1.7} />
            </button>
          </Tooltip>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{last ? `Clicked: ${last}` : "Hover or focus a tool to see its tooltip."}</p>
    </div>
  );
}

/* 2 ----------------------------------------------------------------- */
/* MapPreviewTooltip: tooltip carrying a visual preview                */

export function MapPreviewTooltip() {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = () => { timer.current = setTimeout(() => setShow(true), 250); };
  const close = () => { if (timer.current) clearTimeout(timer.current); setShow(false); };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <div className="flex h-[300px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-border bg-background p-4 pb-16">
      <p className="max-w-[280px] text-center text-sm text-muted-foreground">
        The studio is in{" "}
        <span className="relative inline-block">
          <button
            onMouseEnter={open}
            onMouseLeave={close}
            onFocus={open}
            onBlur={close}
            className="font-medium text-foreground underline decoration-dotted underline-offset-4"
          >
            Hyderabad
          </button>
          <AnimatePresence>
            {show && (
              <motion.span
                initial={{ opacity: 0, scale: 0.96, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                style={{ transformOrigin: "50% 100%" }}
                className="absolute bottom-full left-1/2 z-30 mb-2 w-44 -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl"
              >
                <span className="relative flex h-20 items-center justify-center bg-muted">
                  <span className="absolute h-14 w-px bg-border" />
                  <span className="absolute h-px w-24 bg-border" />
                  <span className="absolute h-24 w-px rotate-45 bg-border" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                    <HugeiconsIcon icon={MapsIcon} size={15} strokeWidth={1.8} />
                  </span>
                </span>
                <span className="block px-3 py-2">
                  <span className="block text-xs font-semibold text-popover-foreground">Hyderabad, IN</span>
                  <span className="block text-[11px] text-muted-foreground">17.3850° N, 78.4867° E</span>
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </span>{" "}
        and ships worldwide.
      </p>
      <p className="text-xs text-muted-foreground">Hover the dotted place name.</p>
    </div>
  );
}

/* 3 ----------------------------------------------------------------- */
/* LinkPreviewCard: hover card over an inline link                     */

export function LinkPreviewCard() {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = () => { timer.current = setTimeout(() => setShow(true), 300); };
  const close = () => { if (timer.current) clearTimeout(timer.current); setShow(false); };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-border bg-background p-4 pb-6">
      <p className="relative max-w-[300px] text-center text-sm leading-6 text-muted-foreground">
        GOAT UI components are copy-paste, no install. Read the{" "}
        <span className="inline-block">
          <button
            onMouseEnter={open}
            onMouseLeave={close}
            onFocus={open}
            onBlur={close}
            className="inline-flex items-center gap-0.5 font-medium text-primary hover:underline"
          >
            documentation
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} strokeWidth={2} />
          </button>
          </span>
          <AnimatePresence>
            {show && (
              <motion.span
                initial={{ opacity: 0, scale: 0.96, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                style={{ transformOrigin: "50% 100%" }}
                onMouseEnter={() => { if (timer.current) clearTimeout(timer.current); setShow(true); }}
                onMouseLeave={close}
                className="absolute bottom-full left-1/2 z-30 mb-2 block w-56 -translate-x-1/2 rounded-xl border border-border bg-popover p-3 text-left shadow-xl"
              >
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <HugeiconsIcon icon={Link02Icon} size={14} strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-popover-foreground">Getting started</span>
                    <span className="block text-[11px] text-muted-foreground">goatui.vercel.app/docs</span>
                  </span>
                </span>
                <span className="mt-2 block text-[12px] leading-5 text-muted-foreground">
                  Copy any component, paste it into your app, and it just works. No package install.
                </span>
                <span className="mt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span>Updated today</span>
                  <span className="h-0.5 w-0.5 rounded-full bg-muted-foreground" />
                  <span>3 min read</span>
                </span>
              </motion.span>
            )}
          </AnimatePresence>
          {" "}
        to ship your first block.
      </p>
      <p className="text-xs text-muted-foreground">Hover the inline link.</p>
    </div>
  );
}

/* 4 ----------------------------------------------------------------- */
/* ProfileHoverCard: user card with working Follow                     */

export function ProfileHoverCard() {
  const [show, setShow] = useState(false);
  const [following, setFollowing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = () => { timer.current = setTimeout(() => setShow(true), 300); };
  const close = () => { if (timer.current) clearTimeout(timer.current); setShow(false); };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-border bg-background p-4 pb-20">
      <p className="text-sm text-muted-foreground">
        Designed by{" "}
        <span className="relative inline-block">
          <button
            onMouseEnter={open}
            onMouseLeave={close}
            onFocus={open}
            onBlur={close}
            className="font-semibold text-foreground hover:underline"
          >
            @goatmaker
          </button>
          <AnimatePresence>
            {show && (
              <motion.span
                initial={{ opacity: 0, scale: 0.96, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 4 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                style={{ transformOrigin: "50% 100%" }}
                onMouseEnter={() => { if (timer.current) clearTimeout(timer.current); setShow(true); }}
                onMouseLeave={close}
                className="absolute bottom-full left-1/2 z-30 mb-2 block w-64 -translate-x-1/2 rounded-xl border border-border bg-popover p-3.5 text-left shadow-xl"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">GM</span>
                  <button
                    onClick={() => setFollowing(!following)}
                    className={`h-8 rounded-full px-3 text-xs font-semibold transition-all active:scale-95 ${
                      following
                        ? "border border-border bg-muted text-foreground"
                        : "bg-primary text-primary-foreground hover:opacity-90"
                    }`}
                  >
                    {following ? "Following" : "Follow"}
                  </button>
                </span>
                <span className="mt-2 block text-[13px] font-semibold text-popover-foreground">Goat Maker</span>
                <span className="block text-[12px] text-muted-foreground">@goatmaker</span>
                <span className="mt-1.5 block text-[12px] leading-5 text-muted-foreground">
                  Building the copy-paste component library. 689 components and counting.
                </span>
                <span className="mt-2 flex gap-3 text-[12px]">
                  <span className="text-muted-foreground"><b className="font-semibold text-foreground">{following ? 841 : 840}</b> followers</span>
                  <span className="text-muted-foreground"><b className="font-semibold text-foreground">120</b> following</span>
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        .
      </p>
      <p className="text-xs text-muted-foreground">Hover the handle, the card stays open so you can Follow.</p>
    </div>
  );
}

/* 5 ----------------------------------------------------------------- */
/* FormPopover: anchored mini-form, Esc and outside close              */

export function FormPopover() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Q4 launch");
  const [draft, setDraft] = useState(name);
  const ref = useRef<HTMLDivElement>(null);
  useEscape(open, () => setOpen(false));
  useClickOutside(open, ref, () => setOpen(false));
  return (
    <div className="flex h-[320px] w-full flex-col items-center justify-start gap-5 rounded-xl border border-border bg-background p-4 pt-10">
      <div className="relative" ref={ref}>
        <button onClick={() => { setDraft(name); setOpen(!open); }} className={btn}>
          <HugeiconsIcon icon={Edit02Icon} size={15} strokeWidth={1.8} /> Rename "{name}"
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 0%" }}
              className="absolute left-1/2 top-full z-30 mt-2 w-64 -translate-x-1/2 rounded-xl border border-border bg-popover p-3 shadow-xl"
            >
              <p className="text-[13px] font-semibold text-popover-foreground">Rename project</p>
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && draft.trim()) { setName(draft.trim()); setOpen(false); }
                }}
                className="mt-2 h-9 w-full rounded-lg border border-input bg-background px-2.5 text-[13px] outline-none focus:ring-2 focus:ring-ring/40"
              />
              <div className="mt-2.5 flex justify-end gap-1.5">
                <button onClick={() => setOpen(false)} className="h-8 rounded-lg px-3 text-xs font-medium text-muted-foreground transition-all hover:bg-muted active:scale-95">
                  Cancel
                </button>
                <button
                  disabled={!draft.trim()}
                  onClick={() => { setName(draft.trim()); setOpen(false); }}
                  className="h-8 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
                >
                  Save
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">Enter saves, Esc or outside closes.</p>
    </div>
  );
}

/* 6 ----------------------------------------------------------------- */
/* SharePopover: working copy-link plus channel rows                   */

export function SharePopover() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEscape(open, () => setOpen(false));
  useClickOutside(open, ref, () => setOpen(false));
  const copy = async () => {
    try { await navigator.clipboard.writeText("https://goatui.vercel.app/components"); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  const channels = [
    { id: "x", label: "Post to X", icon: NewTwitterIcon },
    { id: "mail", label: "Send by email", icon: Mail01Icon },
    { id: "dm", label: "Send as message", icon: SentIcon },
  ];
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-start gap-5 rounded-xl border border-border bg-background p-4 pt-8">
      <div className="relative" ref={ref}>
        <button onClick={() => setOpen(!open)} className={btn}>
          <HugeiconsIcon icon={Share08Icon} size={15} strokeWidth={1.8} /> Share
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 0%" }}
              className="absolute left-1/2 top-full z-30 mt-2 w-64 -translate-x-1/2 rounded-xl border border-border bg-popover p-2 shadow-xl"
            >
              <div className="flex items-center gap-1.5 rounded-lg border border-border bg-background p-1.5">
                <span className="min-w-0 flex-1 truncate px-1 text-[11px] text-muted-foreground">goatui.vercel.app/components</span>
                <button onClick={copy} className="flex h-7 items-center gap-1 rounded-md bg-primary px-2 text-[11px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">
                  <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={12} strokeWidth={2} />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {channels.map((c) => {
                const done = sent.includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => setSent((s) => (done ? s : [...s, c.id]))}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-[13px] font-medium text-popover-foreground transition-colors hover:bg-muted"
                  >
                    <HugeiconsIcon icon={c.icon} size={15} strokeWidth={1.7} className="text-muted-foreground" />
                    {c.label}
                    {done && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="ml-auto text-primary" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">{copied ? "Link copied to the clipboard." : "Copy writes the real link."}</p>
    </div>
  );
}

/* 7 ----------------------------------------------------------------- */
/* NotificationPopover: bell with unread count and mark-all-read       */

const NOTIFS = [
  { id: "n1", icon: Comment01Icon, title: "New comment", desc: "Maya replied in Button variants", time: "2m" },
  { id: "n2", icon: UserIcon, title: "New follower", desc: "arjun.dev started following you", time: "1h" },
  { id: "n3", icon: FavouriteIcon, title: "Milestone", desc: "Sidebar kit hit 1k copies", time: "3h" },
];

export function NotificationPopover() {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  useEscape(open, () => setOpen(false));
  useClickOutside(open, ref, () => setOpen(false));
  const unread = NOTIFS.filter((n) => !read.includes(n.id)).length;
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-start gap-5 rounded-xl border border-border bg-background p-4 pt-6">
      <div className="relative" ref={ref}>
        <button aria-label="Notifications" onClick={() => setOpen(!open)} className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={BellIcon} size={17} strokeWidth={1.7} />
          {unread > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-destructive-foreground">
              {unread}
            </span>
          )}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 0%" }}
              className="absolute left-1/2 top-full z-30 mt-2 w-72 -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-border px-3 py-2">
                <p className="text-[13px] font-semibold text-popover-foreground">Notifications</p>
                <button
                  onClick={() => setRead(NOTIFS.map((n) => n.id))}
                  disabled={unread === 0}
                  className="text-[11px] font-medium text-primary transition-all hover:underline active:scale-95 disabled:opacity-40"
                >
                  Mark all read
                </button>
              </div>
              {NOTIFS.map((n) => {
                const isRead = read.includes(n.id);
                return (
                  <button
                    key={n.id}
                    onClick={() => setRead((r) => (isRead ? r : [...r, n.id]))}
                    className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-muted"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <HugeiconsIcon icon={n.icon} size={14} strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold text-popover-foreground">{n.title}</span>
                      <span className="block truncate text-[12px] text-muted-foreground">{n.desc}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <span className="text-[10px] text-muted-foreground">{n.time}</span>
                      {!isRead && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                    </span>
                  </button>
                );
              })}
              {unread === 0 && <p className="border-t border-border px-3 py-2 text-center text-[11px] text-muted-foreground">You are all caught up.</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="text-xs text-muted-foreground">Tapping a row marks it read.</p>
    </div>
  );
}

/* 8 ----------------------------------------------------------------- */
/* PopconfirmSpring: anchored destructive confirm with inline result   */

export function PopconfirmSpring() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEscape(open, () => setOpen(false));
  useClickOutside(open, ref, () => setOpen(false));
  return (
    <div className="flex h-[300px] w-full flex-col items-center justify-end gap-5 rounded-xl border border-border bg-background p-4 pb-14">
      <div className="relative" ref={ref}>
        <button
          disabled={deleted}
          onClick={() => setOpen(!open)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-destructive px-3 text-[13px] font-semibold text-destructive-foreground transition-all hover:opacity-90 active:scale-[0.97] disabled:opacity-40"
        >
          <HugeiconsIcon icon={Delete02Icon} size={15} strokeWidth={1.8} /> Delete draft
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "50% 100%" }}
              className="absolute bottom-full left-1/2 z-30 mb-2 w-60 -translate-x-1/2 rounded-xl border border-border bg-popover p-3 shadow-xl"
            >
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-destructive"><HugeiconsIcon icon={Alert02Icon} size={16} strokeWidth={1.8} /></span>
                <div>
                  <p className="text-[13px] font-semibold text-popover-foreground">Delete this draft?</p>
                  <p className="mt-0.5 text-[12px] leading-5 text-muted-foreground">This cannot be undone.</p>
                </div>
              </div>
              <div className="mt-2.5 flex justify-end gap-1.5">
                <button onClick={() => setOpen(false)} className="h-8 rounded-lg px-3 text-xs font-medium text-muted-foreground transition-all hover:bg-muted active:scale-95">
                  Cancel
                </button>
                <button
                  onClick={() => { setDeleted(true); setOpen(false); }}
                  className="h-8 rounded-lg bg-destructive px-3 text-xs font-semibold text-destructive-foreground transition-all hover:opacity-90 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {deleted && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1.5 text-xs font-medium text-foreground"
          >
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-primary" />
            Draft deleted.
            <button onClick={() => setDeleted(false)} className="ml-1 text-primary underline">Undo</button>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
