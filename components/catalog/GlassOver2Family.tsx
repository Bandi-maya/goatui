"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass overlays drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel) UNMODIFIED: command palette,
   notifications center, context menu. Ink is theme-aware; responsive from
   the start (tighter padding and type under 480px). Visuals live in
   GlassOver2Family.css. */

const CMDS = [
  { id: "new", label: "New component", kbd: "C" },
  { id: "theme", label: "Switch theme", kbd: "T" },
  { id: "copy", label: "Copy code", kbd: "S" },
  { id: "docs", label: "Open docs", kbd: "D" },
];

type Rect = { left: number; top: number; width: number; height: number };

function capDraw(radius: number, margin: number) {
  return ({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  };
}

export function GlassCommandPalette() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const list = CMDS.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  const listRef = useRef<HTMLUListElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  const measure = useCallback(() => {
    const ul = listRef.current;
    const el = ul?.querySelector<HTMLElement>("li.on");
    const stage = ul?.closest("[data-stage]");
    if (el && stage) {
      const er = el.getBoundingClientRect(), br = stage.getBoundingClientRect();
      setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
    } else setRect({ left: 0, top: 0, width: 0, height: 0 });
  }, [active, q]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  const lens = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 5, hh = H / 2 - 5;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 20), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (lens.width > 0) {
      const cx = lens.left + lens.width / 2, cy = lens.top + lens.height / 2, ihw = lens.width / 2, ihh = lens.height / 2;
      glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
    }
  }, [lens]);
  return (
    <GlassStage height={238} draw={draw} className="go2-stage-pal" style={{ borderRadius: 20 }} ariaLabel="Command palette">
      <div className="go2-pal" role="dialog" aria-label="Command palette" data-stage>
        <div className="go2-pal-input">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.4" /><path d="m10.4 10.4 3 3" /></svg>
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            placeholder="Type a command or search..."
            aria-label="Command"
            role="combobox"
            aria-expanded="true"
            aria-controls="go2-list"
            aria-activedescendant={list[active] ? "go2-" + list[active].id : undefined}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="go2-pal-list" role="listbox" id="go2-list" ref={listRef}>
          {list.map((c, i) => (
            <li
              key={c.id}
              id={"go2-" + c.id}
              role="option"
              aria-selected={i === active}
              className={i === active ? "on" : ""}
              onMouseEnter={() => setActive(i)}
            >
              {c.label}
              <kbd>{c.kbd}</kbd>
            </li>
          ))}
          {list.length === 0 && <li className="go2-pal-empty">No results for "{q}"</li>}
        </ul>
      </div>
    </GlassStage>
  );
}

const NOTIFS = [
  { id: 1, title: "Build finished", body: "goat-ui compiled in 4.2s", time: "now" },
  { id: 2, title: "New comment", body: "Priya: the drawer spring feels right", time: "2m" },
  { id: 3, title: "Deploy preview", body: "goatui-pr-218.preview.app is live", time: "1h" },
];

export function GlassNotifCenter() {
  const [items, setItems] = useState(NOTIFS);
  const measureRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(232);
  useLayoutEffect(() => {
    const m = () => { const el = measureRef.current; if (el) setH(Math.ceil(el.offsetHeight) + 10); };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [items]);
  const draw = useCallback(capDraw(20, 5), []);
  const content = (
    <>
      <div className="go2-notif-head">
        <strong>Notifications</strong>
        <button type="button" className="go2-text-btn" onClick={() => setItems([])}>Clear all</button>
      </div>
      {items.length === 0 ? (
        <p className="go2-notif-empty">All caught up.</p>
      ) : (
        <ul role="list">
          {items.map((n) => (
            <li key={n.id} className="go2-notif-row">
              <span className="go2-notif-dot" aria-hidden="true" />
              <div>
                <div className="go2-notif-title">
                  <strong>{n.title}</strong>
                  <time>{n.time}</time>
                </div>
                <p>{n.body}</p>
              </div>
              <button type="button" className="go2-x" aria-label={"Dismiss " + n.title} onClick={() => setItems(items.filter((x) => x.id !== n.id))}>
                <svg viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3 3 9" /></svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
  return (
    <GlassStage height={h} draw={draw} className="go2-stage-notif" style={{ borderRadius: 20 }} ariaLabel="Notifications">
      <div className="go2-notif" role="region" aria-label="Notifications">{content}</div>
      <div className="go2-notif go2-measure" ref={measureRef} aria-hidden="true">{content}</div>
    </GlassStage>
  );
}

export function GlassContextMenu() {
  const [open, setOpen] = useState(true);
  const [last, setLast] = useState("");
  const act = (a: string) => { setLast(a); };
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [btnRect, setBtnRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  const [menuRect, setMenuRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  useLayoutEffect(() => {
    const m = () => {
      const btn = btnRef.current;
      const stage = btn?.closest("[data-stage]");
      if (!btn || !stage) return;
      const br = stage.getBoundingClientRect();
      const er = btn.getBoundingClientRect();
      setBtnRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
      const menu = menuRef.current;
      if (menu) {
        const mr = menu.getBoundingClientRect();
        setMenuRect({ left: mr.left - br.left, top: mr.top - br.top, width: mr.width, height: mr.height });
      } else setMenuRect({ left: 0, top: 0, width: 0, height: 0 });
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [open, last]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    if (btnRect.width > 0) {
      const cx = btnRect.left + btnRect.width / 2, cy = btnRect.top + btnRect.height / 2, hw = btnRect.width / 2, hh = btnRect.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, 11), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capPair });
    }
    if (menuRect.width > 0) {
      const cx = menuRect.left + menuRect.width / 2, cy = menuRect.top + menuRect.height / 2, hw = menuRect.width / 2, hh = menuRect.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, 14), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    }
  }, [btnRect, menuRect]);
  return (
    <GlassStage height={open ? 236 : 60} draw={draw} className="go2-stage-ctx" style={{ borderRadius: 16 }} ariaLabel="Context menu demo">
      <div className="go2-ctx-demo" data-stage>
        <button type="button" className="go2-btn" ref={btnRef} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {last ? "Last action: " + last : "Right-click target"}
        </button>
        {open && (
          <ul className="go2-ctx" role="menu" aria-label="Context menu" ref={menuRef}>
            <li role="menuitem" tabIndex={0} onClick={() => act("Copy")}>Copy <kbd>C</kbd></li>
            <li role="menuitem" tabIndex={0} onClick={() => act("Duplicate")}>Duplicate <kbd>D</kbd></li>
            <li role="menuitem" tabIndex={0} onClick={() => act("Rename")}>Rename</li>
            <li role="separator" aria-hidden="true" className="go2-ctx-sep" />
            <li role="menuitem" tabIndex={0} className="danger" onClick={() => act("Delete")}>Delete <kbd>Del</kbd></li>
          </ul>
        )}
      </div>
    </GlassStage>
  );
}
