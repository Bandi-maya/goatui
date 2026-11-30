"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoArrowRightIcon } from "./bento-shared";

export interface MockupBentoRow {
  name: string;
  meta: string;
  /** e.g. "New" renders a primary chip; anything else is muted. */
  chip?: string;
}

export interface MockupBentoLogEntry {
  version: string;
  text: string;
  when: string;
}

export interface MockupBentoShortcut {
  label: string;
  keys: string;
}

export interface MockupBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  windowUrl?: string;
  catalogTitle?: string;
  catalogCount?: string;
  rows?: MockupBentoRow[];
  ctaLabel?: string;
  updatedLabel?: string;
  log?: MockupBentoLogEntry[];
  logLinkLabel?: string;
  shortcuts?: MockupBentoShortcut[];
  weekBars?: number[];
  weekDays?: string[];
  weekTotal?: string;
  weekCaption?: string;
}

const DEFAULT_ROWS: MockupBentoRow[] = [
  { name: "KenBurnsCarousel", meta: "Carousel", chip: "New" },
  { name: "PeekCarousel", meta: "Carousel", chip: "Stable" },
  { name: "LiveFeedMarquee", meta: "Marquee", chip: "New" },
  { name: "MasonryGallery", meta: "Gallery", chip: "Stable" },
];

const DEFAULT_LOG: MockupBentoLogEntry[] = [
  { version: "0.9.2", text: "Marquee drag inertia fixed", when: "2d" },
  { version: "0.9.1", text: "Gallery lightbox keeps focus", when: "6d" },
  { version: "0.9.0", text: "Bento grid family lands", when: "1w" },
];

const DEFAULT_SHORTCUTS: MockupBentoShortcut[] = [
  { label: "Copy source", keys: "C" },
  { label: "Toggle theme", keys: "T" },
  { label: "Search catalog", keys: "/" },
];

/** Mockup bento: a mini library page window plus changelog, shortcuts and a weekly bars tile. */
const MockupBento = React.forwardRef<HTMLElement, MockupBentoProps>(
  (
    {
      windowUrl = "goatui.vercel.app/catalog",
      catalogTitle = "Media",
      catalogCount = "24 components",
      rows = DEFAULT_ROWS,
      ctaLabel = "Copy code",
      updatedLabel = "Updated today",
      log = DEFAULT_LOG,
      logLinkLabel = "All changes",
      shortcuts = DEFAULT_SHORTCUTS,
      weekBars = [42, 68, 35, 80, 58, 22, 18],
      weekDays = ["M", "T", "W", "T", "F", "S", "S"],
      weekTotal = "312",
      weekCaption = "Peak Thursday, right after the marquee drop.",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} className={cn("w-full max-w-3xl", className)} aria-label="Library preview bento" {...props}>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <div className={cn(BENTO_TILE, "col-span-2 overflow-hidden sm:row-span-2")}>
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <span className="ml-1 flex-1 truncate rounded-sm bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">{windowUrl}</span>
            </div>
            <div className="p-3 sm:p-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-bold text-foreground">{catalogTitle}</h3>
                <span className="text-[10px] text-muted-foreground">{catalogCount}</span>
              </div>
              <div className="mt-2.5 border-y border-border">
                {rows.map((r, i) => (
                  <div key={r.name} className={cn("flex items-center justify-between py-1.5", i > 0 && "border-t border-border")}>
                    <div className="min-w-0">
                      <span className="block truncate font-mono text-[11px] font-semibold text-foreground">{r.name}</span>
                      <span className="text-[9px] uppercase tracking-wide text-muted-foreground">{r.meta}</span>
                    </div>
                    <span
                      className={cn(
                        "ml-2 shrink-0 rounded-sm border px-1.5 py-0.5 text-[9px] font-semibold",
                        r.chip === "New" ? "border-primary/40 bg-primary/5 text-primary" : "border-border bg-muted text-muted-foreground"
                      )}
                    >
                      {r.chip}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="rounded-md bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">{ctaLabel}</span>
                <span className="text-[10px] text-muted-foreground">{updatedLabel}</span>
              </div>
            </div>
          </div>
          <div className={cn(BENTO_TILE, "col-span-2 p-3.5 sm:col-span-2 sm:p-4")}>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground">Changelog</h3>
              <span className="flex items-center gap-0.5 text-[10px] font-semibold text-primary">
                {logLinkLabel}
                <BentoArrowRightIcon size={11} />
              </span>
            </div>
            <ul className="mt-1.5">
              {log.map((e, i) => (
                <li key={e.version} className={cn("flex items-baseline gap-2 py-1.5", i > 0 && "border-t border-border")}>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{e.version}</span>
                  <span className="min-w-0 flex-1 truncate text-[11px] text-foreground">{e.text}</span>
                  <span className="shrink-0 text-[9px] text-muted-foreground">{e.when}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(BENTO_TILE, "p-3.5 sm:p-4")}>
            <h3 className="text-xs font-bold text-foreground">Shortcuts</h3>
            <ul className="mt-1.5">
              {shortcuts.map((s, i) => (
                <li key={s.label} className={cn("flex items-center justify-between py-1", i > 0 && "border-t border-border")}>
                  <span className="text-[11px] text-foreground">{s.label}</span>
                  <kbd className="rounded-sm border border-border bg-muted px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">{s.keys}</kbd>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(BENTO_TILE, "p-3.5 sm:p-4")}>
            <div className="flex items-baseline justify-between">
              <h3 className="text-xs font-bold text-foreground">Copies this week</h3>
              <span className="text-xs font-bold text-foreground">{weekTotal}</span>
            </div>
            <div aria-hidden className="mt-2 flex h-12 items-end gap-1">
              {weekBars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-sm bg-primary/70"
                  initial={reduce ? { height: `${h}%` } : { height: "8%" }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={reduce ? { duration: 0 } : { ...BENTO_SPRING, delay: i * 0.05 }}
                />
              ))}
            </div>
            <div aria-hidden className="mt-1 flex gap-1">
              {weekDays.map((d, i) => (
                <span key={i} className="flex-1 text-center text-[8px] text-muted-foreground">{d}</span>
              ))}
            </div>
            <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">{weekCaption}</p>
          </div>
        </div>
      </section>
    );
  }
);
MockupBento.displayName = "MockupBento";

export { MockupBento };
