"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass overlay surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: inline drawer demo, popover menu,
   skeleton loaders. Panels are canvas glass; controls over the glass stay
   DOM. Theme-aware ink; responsive from the start. Panel heights come from
   hidden measure nodes (the measure rule must stay AFTER the overlay rule in
   the CSS file). Overlay content is always POSITIONED so it paints above the
   absolute canvas. */

function useMeasuredHeight(fallback: number): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const next = el.offsetHeight || fallback;
      setH((prev) => (prev === next ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, h];
}

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

/* ---------- drawer (inline stage so the demo is self-contained) ---------- */

const LINKS = ["Components", "Themes", "Blocks", "Docs"];

export function GlassDrawer() {
  const [open, setOpen] = useState(true);
  const drawStage = useCallback(drawCap(20), []);
  const drawDrawer = useCallback(drawCap(3), []);
  return (
    <div className="go3-stage">
      <GlassStage height={0} draw={drawStage} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 20 }} />
      <button className="go3-open" aria-expanded={open} aria-controls="go3-drawer" onClick={() => setOpen(true)}>
        Open menu
      </button>
      <div className={"go3-scrim" + (open ? " on" : "")} aria-hidden={!open} onClick={() => setOpen(false)} />
      <aside className={"go3-drawer" + (open ? " on" : "")} id="go3-drawer" aria-label="Site menu" aria-hidden={!open}>
        <GlassStage height={0} draw={drawDrawer} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 3 }} />
        <div className="go3-drawer-inner">
          <div className="go3-drawer-head">
            <span className="go3-brand"><img src="/goat-red/assets/goat-logo.png" alt="" aria-hidden="true" /><strong>GOAT UI</strong></span>
            <button className="go3-x" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
            </button>
          </div>
          <nav aria-label="Sections">
            <ul>
              {LINKS.map((l, i) => (
                <li key={l}>
                  <a href="#" className={i === 0 ? "now" : undefined} aria-current={i === 0 ? "page" : undefined} onClick={(e) => e.preventDefault()}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </div>
  );
}

/* ---------- popover menu ---------- */

const MENU = [
  { id: "dup", label: "Duplicate", hint: "D" },
  { id: "rename", label: "Rename", hint: "R" },
  { id: "del", label: "Delete", hint: "x", danger: true },
];

function MenuItems({ onPick, measure }: { onPick?: () => void; measure?: boolean }) {
  return (
    <ul className={"go3-menu-list" + (measure ? " go3-menu-size" : "")} role={measure ? undefined : "menu"} aria-label={measure ? undefined : "Card actions"} aria-hidden={measure || undefined}>
      {MENU.map((m) => (
        <li key={m.id} role="none">
          <button role={measure ? undefined : "menuitem"} className={"go3-menu-item" + (m.danger ? " danger" : "")} onClick={onPick} tabIndex={measure ? -1 : 0}>
            {m.label}
            <kbd>{m.hint}</kbd>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function GlassPopoverMenu() {
  const [open, setOpen] = useState(true);
  const drawBtn = useCallback(drawCap(11), []);
  const drawMenu = useCallback(drawCap(13), []);
  return (
    <div className="go3-pop-wrap">
      <span className="go3-pop-btnwrap">
        <span className="go3-pop-btn go3-btn-size" aria-hidden="true">
          Card options
          <svg viewBox="0 0 10 10" fill="none"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
        </span>
        <GlassStage height={0} draw={drawBtn} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 11 }}>
          <button
            className="go3-pop-btn go3-btn-ov"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls="go3-menu"
            onClick={() => setOpen((o) => !o)}
          >
            Card options
            <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
          </button>
        </GlassStage>
      </span>
      {open && (
        <div className="go3-menu" id="go3-menu">
          {/* static hidden copy sizes the menu so the glass hugs content */}
          <MenuItems measure />
          <GlassStage height={0} draw={drawMenu} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 13 }}>
            <MenuItems onPick={() => setOpen(false)} />
          </GlassStage>
        </div>
      )}
    </div>
  );
}

/* ---------- skeleton loaders ---------- */

function SkelBody() {
  return (
    <>
      <div className="go3-skel-row">
        <span className="go3-skel-block circle" />
        <div className="go3-skel-col">
          <span className="go3-skel-block line w60" />
          <span className="go3-skel-block line w40" />
        </div>
      </div>
      <span className="go3-skel-block box" />
      <div className="go3-skel-row end">
        <span className="go3-skel-block pill" />
        <span className="go3-skel-block pill w60" />
      </div>
    </>
  );
}

export function GlassSkeletons() {
  const [mref, h] = useMeasuredHeight(208);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="go3-skel-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Loading preview" style={{ borderRadius: 20 }}>
        <div className="go3-skel" aria-busy="true" aria-label="Loading preview">
          <SkelBody />
        </div>
        <div className="go3-skel go3-measure" aria-hidden="true" ref={mref}>
          <SkelBody />
        </div>
      </GlassStage>
    </div>
  );
}
