"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp01Icon,
  Attachment01Icon,
  Calendar01Icon,
  CheckmarkCircle02Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Copy01Icon,
  File01Icon,
  HashIcon,
  Link01Icon,
  MoreHorizontalIcon,
  NextIcon,
  PreviousIcon,
  Search01Icon,
  SortingAZ01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

/* Kowalski: strong ease-out, transform-origin at the trigger, never    */
/* appear-from-nothing. Stage clips: menus anchor so they stay inside.  */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const pillBtn =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-[12.5px] font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.97]";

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

/* Sections used by the scroll-spy demos */
const SPY_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "usage", label: "Usage" },
  { id: "examples", label: "Examples" },
  { id: "api", label: "API" },
  { id: "faq", label: "FAQ" },
];

function useSpy(ref: React.RefObject<HTMLDivElement | null>, ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      let cur = ids[0];
      for (const id of ids) {
        const sec = el.querySelector(`[data-sec="${id}"]`);
        if (sec && (sec as HTMLElement).offsetTop - el.scrollTop <= 48) cur = id;
      }
      setActive(cur);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [ref, ids]);
  const jump = (id: string) => {
    const el = ref.current;
    const sec = el?.querySelector(`[data-sec="${id}"]`) as HTMLElement | null;
    if (el && sec) el.scrollTo({ top: sec.offsetTop - 12, behavior: "smooth" });
  };
  return { active, jump };
}

function SpyBody({ tint }: { tint: string }) {
  return (
    <>
      {SPY_SECTIONS.map((s) => (
        <section key={s.id} data-sec={s.id} className="px-3.5 py-3">
          <p className="text-[13px] font-semibold text-foreground">{s.label}</p>
          <p className="mt-1 text-[12px] leading-5 text-muted-foreground">
            {s.label} content. Scroll or use the nav to move between sections; the
            active item follows your position. {tint}
          </p>
          <div className="mt-2 h-10 rounded-lg bg-muted" />
        </section>
      ))}
    </>
  );
}

/* 1 ----------------------------------------------------------------- */
/* ScrollSpyToc: sticky table of contents that tracks scroll            */

