"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface ContentsChapter {
  title: string;
  pages: string;
}

export interface ContentsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  chapters?: ContentsChapter[];
  /** Chapters already read. */
  read?: number;
  title?: string;
  subtitle?: string;
  onChange?: (read: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_CHAPTERS: ContentsChapter[] = [
  { title: "The Harbour", pages: "1 to 24" },
  { title: "Salt Road", pages: "25 to 51" },
  { title: "Quiet Tide", pages: "52 to 80" },
  { title: "Lamp Room", pages: "81 to 112" },
  { title: "Open Water", pages: "113 to 140" },
];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const Contents = React.forwardRef<HTMLDivElement, ContentsProps>(
  ({ className, chapters = DEFAULT_CHAPTERS, read: r0 = 2, title = "Contents", subtitle = "Progress", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [read, setRead] = React.useState(r0);

    const mark = (i: number) => {
      const next = read === i + 1 ? i : i + 1;
      setRead(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{subtitle}</p>
          </div>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
            {read} / {chapters.length}
          </span>
        </div>

        <div className="relative mt-2 h-0.5 bg-border">
          <motion.div
            className="absolute inset-y-0 left-0 bg-foreground"
            initial={false}
            animate={{ width: `${(read / chapters.length) * 100}%` }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE_OUT }}
          />
        </div>

        <ul className="divide-y divide-dashed divide-border">
          {chapters.map((c, i) => {
            const done = i < read;
            const next = i === read;
            return (
              <li key={c.title}>
                <button
                  type="button"
                  aria-pressed={done}
                  aria-label={`${c.title}, ${done ? "read" : "unread"}`}
                  onClick={() => mark(i)}
                  className="flex w-full items-center gap-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="w-5 shrink-0 font-serif text-sm text-muted-foreground">{ROMAN[i] ?? i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={clsx("block truncate font-serif text-base transition-colors duration-150", done ? "text-muted-foreground" : "text-foreground")}>{c.title}</span>
                    <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{next ? "Up next" : `p. ${c.pages}`}</span>
                  </span>
                  <span
                    className={clsx(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150",
                      done ? "border-foreground bg-foreground text-background" : "border-border text-transparent"
                    )}
                  >
                    <HugeiconsIcon icon={Tick01Icon} size={12} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
Contents.displayName = "Contents";

export { Contents };
export default Contents;
