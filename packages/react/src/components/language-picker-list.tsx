"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, SearchIcon } from "../lib/icons";
import { Input } from "./input";

export interface LanguageOption {
  id: string;
  nativeName: string;
  englishName: string;
}

export interface LanguagePickerListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  languages?: LanguageOption[];
  value?: string;
  defaultValue?: string;
  onSelect?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_LANGUAGES: LanguageOption[] = [
  { id: "en", nativeName: "English", englishName: "English" },
  { id: "hi", nativeName: "हिन्दी", englishName: "Hindi" },
  { id: "te", nativeName: "తెలుగు", englishName: "Telugu" },
  { id: "ta", nativeName: "தமிழ்", englishName: "Tamil" },
  { id: "es", nativeName: "Español", englishName: "Spanish" },
  { id: "de", nativeName: "Deutsch", englishName: "German" },
  { id: "ja", nativeName: "日本語", englishName: "Japanese" },
];

const LanguagePickerList = React.forwardRef<HTMLDivElement, LanguagePickerListProps>(
  ({ languages = DEFAULT_LANGUAGES, value, defaultValue = "en", onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [query, setQuery] = React.useState("");
    const [internal, setInternal] = React.useState(defaultValue);
    const active = value ?? internal;
    const q = query.trim().toLowerCase();
    const matches = languages.filter((l) => !q || l.nativeName.toLowerCase().includes(q) || l.englishName.toLowerCase().includes(q));

    return (
      <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="border-b border-border p-3">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search languages"
              aria-label="Search languages"
              className="pl-9"
            />
          </div>
        </div>
        <ul role="listbox" aria-label="Languages" className="max-h-64 overflow-y-auto p-1.5">
          {matches.map((l) => {
            const isActive = l.id === active;
            return (
              <motion.li key={l.id} layout={!reduce} transition={reduce ? { duration: 0 } : SPRING}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => { setInternal(l.id); onSelect?.(l.id); }}
                  className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left", isActive ? "bg-primary/[0.06]" : "hover:bg-muted/50")}
                >
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate text-sm", isActive ? "font-semibold" : "font-medium")}>{l.nativeName}</span>
                    {l.nativeName !== l.englishName ? <span className="block text-[11px] text-muted-foreground">{l.englishName}</span> : null}
                  </span>
                  {isActive ? <CheckIcon className="h-4 w-4 shrink-0 text-primary" /> : null}
                </button>
              </motion.li>
            );
          })}
          {!matches.length ? (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">No languages match &#8220;{query}&#8221;.</li>
          ) : null}
        </ul>
      </div>
    );
  }
);
LanguagePickerList.displayName = "LanguagePickerList";

export { LanguagePickerList };
