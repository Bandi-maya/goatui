"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassAccordionItem { id: string; title: React.ReactNode; content: React.ReactNode }

export interface GlassAccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  items: readonly GlassAccordionItem[];
  /** "single" keeps one panel open. Default "single". */
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (open: string[]) => void;
}

/** Accordion (also fits FAQ lists) on a glass lens. Header buttons use aria-expanded and aria-controls. */
export function GlassAccordion({ items, type = "single", value, defaultValue = [], onValueChange, className, ...props }: GlassAccordionProps) {
  const [open, setOpen] = useControllable<string[]>(value, defaultValue, onValueChange);
  const uid = React.useId();
  const toggle = (id: string) => {
    if (open.includes(id)) setOpen(open.filter((x) => x !== id));
    else setOpen(type === "single" ? [id] : [...open, id]);
  };
  return (
    <GlassSurface radius={18} className={cn("p-1.5", className)} {...props}>
      {items.map((it, i) => {
        const is = open.includes(it.id);
        return (
          <div key={it.id} className={cn(i > 0 && "border-t border-white/10")}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={is}
                aria-controls={uid + it.id}
                id={uid + it.id + "-h"}
                onClick={() => toggle(it.id)}
                className={cn("flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm font-medium", glassFocus)}
              >
                {it.title}
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("size-3 shrink-0 transition-transform motion-reduce:transition-none", is && "rotate-180")}><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
              </button>
            </h3>
            <div id={uid + it.id} role="region" aria-labelledby={uid + it.id + "-h"} hidden={!is} className="px-3 pb-3 text-sm text-white/70">
              {it.content}
            </div>
          </div>
        );
      })}
    </GlassSurface>
  );
}
