"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";
import { useControllable } from "../lib/use-controllable";

export interface DocVersion { id: string; label: string; /** "latest", "lts" or "deprecated". */ tag?: "latest" | "lts" | "deprecated" }

export interface VersionDropdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  versions: DocVersion[];
  /** Controlled version id. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A docs version picker. The menu is a listbox with arrow keys, Home/End, Enter and Escape; tags show latest, LTS or deprecated. */
const VersionDropdown = React.forwardRef<HTMLDivElement, VersionDropdownProps>(({ versions, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<string>(value, defaultValue ?? versions[0]?.id ?? "", onValueChange);
  const [open, setOpen] = React.useState(false);
  const [hi, setHi] = React.useState(0);
  const root = React.useRef<HTMLDivElement | null>(null);
  const cur = versions.find((x) => x.id === v);
  React.useEffect(() => { if (!open) return; const d = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); }; document.addEventListener("mousedown", d); return () => document.removeEventListener("mousedown", d); }, [open]);
  const pick = (i: number) => { setV(versions[i].id); setOpen(false); };
  const key = (e: React.KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); setHi(Math.max(versions.findIndex((x) => x.id === v), 0)); setOpen(true); return; }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, versions.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Home") { e.preventDefault(); setHi(0); } else if (e.key === "End") { e.preventDefault(); setHi(versions.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(hi); }
    else if (e.key === "Escape") setOpen(false);
  };
  const tag = (t?: string) => t && <span className={cn("rounded-full px-2 text-[11px] font-medium uppercase", t === "deprecated" ? "bg-destructive/15 text-destructive" : "bg-emerald-500/15 text-emerald-500")}>{t}</span>;
  return (
    <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block max-w-full", className)} {...props}>
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls="ver-list" aria-label="Version" onClick={() => setOpen(!open)} onKeyDown={key} className="inline-flex h-11 max-w-full items-center gap-2 rounded-full border border-border bg-card pl-4 pr-3 text-sm font-medium text-foreground transition-[background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span className="font-mono">{cur?.label}</span>{tag(cur?.tag)}<ChevronRightIcon aria-hidden className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200 ease-out", open ? "-rotate-90" : "rotate-90")} />
      </button>
      {open && (
        <ul id="ver-list" role="listbox" aria-label="Versions" className="absolute left-0 top-full z-10 m-0 mt-1 min-w-48 list-none rounded-2xl border border-border bg-card p-1 shadow-lg">
          {versions.map((x, i) => <li key={x.id} role="option" aria-selected={x.id === v} onMouseEnter={() => setHi(i)} onClick={() => pick(i)} className={cn("flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-full px-3 text-sm", i === hi && "bg-muted", x.id === v && "font-medium")}><span className="font-mono">{x.label}</span>{tag(x.tag)}</li>)}
        </ul>
      )}
    </div>
  );
});
VersionDropdown.displayName = "VersionDropdown";

export { VersionDropdown };
