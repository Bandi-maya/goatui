"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc, useSpringRect, type SpringRect } from "./liquid-glass";

/* Liquid glass lens components drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED.
   Colours for text/icons come only from site theme variables; visuals live
   in GlassLensFamily.css. */

export function GlassLensButton() {
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, wide = W >= 520;
    const hw = wide ? 130 : Math.min(130, W / 2 - 28), hh = 30;
    const cx = wide ? W / 2 - 90 : W / 2;
    glass4({ sdf: sdfRR(cx, cy, hw, hh, hh), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    if (wide) {
      const r = 30, fx = W / 2 + 110;
      glass4({ sdf: sdfCirc(fx, cy, r), x0: fx - r - 24, y0: cy - r - 24, x1: fx + r + 24, y1: cy + r + 24, ...RECIPES.cap });
    }
  }, []);
  return (
    <GlassStage height={120} draw={draw} ariaLabel="Liquid glass button">
      <button className="gll-btn gll-ink" type="button">
        Get started
      </button>
      <button className="gll-fab gll-ink" type="button" aria-label="Continue">
        <svg viewBox="0 0 38 38" aria-hidden="true"><path d="M9 19h20M22 10l9 9-9 9" /></svg>
      </button>
    </GlassStage>
  );
}

export function GlassLensTabs() {
  const [sel, setSel] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pair, setPair] = useState<SpringRect[]>([]);
  const [selRect, setSelRect] = useState<SpringRect>({ left: 0, top: 0, width: 0, height: 0, id: "sel" });
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const m = () => {
      const br = wrap.getBoundingClientRect();
      const rs = Array.from(wrap.querySelectorAll<HTMLElement>(".gll-tab")).map((b) => {
        const r = b.getBoundingClientRect();
        return { left: r.left - br.left, top: r.top - br.top, width: r.width, height: r.height };
      });
      setPair(rs);
      setSelRect(rs[sel] ? { ...rs[sel], id: "sel" } : { left: 0, top: 0, width: 0, height: 0, id: "sel" });
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [sel]);
  const lens = useSpringRect(selRect);
  const draw = useCallback(({ glass4 }: any) => {
    for (const r of pair) {
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, hw = r.width / 2, hh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, hh), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capPair });
    }
    if (lens.width > 1) {
      const cx = lens.left + lens.width / 2, cy = lens.top + lens.height / 2, hw = lens.width / 2, hh = lens.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, hh), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capSel });
    }
  }, [pair, lens]);
  return (
    <GlassStage height={96} draw={draw} ariaLabel="Liquid glass tabs">
      <div ref={wrapRef} className="gll-abs">
        <button className={"gll-tab gll-ink" + (sel === 0 ? " gll-on" : "")} style={{ left: "28%" }} type="button" aria-pressed={sel === 0} onClick={() => setSel(0)}>
          Video
        </button>
        <button className={"gll-tab gll-ink" + (sel === 1 ? " gll-on" : "")} style={{ left: "72%" }} type="button" aria-pressed={sel === 1} onClick={() => setSel(1)}>
          Photo
        </button>
      </div>
    </GlassStage>
  );
}

const MODES = ["Video", "Photo", "Pano"];

export function GlassLensModeStrip() {
  const [sel, setSel] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [selRect, setSelRect] = useState<SpringRect>({ left: 0, top: 0, width: 0, height: 0, id: "sel" });
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const m = () => {
      const br = wrap.getBoundingClientRect();
      const btns = Array.from(wrap.querySelectorAll<HTMLElement>(".gll-mode"));
      const b = btns[sel];
      if (!b) return;
      const r = b.getBoundingClientRect();
      setSelRect({ left: r.left - br.left + 18, top: r.top - br.top, width: r.width - 36, height: r.height, id: "sel" });
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [sel]);
  const lens = useSpringRect(selRect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const cy = H / 2, hw = W / 2 - 24, hh = 26;
    glass4({ sdf: sdfRR(W / 2, cy, hw, hh, hh), x0: W / 2 - hw - 30, y0: cy - hh - 30, x1: W / 2 + hw + 30, y1: cy + hh + 30, ...RECIPES.strip });
    if (lens.width > 1) {
      const cx = lens.left + lens.width / 2, lcy = lens.top + lens.height / 2, shw = lens.width / 2, shh = lens.height / 2;
      glass4({ sdf: sdfRR(cx, lcy, shw, shh, shh), x0: cx - shw - 30, y0: lcy - shh - 30, x1: cx + shw + 30, y1: lcy + shh + 30, ...RECIPES.capSel });
    }
  }, [lens]);
  return (
    <GlassStage height={84} draw={draw} ariaLabel="Liquid glass mode strip">
      <div ref={wrapRef} className="gll-abs">
        {MODES.map((m, i) => (
          <button key={m} className={"gll-mode gll-ink" + (sel === i ? " gll-on" : "")} style={{ left: `${((i + 0.5) * 100) / 3}%` }} type="button" aria-pressed={sel === i} onClick={() => setSel(i)}>
            {m}
          </button>
        ))}
      </div>
    </GlassStage>
  );
}
