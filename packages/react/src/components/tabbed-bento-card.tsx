"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoSpark, bentoImg, BentoTickIcon } from "./bento-shared";

export interface TabbedBentoTab {
  id: string;
  label: string;
}

export interface TabbedBentoStat {
  value: string;
  label: string;
}

export interface TabbedBentoCardProps extends React.ComponentPropsWithoutRef<"section"> {
  tabs?: TabbedBentoTab[];
  /** Controlled active tab id. */
  activeTab?: string;
  defaultTab?: string;
  onTabChange?: (id: string) => void;
  /** Preview tab images. */
  images?: { src: string; alt?: string }[];
  previewCaption?: string;
  /** Stats tab tiles and sparkline. */
  stats?: TabbedBentoStat[];
  points?: number[];
  /** Activity tab lines. */
  activity?: string[];
}

const DEFAULT_TABS: TabbedBentoTab[] = [
  { id: "preview", label: "Preview" },
  { id: "stats", label: "Stats" },
  { id: "activity", label: "Activity" },
];

/** One bento tile whose tabs swap the content inside it with a sliding pill. */
const TabbedBentoCard = React.forwardRef<HTMLElement, TabbedBentoCardProps>(
  (
    {
      tabs = DEFAULT_TABS,
      activeTab,
      defaultTab = "preview",
      onTabChange,
      images = ["goat-lake", "goat-dunes", "goat-forest", "goat-coast", "goat-valley", "goat-peak"].map((s) => ({ src: bentoImg(s, 160, 120), alt: "" })),
      previewCaption = "MasonryGallery - six photos, captions on hover.",
      stats = [
        { value: "618", label: "blocks" },
        { value: "4.9", label: "rating" },
        { value: "12k", label: "copies" },
      ],
      points = [4, 6, 5, 8, 7, 10, 9, 12],
      activity = ["Diya copied PolaroidFanGallery", "Aarav starred the marquee pack", "Kiran pasted a bento into prod"],
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultTab);
    const tab = activeTab ?? inner;
    const setTab = (id: string) => {
      if (activeTab === undefined) setInner(id);
      onTabChange?.(id);
    };
    const pane = {
      initial: { opacity: 0, y: reduce ? 0 : 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: reduce ? 0 : -8 },
      transition: { duration: 0.18 },
    } as const;
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Tabbed bento card" {...props}>
        <div className={cn(BENTO_TILE, "mx-auto max-w-md overflow-hidden")}>
          <div className="flex gap-1 border-b border-border p-2" role="tablist" aria-label="Card views">
            {tabs.map((td) => (
              <button
                key={td.id}
                role="tab"
                aria-selected={tab === td.id}
                onClick={() => setTab(td.id)}
                className={cn(
                  "relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors",
                  tab === td.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab === td.id && (
                  <motion.span layoutId="bf-tab-pill" className="absolute inset-0 rounded-md bg-muted" transition={reduce ? { duration: 0 } : BENTO_SPRING} />
                )}
                <span className="relative z-10">{td.label}</span>
              </button>
            ))}
          </div>
          <div className="relative h-48 p-4">
            <AnimatePresence mode="wait" initial={false}>
              {tab === "preview" && (
                <motion.div key="preview" {...pane}>
                  <div className="grid grid-cols-3 gap-2">
                    {images.map((im, i) => (
                      <img key={i} src={im.src} alt={im.alt ?? ""} className="h-14 w-full rounded-[4px] object-cover" draggable={false} />
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">{previewCaption}</p>
                </motion.div>
              )}
              {tab === "stats" && (
                <motion.div key="stats" {...pane}>
                  <div className="grid grid-cols-3 gap-3">
                    {stats.map((s) => (
                      <div key={s.label} className="rounded-md border border-border bg-muted/50 p-3 text-center">
                        <div className="text-lg font-bold text-foreground">{s.value}</div>
                        <div className="text-[10px] text-muted-foreground">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <BentoSpark points={points} className="mt-4 h-10 w-full text-primary" />
                </motion.div>
              )}
              {tab === "activity" && (
                <motion.div key="activity" {...pane}>
                  <ul className="space-y-2.5">
                    {activity.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <BentoTickIcon size={11} />
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    );
  }
);
TabbedBentoCard.displayName = "TabbedBentoCard";

export { TabbedBentoCard };
