"use client";

import React, { useCallback, useEffect, useState } from "react";
import { GlassStage, RECIPES, sdfRR, sdfCirc } from "./liquid-glass";

/* Liquid glass feedback drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: skeleton card,
   progress ring, badge dots. Ink is theme-aware; visuals live in
   GlassFeedbackFamily.css. */

export function GlassSkeletonCard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(t);
  }, [loading]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <div className="gf2-card-wrap">
      <GlassStage height={loading ? 196 : 218} draw={draw} ariaLabel={loading ? "Loading card" : "Profile card"} style={{ borderRadius: 18 }}>
        <div className="gf2-card" aria-busy={loading} aria-live="polite">
          {loading ? (
            <>
              <div className="gf2-sk-row">
                <span className="gf2-sk gf2-sk-av" />
                <div className="gf2-sk-col">
                  <span className="gf2-sk gf2-sk-line w60" />
                  <span className="gf2-sk gf2-sk-line w40" />
                </div>
              </div>
              <span className="gf2-sk gf2-sk-line w100" />
              <span className="gf2-sk gf2-sk-line w85" />
              <span className="gf2-sk gf2-sk-line w70" />
            </>
          ) : (
            <>
              <div className="gf2-sk-row">
                <span className="gf2-real-av">BM</span>
                <div className="gf2-sk-col">
                  <strong className="gf2-ink">Bandi Maya</strong>
                  <span className="gf2-sub gf2-ink gf2-dim">Published 12 components</span>
                </div>
              </div>
              <p className="gf2-real-p gf2-ink gf2-dim">Liquid glass kit shipped: nav, modal, tabs, palette, toast and more. Every piece reads the site theme.</p>
              <button className="gf2-btn gf2-ink" onClick={() => setLoading(true)}>Replay skeleton</button>
            </>
          )}
        </div>
      </GlassStage>
    </div>
  );
}

const RING_R = 34;
const RING_C = 2 * Math.PI * RING_R;

export function GlassProgressRing() {
  const [v, setV] = useState(72);
  const off = RING_C * (1 - v / 100);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    const cx = 60, cy = H / 2, r = 46;
    glass4({ sdf: sdfCirc(cx, cy, r), x0: cx - r - 24, y0: cy - r - 24, x1: cx + r + 24, y1: cy + r + 24, ...RECIPES.capSel });
  }, []);
  return (
    <div className="gf2-ring-wrap">
      <GlassStage height={116} draw={draw} ariaLabel="Sync progress" style={{ borderRadius: 18 }}>
        <div className="gf2-ring-row">
          <div className="gf2-ring" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label="Sync progress">
            <svg viewBox="0 0 84 84" width="84" height="84">
              <circle className="gf2-ring-bg" cx="42" cy="42" r={RING_R} />
              <circle
                className="gf2-ring-fg"
                cx="42" cy="42" r={RING_R}
                strokeDasharray={RING_C}
                strokeDashoffset={off}
              />
            </svg>
            <span className="gf2-ring-num gf2-ink">{v}%</span>
          </div>
          <div className="gf2-ring-ctl">
            <button className="gf2-btn gf2-ink" onClick={() => setV((x) => Math.max(0, x - 12))} aria-label="Decrease">-</button>
            <button className="gf2-btn gf2-ink" onClick={() => setV((x) => Math.min(100, x + 12))} aria-label="Increase">+</button>
          </div>
        </div>
      </GlassStage>
    </div>
  );
}

export function GlassBadgeDots() {
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 8, hh = 22;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 22), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.strip });
  }, []);
  return (
    <div className="gf2-dots-wrap">
      <GlassStage height={60} draw={draw} ariaLabel="Status badges" style={{ borderRadius: 999 }}>
        <div className="gf2-dots">
          <span className="gf2-dot-item gf2-ink gf2-dim">
            <span className="gf2-dot gf2-dot-live" aria-hidden="true" /> Live
          </span>
          <span className="gf2-dot-item gf2-ink gf2-dim">
            <span className="gf2-dot gf2-dot-busy" aria-hidden="true" /> Rendering
          </span>
          <span className="gf2-dot-item gf2-ink gf2-dim">
            <span className="gf2-dot gf2-dot-off" aria-hidden="true" /> Idle
          </span>
          <span className="gf2-bell gf2-ink">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><path d="M10 20a2 2 0 0 0 4 0" />
            </svg>
            <span className="gf2-bell-n" aria-label="3 unread">3</span>
          </span>
        </div>
      </GlassStage>
    </div>
  );
}
