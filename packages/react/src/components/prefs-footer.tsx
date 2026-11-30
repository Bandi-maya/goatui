"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  FooterLinkCols,
  IconCheck,
  IconChevronDown,
  IconGlobe,
  IconMonitor,
  IconMoon,
  IconSun,
  useMotionOk,
  type FooterColumn,
} from "../lib/sections";
import { cn } from "../lib/utils";

const THEME_ICONS = [IconMonitor, IconSun, IconMoon];

export interface PrefsFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  columns?: FooterColumn[];
  statusText?: string;
  /** Theme option labels, e.g. ["System", "Light", "Dark"]. */
  themes?: string[];
  languages?: string[];
  theme?: number;
  defaultTheme?: number;
  onThemeChange?: (index: number) => void;
  language?: number;
  defaultLanguage?: number;
  onLanguageChange?: (index: number) => void;
}

/** Preferences footer: theme radiogroup with a sliding pill and a language listbox. */
const PrefsFooter = React.forwardRef<HTMLElement, PrefsFooterProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      columns = [],
      statusText,
      themes = ["System", "Light", "Dark"],
      languages = ["English"],
      theme,
      defaultTheme = 0,
      onThemeChange,
      language,
      defaultLanguage = 0,
      onLanguageChange,
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const [innerT, setInnerT] = React.useState(defaultTheme);
    const [innerL, setInnerL] = React.useState(defaultLanguage);
    const t = theme ?? innerT;
    const l = language ?? innerL;
    const [open, setOpen] = React.useState(false);
    const [hi, setHi] = React.useState(l);
    const uid = React.useId();
    const setTheme = (i: number) => {
      if (theme === undefined) setInnerT(i);
      onThemeChange?.(i);
    };
    const setLang = (i: number) => {
      if (language === undefined) setInnerL(i);
      onLanguageChange?.(i);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <FooterLinkCols columns={columns} />
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border pt-6">
            {statusText && (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                {statusText}
              </p>
            )}
            <div
              className="ml-auto flex items-center gap-1 rounded-full border border-border bg-secondary p-1"
              role="radiogroup"
              aria-label="Theme"
              onKeyDown={(e) => {
                const n = themes.length;
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setTheme((t + 1) % n);
                }
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setTheme((t + n - 1) % n);
                }
              }}
            >
              {themes.map((label, i) => {
                const I = THEME_ICONS[i % THEME_ICONS.length];
                return (
                  <button
                    key={label}
                    role="radio"
                    type="button"
                    aria-checked={t === i}
                    aria-label={label}
                    tabIndex={t === i ? 0 : -1}
                    onClick={() => setTheme(i)}
                    className="relative grid h-11 w-11 place-items-center rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {t === i && <motion.span layoutId="prefs-theme-pill" transition={{ type: "spring", stiffness: 620, damping: 34 }} className="absolute inset-0 rounded-full bg-card shadow-sm" />}
                    <I size={16} className="relative z-10" />
                  </button>
                );
              })}
            </div>
            <div className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => {
                  setOpen((o) => !o);
                  setHi(l);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" && !open) {
                    e.preventDefault();
                    setOpen(true);
                    setHi(l);
                  }
                }}
                className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <IconGlobe size={16} className="text-muted-foreground" />
                {languages[l]}
                <IconChevronDown size={14} className="text-muted-foreground" />
              </button>
              {open && (
                <motion.ul
                  role="listbox"
                  tabIndex={-1}
                  aria-label="Language"
                  aria-activedescendant={`${uid}-lg-${hi}`}
                  ref={(el) => el?.focus()}
                  initial={{ opacity: 0, y: ok ? 12 : 0, scale: ok ? 0.96 : 1 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full right-0 z-10 mb-2 min-w-40 rounded-xl border border-border bg-card p-1.5 shadow-lg outline-none"
                  onKeyDown={(e) => {
                    const n = languages.length;
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setHi((hi + 1) % n);
                    }
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setHi((hi + n - 1) % n);
                    }
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLang(hi);
                      setOpen(false);
                    }
                    if (e.key === "Escape") setOpen(false);
                  }}
                  onBlur={() => setOpen(false)}
                >
                  {languages.map((name, i) => (
                    <li
                      key={name}
                      id={`${uid}-lg-${i}`}
                      role="option"
                      aria-selected={l === i}
                      onMouseEnter={() => setHi(i)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setLang(i);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex min-h-11 cursor-default items-center justify-between gap-2 rounded-lg px-3 text-sm",
                        hi === i ? "bg-secondary text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {name}
                      {l === i && <IconCheck size={14} />}
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
PrefsFooter.displayName = "PrefsFooter";

export { PrefsFooter };
