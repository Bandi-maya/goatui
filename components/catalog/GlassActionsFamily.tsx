"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc, useSpringRect } from "./liquid-glass"; 

/* Liquid glass actions drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: command palette,
   toast, dropdown menu, avatar stack. Ink is theme-aware; visuals live in
   GlassActionsFamily.css. */

type Rect = { left: number; top: number; width: number; height: number };

function useMeasuredRect(dep: unknown[]): [React.RefObject<HTMLDivElement | null>, Rect] {
  const ref = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  const measure = useCallback(() => {
    const box = ref.current;
    const el = box?.querySelector(".ga2-sel") as HTMLElement | null;
    const next = box && el
      ? (() => { const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
          return { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height }; })()
      : { left: 0, top: 0, width: 0, height: 0 };
    // bail out when unchanged: a fresh object every layout pass loops forever
    setRect((prev) => (prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height ? prev : next));
  }, []);
  useLayoutEffect(measure);  // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  return [ref, rect];
}

const COMMANDS = [
  { group: "Components", items: ["Button", "Card", "Modal", "Tabs", "Toast"] },
  { group: "Actions", items: ["Copy install command", "Open docs", "Report an issue"] },
];

export function GlassCommandPalette() {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [tick, setTick] = useState(0);
  const flat = useMemo(
    () =>
      COMMANDS.flatMap((g) =>
        g.items
          .filter((n) => n.toLowerCase().includes(q.trim().toLowerCase()))
          .map((n) => ({ group: g.group, n }))
      ),
    [q]
  );
  useEffect(() => setSel(0), [q]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, flat.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
  };
  const [listRef, rect] = useMeasuredRect([sel, q, tick]);
  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 8, hh = H / 2 - 8;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 16), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, ihh), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind]);
  let lastGroup = "";
  return (
    <GlassStage height={376} draw={draw} ariaLabel="Command palette" style={{ borderRadius: 20 }}>
      <div className="ga2-palette" role="dialog" aria-label="Command palette" ref={listRef}>
        <div className="ga2-search">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search components and actions..."
            aria-label="Search commands"
          />
          <kbd>esc</kbd>
        </div>
        <div className="ga2-list" role="listbox" aria-label="Commands" onScroll={() => setTick((t) => t + 1)}>
          {flat.length === 0 && <div className="ga2-empty ga2-ink ga2-dim">No results for &ldquo;{q}&rdquo;</div>}
          {flat.map((c, i) => {
            const head = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <div key={c.n}>
                {head && <div className="ga2-group ga2-ink ga2-dim">{head}</div>}
                <button
                  role="option"
                  aria-selected={sel === i}
                  className={`ga2-item ga2-ink${sel === i ? " on ga2-sel" : ""}`}
                  onMouseEnter={() => setSel(i)}
                >
                  {c.n}
                  {sel === i && <span className="ga2-enter ga2-ink ga2-dim">&#8617;</span>}
                </button>
              </div>
            );
          })}
        </div>
        <div className="ga2-foot ga2-ink ga2-dim">
          <span><kbd>&uarr;&darr;</kbd> move</span>
          <span><kbd>&#8617;</kbd> open</span>
        </div>
      </div>
    </GlassStage>
  );
}

export function GlassToast() {
  const [show, setShow] = useState(true);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 10, hh = 32;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 16), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  if (!show) {
    return (
      <div className="ga2-toast-wrap">
        <button className="ga2-btn ga2-primary" onClick={() => setShow(true)}>Show toast</button>
      </div>
    );
  }
  return (
    <GlassStage height={84} draw={draw} ariaLabel="Toast notification">
      <div className="ga2-toast" role="status">
        <span className="ga2-ok" aria-hidden="true">
          <svg viewBox="0 0 12 12" fill="none"><path d="M2 6.2 4.8 9 10 3.4" /></svg>
        </span>
        <div className="ga2-toast-body">
          <strong className="ga2-ink">Component copied</strong>
          <span className="ga2-ink ga2-dim">npx goatui add glass-tabs is on your clipboard.</span>
        </div>
        <button className="ga2-x ga2-ink" aria-label="Dismiss" onClick={() => setShow(false)}>
          <svg viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" /></svg>
        </button>
      </div>
    </GlassStage>
  );
}

const MENU = ["Duplicate", "Rename", "Share link", "Move to trash"];

export function GlassDropdownMenu() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, [open]);
  const [menuRef, rect] = useMeasuredRect([sel, open]);
  const ind = useSpringRect(rect);
  const tDraw = useCallback(({ glass4, W, H }: any) => {
    glass4({ sdf: sdfRR(80, H / 2, 64, 19, 19), x0: 80 - 94, y0: H / 2 - 49, x1: 80 + 94, y1: H / 2 + 49, ...RECIPES.cap });
  }, []);
  const mDraw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 4, hh = H / 2 - 4;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 14), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, ihw = ind.width / 2, ihh = ind.height / 2;
      glass4({ sdf: sdfRR(icx, icy, ihw, ihh, Math.min(9, ihh)), x0: icx - ihw - 30, y0: icy - ihh - 30, x1: icx + ihw + 30, y1: icy + ihh + 30, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <div className="ga2-dd" ref={ref}>
      <GlassStage height={64} draw={tDraw} ariaLabel="Options menu button">
        <button
          className="ga2-trigger ga2-ink"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Options
          <svg className={`ga2-chev${open ? " up" : ""}`} viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
        </button>
      </GlassStage>
      {open && (
        <div className="ga2-menu-wrap">
          <GlassStage height={148} draw={mDraw} style={{ borderRadius: 14 }} ariaLabel="Options menu">
            <div className="ga2-menu" role="menu" ref={menuRef}>
              {MENU.map((m, i) => (
                <button
                  key={m}
                  role="menuitem"
                  className={`ga2-mi ga2-ink${sel === i ? " on ga2-sel" : ""}${m === "Move to trash" ? " danger" : ""}`}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => setOpen(false)}
                >
                  {m}
                  {m === "Share link" && <kbd>&#8984;S</kbd>}
                </button>
              ))}
            </div>
          </GlassStage>
        </div>
      )}
    </div>
  );
}

const PEOPLE = [
  { n: "Bandi Maya", i: "BM" },
  { n: "Asha Rao", i: "AR" },
  { n: "Dev Patel", i: "DP" },
  { n: "Kiran Shah", i: "KS" },
];

export function GlassAvatarStack() {
  const [hot, setHot] = useState(-1);
  const [stackRef, rect] = useMeasuredRect([hot]);
  const ind = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    if (ind.width > 0) {
      const icx = ind.left + ind.width / 2, icy = ind.top + ind.height / 2, r = 22;
      glass4({ sdf: sdfCirc(icx, icy, r), x0: icx - r - 24, y0: icy - r - 24, x1: icx + r + 24, y1: icy + r + 24, ...RECIPES.capSel });
    }
  }, [ind]);
  return (
    <GlassStage height={64} draw={draw} ariaLabel="Editors online">
      <div className="ga2-stack" role="group" aria-label="Editors online" ref={stackRef}>
        {PEOPLE.map((p, i) => (
          <span
            key={p.i}
            className={`ga2-av${hot === i ? " hot ga2-sel" : ""}`}
            style={{ zIndex: hot === i ? 10 : PEOPLE.length - i }}
            title={p.n}
            aria-label={p.n}
            onMouseEnter={() => setHot(i)}
            onMouseLeave={() => setHot(-1)}
          >
            {p.i}
          </span>
        ))}
        <span className="ga2-av more" aria-label="5 more editors">+5</span>
      </div>
    </GlassStage>
  );
}
