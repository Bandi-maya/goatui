"use client";

import { useState } from "react";
import { LiquidGlassProvider } from "./LiquidGlassProvider";

/* SVG optical-lens glass components (additive; the canvas recipes are untouched).
   Each uses the shared #lg-pill / #lg-card / #lg-circle / #lg-bar filters. */

function Stage({ children }: { children: React.ReactNode }) {
  return <LiquidGlassProvider><div className="lgs-root">{children}</div></LiquidGlassProvider>;
}

export function GlassLensPillButtons() {
  return (
    <Stage>
      <div className="lgs-row">
        <button className="lg lg-pill lgs-btn">Get started</button>
        <button className="lg lg-pill lgs-btn">Deploy</button>
      </div>
    </Stage>
  );
}

export function GlassLensCard() {
  return (
    <Stage>
      <div className="lg lg-card lgs-card">
        <h4>Crystal lens</h4>
        <p>The centre stays sharp. Only the outer rim bends the grid behind it.</p>
      </div>
    </Stage>
  );
}

export function GlassLensAvatarIcons() {
  return (
    <Stage>
      <div className="lgs-row">
        <div className="lg lg-circle lgs-avatar" aria-label="Bandi Maya">BM</div>
        <button className="lg lg-circle lgs-ic" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg></button>
        <button className="lg lg-circle lgs-ic" aria-label="Next"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg></button>
      </div>
    </Stage>
  );
}

export function GlassLensTabBar() {
  const items = ["Home", "Explore", "Saved", "Profile"];
  const [on, setOn] = useState("Explore");
  return (
    <Stage>
      <div className="lg lg-bar lgs-bar" role="tablist">
        {items.map((t) => (
          <button key={t} className="lgs-tab" aria-pressed={on === t} onClick={() => setOn(t)}>{t}</button>
        ))}
      </div>
    </Stage>
  );
}

export function GlassLensToggleSlider() {
  const [on, setOn] = useState(true);
  const [v, setV] = useState(60);
  return (
    <Stage>
      <div className="lgs-row">
        <button className="lg lg-pill lgs-switch" role="switch" aria-checked={on} aria-label="Live preview" onClick={() => setOn(!on)}>
          <span className="lgs-knob lg lg-circle" />
        </button>
        <span className="lgs-lbl">{on ? "Live preview on" : "Live preview off"}</span>
      </div>
      <div className="lg lg-bar lgs-slider">
        <input type="range" min={0} max={100} value={v} aria-label="Intensity" onChange={(e) => setV(+e.target.value)} />
        <span className="lgs-lbl">{v}%</span>
      </div>
    </Stage>
  );
}

export function GlassLensModal() {
  const [open, setOpen] = useState(true);
  return (
    <Stage>
      <button className="lg lg-pill lgs-btn" onClick={() => setOpen(true)}>Open dialog</button>
      {open && (
        <div className="lg lg-card lgs-card" role="dialog" aria-label="Delete project">
          <h4>Delete project?</h4>
          <p>This removes 12 components. You can restore them for 30 days.</p>
          <div className="lgs-row lgs-actions">
            <button className="lg lg-pill lgs-btn" onClick={() => setOpen(false)}>Cancel</button>
            <button className="lg lg-pill lgs-btn lgs-danger" onClick={() => setOpen(false)}>Delete</button>
          </div>
        </div>
      )}
    </Stage>
  );
}
