"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowDown01Icon,
  Cancel01Icon,
  CheckmarkCircle02Icon,
  ChevronRightIcon,
  CompassIcon,
  File01Icon,
  Home01Icon,
  Megaphone01Icon,
  Menu01Icon,
  Message01Icon,
  Notification01Icon,
  PinIcon,
  Search01Icon,
  Settings01Icon,
  StarIcon,
  Tick01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/* Batch 15 - Navigation. Kowalski: layoutId indicators, ease-out,       */
/* press states. Dropdowns use viewport-based max-w (narrow triggers).   */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Stage({ children, hint, top }: { children: React.ReactNode; hint: string; top?: boolean }) {
  return (
    <div className="flex h-[380px] w-full flex-col rounded-xl border border-border bg-background p-4">
      <div className={`relative flex flex-1 ${top ? "items-start pt-2" : "items-center"} justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30`}>
        {children}
      </div>
      <p className="pt-2.5 text-center text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

/* 1 ----------------------------------------------------------------- */
/* MobileBottomNav: phone frame with a bottom tab bar and badges         */

const TABS = [
  { id: "Home", icon: Home01Icon, badge: 0 },
  { id: "Explore", icon: CompassIcon, badge: 0 },
  { id: "Messages", icon: Message01Icon, badge: 3 },
  { id: "Profile", icon: UserIcon, badge: 1 },
] as const;

export function MobileBottomNav() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("Home");
  const [badges, setBadges] = useState<Record<string, number>>({ Messages: 3, Profile: 1 });
  const pick = (id: string) => { setTab(id as typeof tab); setBadges((b) => ({ ...b, [id]: 0 })); };
  return (
    <Stage hint="Tap the tabs; the pill slides and badges clear on visit.">
      <div className="flex h-[290px] w-[210px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex flex-1 items-center justify-center p-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="text-[12.5px] font-semibold text-foreground"
            >
              {tab}
            </motion.p>
          </AnimatePresence>
        </div>
        <nav className="flex border-t border-border bg-background px-1 py-1.5">
          {TABS.map((t) => {
            const n = badges[t.id] ?? 0;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => pick(t.id)}
                aria-label={t.id}
                className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1.5 transition-colors ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                {active && (
                  <motion.span
                    layoutId="navpill"
                    className="absolute inset-x-1 inset-y-0 rounded-lg bg-primary/10"
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  />
                )}
                <span className="relative">
                  <HugeiconsIcon icon={t.icon} size={15} />
                  {n > 0 && (
                    <span className="absolute -right-1.5 -top-1 flex h-3 min-w-3 items-center justify-center rounded-full bg-rose-500 px-0.5 text-[7.5px] font-bold text-white">
                      {n}
                    </span>
                  )}
                </span>
                <span className="relative text-[8.5px] font-medium">{t.id}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* NavNotificationsBell: bell with unread count and a dropdown inbox     */

const NOTIFS = [
  { id: 1, text: "Priya mentioned you in Nav rework", time: "2m", unread: true },
  { id: 2, text: "Build #482 passed on main", time: "18m", unread: true },
  { id: 3, text: "Arjun approved your PR", time: "1h", unread: true },
  { id: 4, text: "Weekly digest is ready", time: "3h", unread: false },
] as const;

export function NavNotificationsBell() {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState<number[]>([4]);
  const unread = NOTIFS.filter((n) => !read.includes(n.id)).length;
  return (
    <Stage top hint="Open the bell, read one, or mark everything read.">
      <div className="relative w-full max-w-[360px] rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <span className="text-[12px] font-bold text-foreground">acme</span>
          <span>
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Notifications"
              className="relative rounded-lg p-1.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90"
            >
              <HugeiconsIcon icon={Notification01Icon} size={15} />
              {unread > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[8.5px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "100% 0%" }}
                  className="absolute right-3 top-[52px] z-30 w-60 max-w-[calc(100%-1.5rem)] overflow-hidden rounded-lg border border-border bg-popover shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-border px-2.5 py-2">
                    <span className="text-[11.5px] font-semibold text-popover-foreground">Notifications</span>
                    <button
                      onClick={() => setRead(NOTIFS.map((n) => n.id))}
                      className="text-[10.5px] font-medium text-primary transition-all hover:underline active:scale-95"
                    >
                      Mark all read
                    </button>
                  </div>
                  <ul className="max-h-44 overflow-y-auto py-0.5">
                    {NOTIFS.map((n) => {
                      const isUnread = !read.includes(n.id);
                      return (
                        <li key={n.id}>
                          <button
                            onClick={() => setRead([...read, n.id])}
                            className="flex w-full items-start gap-2 px-2.5 py-2 text-left transition-colors hover:bg-muted"
                          >
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isUnread ? "bg-primary" : "bg-transparent"}`} />
                            <span className="min-w-0 flex-1">
                              <span className={`block truncate text-[11.5px] ${isUnread ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{n.text}</span>
                              <span className="text-[10px] text-muted-foreground">{n.time} ago</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </span>
        </div>
        <p className="px-3 py-2.5 text-[11px] text-muted-foreground">{unread} unread notification{unread === 1 ? "" : "s"}.</p>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* StepperNav: multi-step checkout header with Back / Continue           */

const STEPS = ["Cart", "Shipping", "Payment", "Review"] as const;

export function StepperNav() {
  const [step, setStep] = useState(0);
  return (
    <Stage hint="Continue walks the stepper; finished steps get a check.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <ol className="flex items-center">
          {STEPS.map((s, i) => (
            <li key={s} className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}>
              <button
                onClick={() => setStep(i)}
                aria-current={step === i ? "step" : undefined}
                className="flex items-center gap-1.5 transition-transform active:scale-95"
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[9.5px] font-bold transition-colors ${i < step ? "bg-emerald-500 text-white" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {i < step ? <HugeiconsIcon icon={Tick01Icon} size={10} /> : i + 1}
                </span>
                <span className={`hidden text-[11px] font-medium sm:block ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
              </button>
              {i < STEPS.length - 1 && (
                <span className="mx-1.5 h-px flex-1 bg-border">
                  <motion.span
                    className="block h-px bg-emerald-500"
                    animate={{ width: i < step ? "100%" : "0%" }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  />
                </span>
              )}
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: EASE_OUT }}
            className="mt-3 rounded-lg bg-muted/60 p-2.5 text-[11.5px] text-muted-foreground"
          >
            Step {step + 1} of {STEPS.length}: <b className="font-semibold text-foreground">{STEPS[step]}</b>
            {step === 3 ? ". Confirm the order here." : "."}
          </motion.p>
        </AnimatePresence>
        <div className="mt-2.5 flex justify-between">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="rounded-lg border border-border px-3 py-1.5 text-[11.5px] font-medium text-foreground transition-all hover:bg-muted active:scale-95 disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={() => setStep(Math.min(STEPS.length - 1, step + 1))}
            disabled={step === STEPS.length - 1}
            className="flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-[11.5px] font-semibold text-primary-foreground transition-all active:scale-95 disabled:opacity-40"
          >
            Continue <HugeiconsIcon icon={ChevronRightIcon} size={11} />
          </button>
        </div>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* SectionProgressNav: docs sidebar with read progress + active section  */

const SECTIONS = ["Install", "Tokens", "First component", "Theming", "Ship it"] as const;

export function SectionProgressNav() {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const jump = (i: number) => {
    setActive(i);
    setDone((d) => Array.from(new Set([...d, ...Array.from({ length: i }, (_, k) => k)])));
  };
  const pct = Math.round(((active + 1) / SECTIONS.length) * 100);
  return (
    <Stage hint="Jump sections; the rail fills and earlier ones check off.">
      <div className="flex w-full max-w-[400px] flex-col gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm sm:flex-row">
        <nav className="w-full shrink-0 sm:w-[128px]">
          <div className="mb-2 h-1 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-1 rounded-full bg-primary"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            />
          </div>
          <ul className="flex flex-wrap gap-1 sm:flex-col sm:gap-0.5">
            {SECTIONS.map((s, i) => (
              <li key={s}>
                <button
                  onClick={() => jump(i)}
                  className={`relative flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-[11px] transition-colors ${active === i ? "font-semibold text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                >
                  {active === i && (
                    <motion.span
                      layoutId="sectmark"
                      className="absolute left-0 top-1/2 h-3.5 w-0.5 -translate-y-1/2 rounded-full bg-primary"
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    />
                  )}
                  {done.includes(i) && active !== i ? (
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={11} className="shrink-0 text-emerald-500" />
                  ) : (
                    <span className="w-[11px] shrink-0 text-center text-[9px] tabular-nums">{i + 1}</span>
                  )}
                  <span className="truncate">{s}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 flex-1 rounded-lg bg-muted/60 p-2.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
            >
              <p className="text-[12px] font-semibold text-foreground">{SECTIONS[active]}</p>
              <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                Section {active + 1} of {SECTIONS.length}. You are {pct}% through the guide.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* AnnouncementBarNav: dismissible banner stacked on a mini navbar       */

export function AnnouncementBarNav() {
  const [show, setShow] = useState(true);
  const [menu, setMenu] = useState(false);
  return (
    <Stage top hint="Dismiss the banner, or open the mobile menu below it.">
      <div className="w-full max-w-[400px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <AnimatePresence initial={false}>
          {show && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="overflow-hidden bg-primary text-primary-foreground"
            >
              <div className="flex items-center justify-center gap-2 px-3 py-1.5 text-[11px] font-medium">
                <HugeiconsIcon icon={Megaphone01Icon} size={12} className="shrink-0" />
                <span className="truncate">v1.9 is live: 8 new overlay patterns</span>
                <button onClick={() => setShow(false)} aria-label="Dismiss announcement" className="ml-1 rounded p-0.5 transition-all hover:bg-white/20 active:scale-90">
                  <HugeiconsIcon icon={Cancel01Icon} size={11} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-[12px] font-bold text-foreground">goat/ui</span>
          <div className="hidden items-center gap-3 text-[11.5px] text-muted-foreground sm:flex">
            {["Docs", "Components", "Blog"].map((l) => (
              <a key={l} href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-foreground">{l}</a>
            ))}
          </div>
          <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="rounded-lg p-1.5 text-foreground transition-all hover:bg-muted active:scale-90 sm:hidden">
            <HugeiconsIcon icon={Menu01Icon} size={14} />
          </button>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="overflow-hidden border-t border-border sm:hidden"
            >
              {["Docs", "Components", "Blog"].map((l) => (
                <li key={l}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="block px-3 py-2 text-[11.5px] text-foreground transition-colors hover:bg-muted">{l}</a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* FooterNavColumns: four link columns with a status line                */

const FOOT: [string, string[]][] = [
  ["Product", ["Components", "Templates", "Pricing", "Changelog"]],
  ["Docs", ["Get started", "Theming", "CLI", "FAQ"]],
  ["Company", ["About", "Blog", "Careers", "Press"]],
  ["Legal", ["Privacy", "Terms", "License"]],
];

export function FooterNavColumns() {
  const [clicked, setClicked] = useState<string | null>(null);
  return (
    <Stage hint="Footer links react; the status line shows the last pick.">
      <div className="w-full max-w-[440px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FOOT.map(([head, links]) => (
            <div key={head}>
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{head}</p>
              <ul className="space-y-1">
                {links.map((l) => (
                  <li key={l}>
                    <button
                      onClick={() => setClicked(l)}
                      className={`text-left text-[11.5px] transition-all hover:translate-x-0.5 hover:text-foreground active:scale-95 ${clicked === l ? "font-semibold text-primary" : "text-muted-foreground"}`}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
          <p className="text-[10px] text-muted-foreground">goat/ui, built locally.</p>
          <p className="flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {clicked ? `Last opened: ${clicked}` : "All systems normal"}
          </p>
        </div>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* VerticalIconRail: slim icon rail with sliding indicator + tooltips    */

const RAIL = [
  { id: "Home", icon: Home01Icon },
  { id: "Search", icon: Search01Icon },
  { id: "Pinned", icon: PinIcon },
  { id: "Saved", icon: StarIcon },
  { id: "Files", icon: File01Icon },
  { id: "Alerts", icon: Alert02Icon },
  { id: "Settings", icon: Settings01Icon },
] as const;

export function VerticalIconRail() {
  const [active, setActive] = useState<(typeof RAIL)[number]["id"]>("Home");
  return (
    <Stage hint="Ride the rail; the marker slides and labels fade in.">
      <div className="flex h-[290px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <nav className="flex w-12 flex-col items-center gap-1 border-r border-border bg-background py-2">
          {RAIL.map((r) => {
            const on = active === r.id;
            return (
              <span key={r.id} className="group relative">
                <button
                  onClick={() => setActive(r.id)}
                  aria-label={r.id}
                  className={`relative flex h-8 w-8 items-center justify-center rounded-lg transition-all active:scale-90 ${on ? "text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="railmark"
                      className="absolute -left-2 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary"
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    />
                  )}
                  <HugeiconsIcon icon={r.icon} size={14} />
                </button>
                <span className="pointer-events-none absolute left-full top-1/2 z-30 ml-1.5 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-1.5 py-0.5 text-[10px] font-medium text-popover-foreground opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
                  {r.id}
                </span>
              </span>
            );
          })}
        </nav>
        <div className="flex w-[150px] flex-col p-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
            >
              <p className="text-[12px] font-semibold text-foreground">{active}</p>
              <div className="mt-2 space-y-1.5">
                {[88, 64, 76].map((w, i) => (
                  <div key={i} className="h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* BreadcrumbNav: long trail collapses the middle into a dropdown        */

const TRAIL = ["Home", "Library", "Components", "Navigation", "BreadcrumbNav"];

export function BreadcrumbNav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(TRAIL.length - 1);
  const first = TRAIL[0];
  const middle = TRAIL.slice(1, -1);
  const last = TRAIL[TRAIL.length - 1];
  return (
    <Stage hint="Walk the trail; the ... menu holds the middle crumbs.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11.5px]">
          <button onClick={() => setCurrent(0)} className="rounded px-1 py-0.5 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95">
            {first}
          </button>
          <HugeiconsIcon icon={ChevronRightIcon} size={10} className="shrink-0 text-muted-foreground/50" />
          <span className="relative">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Middle pages"
              className="rounded px-1.5 py-0.5 font-semibold text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            >
              ...
            </button>
            <AnimatePresence>
              {open && (
                <motion.ul
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ transformOrigin: "0% 0%" }}
                  className="absolute left-0 top-full z-30 mt-1 w-40 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-popover p-1 shadow-xl"
                >
                  {middle.map((m, i) => (
                    <li key={m}>
                      <button
                        onClick={() => { setCurrent(i + 1); setOpen(false); }}
                        className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[11.5px] text-popover-foreground transition-colors hover:bg-muted"
                      >
                        {m}
                        {current === i + 1 && <HugeiconsIcon icon={Tick01Icon} size={11} className="text-primary" />}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </span>
          <HugeiconsIcon icon={ChevronRightIcon} size={10} className="shrink-0 text-muted-foreground/50" />
          <button onClick={() => setCurrent(TRAIL.length - 1)} aria-current={current === TRAIL.length - 1 ? "page" : undefined} className={`rounded px-1 py-0.5 transition-all active:scale-95 ${current === TRAIL.length - 1 ? "font-semibold text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
            {last}
          </button>
        </nav>
        <div className="mt-2.5 rounded-lg bg-muted/60 p-2.5">
          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="text-[11.5px] text-muted-foreground"
            >
              You are at <b className="font-semibold text-foreground">{TRAIL[current]}</b>, level {current + 1} of {TRAIL.length}.
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Stage>
  );
}
