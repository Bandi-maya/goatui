"use client";

import * as React from "react";

export interface UseHotkeysOptions {
  enabled?: boolean;
  /** Keep firing while focus is in an input, textarea, select or contenteditable. Default false. */
  enableOnFormTags?: boolean;
  /** Call preventDefault on a match. Default true. */
  preventDefault?: boolean;
  /** Element to listen on. Default document. */
  target?: EventTarget | null;
}

const ALIAS: Record<string, string> = { esc: "escape", return: "enter", space: " ", spacebar: " ", up: "arrowup", down: "arrowdown", left: "arrowleft", right: "arrowright", del: "delete" };

interface Parsed { key: string; ctrl: boolean; meta: boolean; alt: boolean; shift: boolean; mod: boolean }

function parse(combo: string): Parsed {
  const p: Parsed = { key: "", ctrl: false, meta: false, alt: false, shift: false, mod: false };
  for (const raw of combo.toLowerCase().split("+").map((s) => s.trim())) {
    if (raw === "ctrl" || raw === "control") p.ctrl = true;
    else if (raw === "meta" || raw === "cmd" || raw === "command") p.meta = true;
    else if (raw === "mod") p.mod = true;
    else if (raw === "alt" || raw === "option") p.alt = true;
    else if (raw === "shift") p.shift = true;
    else p.key = ALIAS[raw] ?? raw;
  }
  return p;
}

function matches(p: Parsed, e: KeyboardEvent): boolean {
  if (!p.key || (e.key ?? "").toLowerCase() !== p.key) return false;
  if (p.mod) { if (!(e.ctrlKey || e.metaKey)) return false; }
  else if (e.ctrlKey !== p.ctrl || e.metaKey !== p.meta) return false;
  if (p.mod && (p.ctrl || p.meta)) return false;
  const symbol = p.key.length === 1 && !/[a-z0-9]/.test(p.key) && p.key !== " ";
  return e.altKey === p.alt && (symbol || e.shiftKey === p.shift);
}

const isFormTag = (t: EventTarget | null) => {
  const el = t as HTMLElement | null;
  if (!el || !el.tagName) return false;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable === true;
};

/** Keyboard shortcuts. Keys are combos such as "mod+k", "shift+a", "?", "esc". Symbol keys like "?" ignore Shift, since typing them needs it. mod is Ctrl or Cmd. Handlers are always the latest. */
export function useHotkeys(hotkeys: Record<string, (event: KeyboardEvent) => void>, options: UseHotkeysOptions = {}): void {
  const { enabled = true, enableOnFormTags = false, preventDefault = true, target } = options;
  const saved = React.useRef(hotkeys);
  saved.current = hotkeys;
  const signature = Object.keys(hotkeys).join("|");
  React.useEffect(() => {
    if (!enabled) return;
    const el: EventTarget | null = target === undefined ? (typeof document !== "undefined" ? document : null) : target;
    if (!el) return;
    const parsed = signature.split("|").filter(Boolean).map((c) => [c, parse(c)] as const);
    const fn = (ev: Event) => {
      const e = ev as KeyboardEvent;
      if (!enableOnFormTags && isFormTag(e.target)) return;
      for (const [combo, p] of parsed) {
        if (matches(p, e)) {
          if (preventDefault) e.preventDefault();
          saved.current[combo]?.(e);
          return;
        }
      }
    };
    el.addEventListener("keydown", fn);
    return () => el.removeEventListener("keydown", fn);
  }, [enabled, enableOnFormTags, preventDefault, target, signature]);
}
