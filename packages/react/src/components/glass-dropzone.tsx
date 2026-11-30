"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassDropzoneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Called with accepted files after a drop or browse. */
  onFiles?: (files: File[]) => void;
  /** Same as the input accept attribute, such as "image/*,.pdf". */
  accept?: string;
  multiple?: boolean;
  /** Reject files larger than this many bytes. */
  maxSize?: number;
  title?: string;
  hint?: string;
  disabled?: boolean;
}

const fits = (f: File, accept?: string) => {
  if (!accept) return true;
  return accept.split(",").map((a) => a.trim().toLowerCase()).filter(Boolean).some((a) =>
    a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : a.endsWith("/*") ? f.type.toLowerCase().startsWith(a.slice(0, -1)) : f.type.toLowerCase() === a
  );
};

/** The one upload surface: drop files or browse, on a glass lens. Rejected files are listed with a reason. Real file input, so keyboard works. */
export function GlassDropzone({ onFiles, accept, multiple = true, maxSize, title = "Drop files here or browse", hint, disabled, className, ...props }: GlassDropzoneProps) {
  const [over, setOver] = React.useState(false);
  const [names, setNames] = React.useState<string[]>([]);
  const [errors, setErrors] = React.useState<string[]>([]);
  const take = (list: FileList | null) => {
    const all = Array.from(list ?? []);
    const ok: File[] = [], bad: string[] = [];
    for (const f of (multiple ? all : all.slice(0, 1))) {
      if (!fits(f, accept)) bad.push(`${f.name}: type not allowed`);
      else if (maxSize !== undefined && f.size > maxSize) bad.push(`${f.name}: too large`);
      else ok.push(f);
    }
    setErrors(bad);
    setNames(ok.map((f) => f.name));
    if (ok.length) onFiles?.(ok);
  };
  return (
    <GlassSurface radius={20} className={cn(disabled && "opacity-50", className)} {...props}>
      <label
        className={cn("relative flex min-h-40 cursor-pointer flex-col items-center justify-center gap-1 rounded-[20px] border-2 border-dashed px-4 py-6 text-center focus-within:ring-2 focus-within:ring-white/80", over ? "border-white" : "border-white/30", disabled && "cursor-not-allowed")}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); if (!disabled) take(e.dataTransfer.files); }}
      >
        <input type="file" accept={accept} multiple={multiple} disabled={disabled} className="absolute inset-0 size-full cursor-pointer opacity-0" onChange={(e) => take(e.target.files)} />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-7"><path d="M12 16V6m0 0-4 4m4-4 4 4M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" /></svg>
        <strong className="text-sm">{title}</strong>
        {hint && <span className="text-xs text-white/60">{hint}</span>}
        {names.length > 0 && (
          <ul aria-live="polite" className="m-0 mt-1 list-none p-0 text-xs text-white/80">
            {names.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
        {errors.length > 0 && (
          <ul role="alert" className="m-0 mt-1 list-none p-0 text-xs text-destructive">
            {errors.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
      </label>
    </GlassSurface>
  );
}
