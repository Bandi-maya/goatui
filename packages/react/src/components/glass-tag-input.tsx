"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassTagInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  hint?: string;
  /** Max tags. Further adds are ignored. */
  max?: number;
}

/** Tag input on a glass lens. Enter or comma adds, Backspace on an empty field removes the last tag. */
export function GlassTagInput({ label, value, defaultValue = [], onValueChange, placeholder = "Add a tag...", hint, max, className, ...props }: GlassTagInputProps) {
  const [tags, setTags] = useControllable<string[]>(value, defaultValue, onValueChange);
  const [text, setText] = React.useState("");
  const id = React.useId();
  const add = () => {
    const v = text.trim();
    setText("");
    if (!v || tags.includes(v) || (max !== undefined && tags.length >= max)) return;
    setTags([...tags, v]);
  };
  return (
    <div className={cn("w-full", className)} {...props}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium">{label}</label>
      <GlassSurface radius={13}>
        <div className="flex flex-wrap items-center gap-1.5 p-1.5">
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 py-0.5 pl-3 text-sm">
              {t}
              <button type="button" aria-label={"Remove tag " + t} onClick={() => setTags(tags.filter((x) => x !== t))} className={cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus)} style={{ margin: "-0.6rem -0.2rem -0.6rem -0.4rem" }}>
                <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="size-2.5"><path d="M2 2l6 6M8 2 2 8" /></svg>
              </button>
            </span>
          ))}
          <input
            id={id}
            value={text}
            placeholder={tags.length ? "" : placeholder}
            aria-describedby={hint ? id + "-hint" : undefined}
            onChange={(e) => (e.target.value.endsWith(",") ? (setText(e.target.value.slice(0, -1)), setTimeout(add, 0)) : setText(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); add(); }
              else if (e.key === "Backspace" && !text && tags.length) setTags(tags.slice(0, -1));
            }}
            className="min-h-11 min-w-24 flex-1 bg-transparent px-2 text-sm text-white placeholder:text-white/45 focus-visible:outline-none"
          />
        </div>
      </GlassSurface>
      {hint && <p id={id + "-hint"} className="mt-1.5 text-xs text-white/60">{hint}</p>}
    </div>
  );
}
