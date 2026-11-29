"use client";

import * as React from "react";
import { useMemo, useRef, useState } from "react";
import "./HeroBatchB.css";

/* =========================================================
   CommandPaletteHero — keyboard-first hero with a live palette
   ========================================================= */
type Cmd = { group: string; label: string; hint?: string };

const CMDS: Cmd[] = [
  { group: "Components", label: "Copy Button family", hint: "B" },
  { group: "Components", label: "Copy Hero family", hint: "H" },
  { group: "Components", label: "Copy Toast family", hint: "T" },
  { group: "Actions", label: "Regenerate the catalog" },
  { group: "Actions", label: "Toggle dark mode" },
  { group: "Actions", label: "Open the docs" },
];

export function CommandPaletteHero() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [ran, setRan] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    setActive(0);
    if (!needle) return CMDS;
    return CMDS.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(needle));
  }, [q]);

  const run = (cmd: Cmd | undefined) => {
    if (!cmd) return;
    setRan(cmd.label);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((v) => Math.min(results.length - 1, v + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((v) => Math.max(0, v - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      setQ("");
      setRan(null);
    }
  };

  let lastGroup = "";
  return (
    <section className="gu-hb-pal" aria-label="Command palette hero">
      <div className="gu-hb-pal-main">
        <p className="gu-hb-pal-eyebrow">Keyboard first</p>
        <h1 className="gu-hb-pal-headline">Every component, one shortcut away</h1>
        <p className="gu-hb-pal-sub">
          Open the palette, type two letters, press enter. The piece lands in your project themed by your tokens.
        </p>
      </div>

      <div className="gu-hb-pal-panel">
        <div className="gu-hb-pal-inputrow">
          <svg className="gu-hb-pal-search" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            className="gu-hb-pal-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search components"
            aria-label="Command palette search"
          />
          <kbd className="gu-hb-pal-kbd">esc</kbd>
        </div>

        <div className="gu-hb-pal-results" role="listbox" aria-label="Commands">
          {results.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <React.Fragment key={cmd.label}>
                {showGroup && <p className="gu-hb-pal-group">{cmd.group}</p>}
                <button
                  type="button"
                  role="option"
                  aria-selected={active === i}
                  className={`gu-hb-pal-row ${active === i ? "is-on" : ""}`}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => run(cmd)}
                >
                  <span className="gu-hb-pal-tile" aria-hidden="true">
                    {cmd.label.charAt(0)}
                  </span>
                  <span className="gu-hb-pal-label">{cmd.label}</span>
                  {cmd.hint && <kbd className="gu-hb-pal-kbd">{cmd.hint}</kbd>}
                </button>
              </React.Fragment>
            );
          })}
          {results.length === 0 && <p className="gu-hb-pal-none">No commands match "{q}".</p>}
        </div>

        <div className="gu-hb-pal-foot">
          <span className="gu-hb-pal-footitem">
            <kbd className="gu-hb-pal-kbd">↑↓</kbd> navigate
          </span>
          <span className="gu-hb-pal-footitem">
            <kbd className="gu-hb-pal-kbd">↵</kbd> run
          </span>
          <span className="gu-hb-pal-ran" aria-live="polite">
            {ran ? `Ran: ${ran}` : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
