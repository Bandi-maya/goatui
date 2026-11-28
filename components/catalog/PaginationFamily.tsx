"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  CheckmarkCircle02Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const spring = { type: "spring", stiffness: 500, damping: 35 } as const;

const pageBtn =
  "flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-[13px] font-medium transition-all active:scale-95";
const arrowBtn =
  "flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-all hover:bg-muted active:scale-95 disabled:opacity-40 disabled:pointer-events-none";

function pageList(page: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  if (page > 3) out.push("…");
  for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i++) out.push(i);
  if (page < total - 2) out.push("…");
  out.push(total);
  return out;
}

/* 1 ----------------------------------------------------------------- */
/* PagerClassic: numbered pages with ellipsis and sliding highlight     */

export function PagerClassic() {
  const total = 12;
  const [page, setPage] = useState(1);
  return (
    <div className="flex h-[260px] w-full flex-col items-center justify-center gap-5 rounded-xl border border-border bg-background p-4">
      <div className="flex items-center gap-1">
        <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronLeftIcon} size={15} strokeWidth={2} />
        </button>
        {pageList(page, total).map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className="px-1 text-sm text-muted-foreground">…</span>
          ) : (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`${pageBtn} relative ${page === p ? "text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              {page === p && <motion.span layoutId="pg1" transition={spring} className="absolute inset-0 rounded-lg bg-primary" />}
              <span className="relative z-10">{p}</span>
            </button>
          )
        )}
        <button aria-label="Next page" disabled={page === total} onClick={() => setPage(page + 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronRightIcon} size={15} strokeWidth={2} />
        </button>
      </div>
      <p className="text-xs text-muted-foreground">Page {page} of {total}</p>
    </div>
  );
}

/* 2 ----------------------------------------------------------------- */
/* PagerPill: capsule bar, sliding pill, counts on the edges            */

export function PagerPill() {
  const total = 6;
  const [page, setPage] = useState(2);
  return (
    <div className="flex h-[240px] w-full flex-col items-center justify-center gap-5 rounded-xl border border-border bg-background p-4">
      <div className="flex items-center gap-3">
        <span className="whitespace-nowrap text-xs text-muted-foreground">{page} / {total}</span>
        <div className="flex items-center gap-0.5 rounded-full border border-border bg-card p-1 shadow-sm">
          {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`relative flex h-8 w-8 items-center justify-center rounded-full text-[12.5px] font-medium transition-colors ${page === p ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {page === p && <motion.span layoutId="pg2" transition={spring} className="absolute inset-0 rounded-full bg-primary shadow" />}
              <span className="relative z-10">{p}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Capsule pager with a sliding pill.</p>
    </div>
  );
}

/* 3 ----------------------------------------------------------------- */
/* PagerCompact: fraction plus a jump-to-page input                     */

export function PagerCompact() {
  const total = 24;
  const [page, setPage] = useState(7);
  const [jump, setJump] = useState("");
  const go = () => {
    const n = parseInt(jump, 10);
    if (!Number.isNaN(n)) setPage(Math.min(total, Math.max(1, n)));
    setJump("");
  };
  return (
    <div className="flex h-[240px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-background p-4">
      <div className="flex items-center gap-2.5">
        <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronLeftIcon} size={15} strokeWidth={2} />
        </button>
        <span className="min-w-16 text-center text-sm font-semibold text-foreground">{page} <span className="font-normal text-muted-foreground">/ {total}</span></span>
        <button aria-label="Next page" disabled={page === total} onClick={() => setPage(page + 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronRightIcon} size={15} strokeWidth={2} />
        </button>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        Go to
        <input
          value={jump}
          onChange={(e) => setJump(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => e.key === "Enter" && go()}
          placeholder="page"
          className="h-8 w-16 rounded-lg border border-input bg-background px-2 text-center text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40"
        />
        <button onClick={go} className="h-8 rounded-lg bg-primary px-2.5 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95">Jump</button>
      </div>
    </div>
  );
}

/* 4 ----------------------------------------------------------------- */
/* PagerDots: carousel dots with spring and arrows                      */

export function PagerDots() {
  const total = 5;
  const [page, setPage] = useState(0);
  return (
    <div className="flex h-[260px] w-full flex-col items-center justify-center gap-5 rounded-xl border border-border bg-background p-4">
      <div className="relative h-24 w-full max-w-[280px] overflow-hidden rounded-xl border border-border bg-card">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <span className="text-2xl font-bold text-foreground">Slide {page + 1}</span>
            <span className="text-xs text-muted-foreground">of {total}</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <button aria-label="Previous slide" disabled={page === 0} onClick={() => setPage(page - 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronLeftIcon} size={15} strokeWidth={2} />
        </button>
        <div className="flex items-center gap-1.5">
          {Array.from({ length: total }, (_, i) => (
            <button key={i} aria-label={`Slide ${i + 1}`} onClick={() => setPage(i)} className="p-0.5">
              <motion.span
                animate={{ width: page === i ? 20 : 6, opacity: page === i ? 1 : 0.4 }}
                transition={spring}
                className="block h-1.5 rounded-full bg-primary"
              />
            </button>
          ))}
        </div>
        <button aria-label="Next slide" disabled={page === total - 1} onClick={() => setPage(page + 1)} className={arrowBtn}>
          <HugeiconsIcon icon={ChevronRightIcon} size={15} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

/* 5 ----------------------------------------------------------------- */
/* PagerLoadMore: growing list with progress and a loading state        */

const ROWS = Array.from({ length: 24 }, (_, i) => `Component ${i + 1}`);

export function PagerLoadMore() {
  const step = 6;
  const [shown, setShown] = useState(step);
  const [loading, setLoading] = useState(false);
  const more = shown < ROWS.length;
  const load = () => {
    setLoading(true);
    setTimeout(() => { setShown((s) => Math.min(ROWS.length, s + step)); setLoading(false); }, 500);
  };
  return (
    <div className="flex h-[320px] w-full max-w-[300px] flex-col rounded-xl border border-border bg-card p-3 text-foreground shadow-sm">
      <div className="flex-1 space-y-1 overflow-y-auto pr-0.5">
        {ROWS.slice(0, shown).map((r, i) => (
          <motion.div
            key={r}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex h-9 items-center justify-between rounded-lg border border-border bg-background px-2.5 text-[12.5px]"
          >
            {r}
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-primary" />
          </motion.div>
        ))}
      </div>
      <div className="mt-2.5">
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${(shown / ROWS.length) * 100}%` }} transition={{ duration: 0.3, ease: EASE_OUT }} className="h-full rounded-full bg-primary" />
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[11px] text-muted-foreground">{shown} of {ROWS.length}</span>
          {more ? (
            <button onClick={load} disabled={loading} className="flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-60">
              {loading && <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}><HugeiconsIcon icon={Loading03Icon} size={13} strokeWidth={2} /></motion.span>}
              {loading ? "Loading" : "Load more"}
            </button>
          ) : (
            <span className="text-[11px] font-medium text-muted-foreground">All loaded</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* 6 ----------------------------------------------------------------- */
/* PagerCursor: range label plus rows-per-page select                   */

export function PagerCursor() {
  const total = 96;
  const [size, setSize] = useState(10);
  const [page, setPage] = useState(1);
  const [sel, setSel] = useState(false);
  const pages = Math.ceil(total / size);
  const from = (page - 1) * size + 1;
  const to = Math.min(total, page * size);
  const sizes = [10, 20, 50];
  return (
    <div className="flex h-[240px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-background p-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-[13px] text-muted-foreground">
        <span>Showing <b className="font-semibold text-foreground">{from}–{to}</b> of <b className="font-semibold text-foreground">{total}</b></span>
        <div className="relative">
          <button
            onClick={() => setSel(!sel)}
            className="flex h-8 items-center gap-1 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground transition-all hover:bg-muted active:scale-95"
          >
            {size} / page <HugeiconsIcon icon={ArrowDown01Icon} size={13} strokeWidth={2} />
          </button>
          <AnimatePresence>
            {sel && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -4 }}
                transition={{ duration: 0.15, ease: EASE_OUT }}
                style={{ transformOrigin: "50% 0%" }}
                className="absolute left-0 top-full z-30 mt-1 w-full overflow-hidden rounded-lg border border-border bg-popover shadow-lg"
              >
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSize(s); setPage(1); setSel(false); }}
                    className={`flex w-full items-center justify-between px-2.5 py-1.5 text-xs transition-colors hover:bg-muted ${s === size ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                  >
                    {s} {s === size && <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} className="text-primary" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-1">
          <button aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className={arrowBtn}>
            <HugeiconsIcon icon={ChevronLeftIcon} size={15} strokeWidth={2} />
          </button>
          <button aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)} className={arrowBtn}>
            <HugeiconsIcon icon={ChevronRightIcon} size={15} strokeWidth={2} />
          </button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Changing page size resets to page 1.</p>
    </div>
  );
}

/* 7 ----------------------------------------------------------------- */
/* PagerKeyboard: arrow-key paging with visible key hints               */

export function PagerKeyboard() {
  const total = 8;
  const [page, setPage] = useState(1);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setPage((p) => Math.max(1, p - 1));
      if (e.key === "ArrowRight") setPage((p) => Math.min(total, p + 1));
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);
  return (
    <div className="flex h-[240px] w-full flex-col items-center justify-center gap-4 rounded-xl border border-border bg-background p-4">
      <div className="flex items-center gap-2">
        <kbd className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-xs text-muted-foreground shadow-sm">←</kbd>
        <div className="flex h-10 min-w-28 items-center justify-center rounded-xl border border-border bg-card px-4 shadow-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={page}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="text-sm font-bold text-foreground"
            >
              Page {page}
            </motion.span>
          </AnimatePresence>
        </div>
        <kbd className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-xs text-muted-foreground shadow-sm">→</kbd>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1 w-5 rounded-full transition-colors ${i + 1 === page ? "bg-primary" : "bg-muted"}`} />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Focus this page and use the arrow keys.</p>
    </div>
  );
}
