"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeyboardShortcut { keys: string[]; label: string }
export interface KeyboardShortcutGroup { title: string; shortcuts: KeyboardShortcut[] }

export interface KeyboardShortcutsBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  groups: KeyboardShortcutGroup[];
  /** Show Mac symbols and names. Default: detected from the browser, false on the server. */
  isMac?: boolean;
  /** Show a filter box. Default false. */
  searchable?: boolean;
  /** Heading level for group titles. Default 3. */
  headingLevel?: 2 | 3 | 4;
}

const MAC: Record<string, [string, string]> = { mod: ["\u2318", "Command"], cmd: ["\u2318", "Command"], ctrl: ["\u2303", "Control"], alt: ["\u2325", "Option"], option: ["\u2325", "Option"], shift: ["\u21E7", "Shift"] };
const PC: Record<string, [string, string]> = { mod: ["Ctrl", "Control"], cmd: ["Win", "Windows"], ctrl: ["Ctrl", "Control"], alt: ["Alt", "Alt"], option: ["Alt", "Alt"], shift: ["Shift", "Shift"] };
const NAMES: Record<string, string> = { esc: "Escape", enter: "Enter", return: "Enter", space: "Space", up: "Up arrow", down: "Down arrow", left: "Left arrow", right: "Right arrow", "?": "Question mark", "/": "Slash" };
const GLYPH: Record<string, string> = { up: "\u2191", down: "\u2193", left: "\u2190", right: "\u2192", enter: "\u21B5", return: "\u21B5", esc: "Esc" };

function detectMac(): boolean { return typeof navigator !== "undefined" && /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent || ""); }

/** The body of a keyboard shortcuts sheet or dialog: groups of shortcuts with real kbd keys. "Mod" becomes Command on Mac and Ctrl elsewhere. Each combo has a spoken name ("Control plus K") and the visible keys are hidden from the reader, so it is not read twice. Put it inside your own dialog. */
export function KeyboardShortcutsBody({ groups, isMac, searchable = false, headingLevel = 3, className, ...props }: KeyboardShortcutsBodyProps) {
  const [q, setQ] = React.useState("");
  const [detected, setDetected] = React.useState(false);
  React.useEffect(() => { setDetected(detectMac()); }, []);
  const mac = isMac ?? detected;
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  const map = mac ? MAC : PC;
  const view = (k: string): [string, string] => { const l = k.toLowerCase(); return map[l] ?? [GLYPH[l] ?? (k.length === 1 ? k.toUpperCase() : k), NAMES[l] ?? (k.length === 1 ? k.toUpperCase() : k)]; };
  const needle = q.trim().toLowerCase();
  const shown = groups.map((g) => ({ ...g, shortcuts: needle ? g.shortcuts.filter((s) => s.label.toLowerCase().includes(needle)) : g.shortcuts })).filter((g) => g.shortcuts.length > 0);
  const id = React.useId();
  return (
    <div className={cn("space-y-5", className)} {...props}>
      {searchable && (
        <div>
          <label htmlFor={`${id}-q`} className="sr-only">Filter shortcuts</label>
          <input id={`${id}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter shortcuts" className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring" />
          <p role="status" className="sr-only">{needle ? `${shown.reduce((n, g) => n + g.shortcuts.length, 0)} shortcuts` : ""}</p>
        </div>
      )}
      {shown.map((g) => (
        <section key={g.title} aria-label={g.title}>
          <H className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{g.title}</H>
          <dl className="divide-y divide-border rounded-xl border border-border bg-card">
            {g.shortcuts.map((s, i) => {
              const parts = s.keys.map(view);
              return (
                <div key={`${s.label}-${i}`} className="flex min-h-11 items-center justify-between gap-4 px-3 py-2 text-sm">
                  <dt>{s.label}</dt>
                  <dd className="flex items-center gap-1">
                    <span className="sr-only">{parts.map((p) => p[1]).join(" plus ")}</span>
                    <span aria-hidden className="flex items-center gap-1">
                      {parts.map((p, j) => <React.Fragment key={j}>{j > 0 && <span className="text-xs text-muted-foreground">+</span>}<kbd className="inline-flex min-h-6 min-w-6 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-xs font-medium">{p[0]}</kbd></React.Fragment>)}
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
      {shown.length === 0 && <p className="text-sm text-muted-foreground">No shortcuts match.</p>}
    </div>
  );
}