export function ScrollSpyToc() {
  const ref = useRef<HTMLDivElement>(null);
  const ids = SPY_SECTIONS.map((s) => s.id);
  const { active, jump } = useSpy(ref, ids);
  return (
    <Stage hint="Scroll the article; the side nav highlights the section in view.">
      <div className="flex h-full max-h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm">
        <div ref={ref} className="flex-1 overflow-y-auto">
          <SpyBody tint="This rail never loses your place." />
        </div>
        <nav aria-label="Table of contents" className="w-[104px] flex-none space-y-0.5 border-l border-border p-2.5">
          {SPY_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              aria-current={active === s.id}
              className={`relative block w-full rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors ${active === s.id ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {active === s.id && (
                <motion.span layoutId="spy-pill" transition={{ duration: 0.22, ease: EASE_OUT }} className="absolute inset-0 rounded-md bg-muted" />
              )}
              <span className="relative z-10">{s.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </Stage>
  );
}

/* 2 ----------------------------------------------------------------- */
/* DotSectionNav: right-edge dots with label tooltips                   */

export function DotSectionNav() {
  const ref = useRef<HTMLDivElement>(null);
  const ids = SPY_SECTIONS.map((s) => s.id);
  const { active, jump } = useSpy(ref, ids);
  return (
    <Stage hint="Dots follow the scroll; hover a dot for its label, click to jump.">
      <div className="relative h-full max-h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div ref={ref} className="h-full overflow-y-auto">
          <SpyBody tint="The dots on the right track you." />
        </div>
        <nav aria-label="Sections" className="absolute right-2 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-2.5">
          {SPY_SECTIONS.map((s) => (
            <span key={s.id} className="group relative flex items-center">
              <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-[10.5px] font-medium text-popover-foreground opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
                {s.label}
              </span>
              <button
                aria-label={s.label}
                onClick={() => jump(s.id)}
                className={`rounded-full transition-all duration-200 ${active === s.id ? "h-2.5 w-2.5 bg-primary" : "h-1.5 w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"}`}
              />
            </span>
          ))}
        </nav>
      </div>
    </Stage>
  );
}

/* 3 ----------------------------------------------------------------- */
/* BreadcrumbOverflow: middle items collapse into a working "..." menu  */

const CRUMBS = ["Home", "Library", "Components", "Navigation", "Breadcrumbs", "Overflow"];

export function BreadcrumbOverflow() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(CRUMBS.length - 1);
  const hidden = CRUMBS.slice(1, -2);
  const visible = [CRUMBS[0], CRUMBS[CRUMBS.length - 2], CRUMBS[CRUMBS.length - 1]];
  return (
    <Stage hint="Middle crumbs collapse into the ... menu; clicking any crumb navigates.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-4 shadow-sm">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[12.5px]">
          <button
            onClick={() => setPicked(0)}
            className={`rounded-md px-1.5 py-1 transition-colors hover:bg-muted ${picked === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}
          >
            {visible[0]}
          </button>
          <span className="text-muted-foreground/50">/</span>
          <span className="relative">
            <button
              aria-label="Show hidden pages"
              onClick={() => setOpen(!open)}
              className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90"
            >
              <HugeiconsIcon icon={MoreHorizontalIcon} size={15} strokeWidth={2} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.96, y: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -3 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  style={{ transformOrigin: "0% 0%" }}
                  className="absolute left-0 top-full z-30 mt-1 block w-36 rounded-lg border border-border bg-popover p-1 shadow-xl"
                >
                  {hidden.map((c) => (
                    <button
                      key={c}
                      onClick={() => { setPicked(CRUMBS.indexOf(c)); setOpen(false); }}
                      className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[12px] transition-colors hover:bg-muted ${picked === CRUMBS.indexOf(c) ? "font-semibold text-foreground" : "text-popover-foreground"}`}
                    >
                      {c}
                      {picked === CRUMBS.indexOf(c) && <HugeiconsIcon icon={Tick01Icon} size={13} className="text-primary" />}
                    </button>
                  ))}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <span className="text-muted-foreground/50">/</span>
          {visible.slice(1).map((c) => {
            const i = CRUMBS.indexOf(c);
            const last = i === CRUMBS.length - 1;
            return (
              <span key={c} className={`items-center gap-1 ${last ? "flex min-w-0" : "hidden min-[480px]:flex"}`}>
                <button
                  onClick={() => setPicked(i)}
                  aria-current={last && picked === i ? "page" : undefined}
                  className={`max-w-[92px] truncate rounded-md px-1.5 py-1 transition-colors hover:bg-muted ${picked === i ? (last ? "font-semibold text-foreground" : "text-foreground") : "text-muted-foreground"}`}
                >
                  {c}
                </button>
                {!last && <span className="text-muted-foreground/50">/</span>}
              </span>
            );
          })}
        </nav>
        <p className="mt-3 rounded-lg bg-muted px-3 py-2 text-[12px] text-muted-foreground">
          Viewing: <b className="font-semibold text-foreground">{CRUMBS[picked]}</b>
        </p>
      </div>
    </Stage>
  );
}

/* 4 ----------------------------------------------------------------- */
/* BackToTopProgress: scroll ring fills, click flies back to top        */

export function BackToTopProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setPct(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  const R = 15;
  const C = 2 * Math.PI * R;
  return (
    <Stage hint="Scroll down, the ring fills; click it to glide back to the top.">
      <div className="relative h-full max-h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div ref={ref} className="h-full overflow-y-auto">
          <SpyBody tint="The ring in the corner is your progress." />
        </div>
        <motion.button
          aria-label="Back to top"
          onClick={() => ref.current?.scrollTo({ top: 0, behavior: "smooth" })}
          animate={{ opacity: pct > 0.05 ? 1 : 0.45, scale: pct > 0.05 ? 1 : 0.92 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-popover text-popover-foreground shadow-lg transition-transform active:scale-90"
        >
          <svg viewBox="0 0 36 36" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="18" cy="18" r={R} fill="none" strokeWidth="2.5" className="stroke-muted" />
            <circle cx="18" cy="18" r={R} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} className="stroke-primary transition-[stroke-dashoffset] duration-150" />
          </svg>
          <HugeiconsIcon icon={ArrowUp01Icon} size={15} strokeWidth={2.2} />
        </motion.button>
      </div>
    </Stage>
  );
}

/* 5 ----------------------------------------------------------------- */
/* PrevNextArticleNav: article footer pager with real state             */

const ARTICLES = [
  { tag: "Guide", title: "Design tokens that scale" },
  { tag: "Guide", title: "Motion with intent" },
  { tag: "Guide", title: "Accessible nav patterns" },
  { tag: "Guide", title: "Shipping the catalog" },
];

export function PrevNextArticleNav() {
  const [idx, setIdx] = useState(1);
  const prev = ARTICLES[idx - 1];
  const next = ARTICLES[idx + 1];
  return (
    <Stage hint="Prev and Next actually move through the article series.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-4 shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="rounded-lg bg-muted px-3.5 py-3"
          >
            <p className="text-[10.5px] font-semibold uppercase tracking-wide text-muted-foreground">{ARTICLES[idx].tag} {idx + 1} of {ARTICLES.length}</p>
            <p className="mt-0.5 text-[14px] font-semibold text-foreground">{ARTICLES[idx].title}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <button
            disabled={!prev}
            onClick={() => setIdx(idx - 1)}
            className="group flex items-center gap-2 rounded-xl border border-border bg-background p-3 text-left transition-all hover:border-foreground/20 hover:bg-muted active:scale-[0.98] disabled:pointer-events-none disabled:opacity-35"
          >
            <HugeiconsIcon icon={ChevronLeftIcon} size={15} className="flex-none text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
            <span className="min-w-0">
              <span className="block text-[10.5px] text-muted-foreground">Previous</span>
              <span className="block truncate text-[12px] font-medium text-foreground">{prev ? prev.title : "None"}</span>
            </span>
          </button>
          <button
            disabled={!next}
            onClick={() => setIdx(idx + 1)}
            className="group flex items-center justify-end gap-2 rounded-xl border border-border bg-background p-3 text-right transition-all hover:border-foreground/20 hover:bg-muted active:scale-[0.98] disabled:pointer-events-none disabled:opacity-35"
          >
            <span className="min-w-0">
              <span className="block text-[10.5px] text-muted-foreground">Next</span>
              <span className="block truncate text-[12px] font-medium text-foreground">{next ? next.title : "None"}</span>
            </span>
            <HugeiconsIcon icon={ChevronRightIcon} size={15} className="flex-none text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </Stage>
  );
}

/* 6 ----------------------------------------------------------------- */
/* AnchorLinkHeadings: hover reveals #, click copies the anchor         */

const HEADINGS = ["Getting started", "Theming", "Responsive rules"];

export function AnchorLinkHeadings() {
  const [copied, setCopied] = useState("");
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(""), 1400);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <Stage hint="Hover a heading for its anchor; clicking it copies the link.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-4 shadow-sm">
        {HEADINGS.map((h) => {
          const slug = h.toLowerCase().replace(/ /g, "-");
          return (
            <div key={h} className="group flex items-center gap-1.5 border-b border-border py-2.5 last:border-0">
              <p className="text-[14px] font-semibold text-foreground">{h}</p>
              <button
                aria-label={`Copy link to ${h}`}
                onClick={() => { if (navigator.clipboard) navigator.clipboard.writeText(`https://goatui.dev/docs#${slug}`).catch(() => {}); setCopied(slug); }}
                className="rounded p-0.5 text-muted-foreground opacity-0 transition-all hover:text-primary focus:opacity-100 group-hover:opacity-100 active:scale-90"
              >
                <HugeiconsIcon icon={copied === slug ? Tick01Icon : HashIcon} size={14} className={copied === slug ? "text-primary" : ""} />
              </button>
              <AnimatePresence>
                {copied === slug && (
                  <motion.span
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="text-[10.5px] font-medium text-primary"
                  >
                    #{slug} copied
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <p className="pt-2.5 text-[11.5px] text-muted-foreground">Anchor links use the real Clipboard API.</p>
      </div>
    </Stage>
  );
}

/* 7 ----------------------------------------------------------------- */
/* WeekStripNav: horizontal day strip with working week arrows          */

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function addDays(d: Date, n: number) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}

export function WeekStripNav() {
  const [weekStart, setWeekStart] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    return d;
  });
  const [sel, setSel] = useState(() => new Date().toDateString());
  const today = new Date().toDateString();
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  return (
    <Stage hint="Arrows move whole weeks; tapping a day selects it.">
      <div className="w-full max-w-[420px] rounded-xl border border-border bg-card p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-between px-0.5">
          <p className="text-[12.5px] font-semibold text-foreground">
            {days[0].toLocaleDateString("en-US", { month: "short", day: "numeric" })} - {days[6].toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </p>
          <span className="flex gap-1">
            <button aria-label="Previous week" onClick={() => setWeekStart(addDays(weekStart, -7))} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
              <HugeiconsIcon icon={PreviousIcon} size={15} strokeWidth={2} />
            </button>
            <button aria-label="Next week" onClick={() => setWeekStart(addDays(weekStart, 7))} className="rounded-md p-1 text-muted-foreground transition-all hover:bg-muted hover:text-foreground active:scale-90">
              <HugeiconsIcon icon={NextIcon} size={15} strokeWidth={2} />
            </button>
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const key = d.toDateString();
            const isSel = sel === key;
            return (
              <button
                key={key}
                onClick={() => setSel(key)}
                className={`relative flex flex-col items-center rounded-lg py-1.5 transition-all active:scale-95 ${isSel ? "" : "hover:bg-muted"}`}
              >
                {isSel && <motion.span layoutId="week-pill" transition={{ duration: 0.2, ease: EASE_OUT }} className="absolute inset-0 rounded-lg bg-primary" />}
                <span className={`relative z-10 text-[10px] font-medium ${isSel ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{DOW[d.getDay()]}</span>
                <span className={`relative z-10 text-[13px] font-semibold ${isSel ? "text-primary-foreground" : "text-foreground"}`}>{d.getDate()}</span>
                {key === today && <span className={`relative z-10 mt-0.5 h-1 w-1 rounded-full ${isSel ? "bg-primary-foreground" : "bg-primary"}`} />}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-muted px-3 py-2 text-[12px] text-muted-foreground">
          <HugeiconsIcon icon={Calendar01Icon} size={13} />
          Selected: <b className="font-semibold text-foreground">{new Date(sel).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</b>
        </p>
      </div>
    </Stage>
  );
}

/* 8 ----------------------------------------------------------------- */
/* AlphaIndexRail: A-Z rail jumps the contact list to a letter          */

const NAMES = [
  "Ada Lovelace", "Alan Turing", "Anita Borg", "Barbara Liskov", "Bjarne Stroustrup",
  "Dennis Ritchie", "Donald Knuth", "Edsger Dijkstra", "Frances Allen", "Grace Hopper",
  "James Gosling", "Katherine Johnson", "Ken Thompson", "Linus Torvalds", "Margaret Hamilton",
  "Radia Perlman", "Tim Berners-Lee", "Vint Cerf",
];

export function AlphaIndexRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [last, setLast] = useState("");
  const letters = Array.from(new Set(NAMES.map((n) => n[0]))).sort();
  const jump = (l: string) => {
    setLast(l);
    const el = ref.current;
    const sec = el?.querySelector(`[data-letter="${l}"]`) as HTMLElement | null;
    if (el && sec) el.scrollTo({ top: sec.offsetTop - 8, behavior: "smooth" });
  };
  return (
    <Stage hint="Tap a letter to glide the list to that group.">
      <div className="flex h-full max-h-[300px] w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div ref={ref} className="flex-1 overflow-y-auto px-3 py-2">
          {letters.map((l) => (
            <div key={l} data-letter={l}>
              <p className="sticky top-0 bg-card/95 py-1 text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground backdrop-blur">{l}</p>
              {NAMES.filter((n) => n[0] === l).map((n) => (
                <p key={n} className="flex items-center gap-2 border-b border-border/60 py-2 text-[12.5px] text-foreground last:border-0">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground">{n.split(" ").map((w) => w[0]).join("")}</span>
                  {n}
                </p>
              ))}
            </div>
          ))}
        </div>
        <nav aria-label="Jump to letter" className="flex w-7 flex-none flex-col items-center justify-center gap-0.5 border-l border-border">
          {letters.map((l) => (
            <button
              key={l}
              onClick={() => jump(l)}
              className={`rounded px-1 text-[10px] font-semibold transition-all active:scale-125 ${last === l ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              {l}
            </button>
          ))}
        </nav>
      </div>
    </Stage>
  );
}
