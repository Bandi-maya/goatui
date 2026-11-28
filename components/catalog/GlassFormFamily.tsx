"use client";

import React, { useCallback, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass form set drawn with the real glass4 engine and the approved
   Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: text field with
   error state, select, checkbox/radio/switch group. Ink is theme-aware;
   visuals live in GlassFormFamily.css. */

const FIELD_H = 116; // pad + label + 44px control + hint + pad
const GROUP_H = 300; // two fieldsets + switch row, padded

/* cap lens behind the 44px control row: pad 14 + label 16 + gap 7 + half 22 */
function useFieldLens() {
  return useCallback(({ glass4, W }: any) => {
    const cy = 59, hw = (W - 28) / 2;
    glass4({ sdf: sdfRR(W / 2, cy, hw, 22, 12), x0: W / 2 - hw - 30, y0: cy - 52, x1: W / 2 + hw + 30, y1: cy + 52, ...RECIPES.cap });
  }, []);
}

export function GlassTextField() {
  const [v, setV] = useState("not-an-email");
  const bad = v.length > 0 && !/.+@.+\..+/.test(v);
  const draw = useFieldLens();
  return (
    <GlassStage height={FIELD_H} draw={draw} className="gx-stage" style={{ borderRadius: 16 }} ariaLabel="Work email field">
      <div className="gx-field">
        <label className="gx-label" htmlFor="gx-email">Work email</label>
        <input
          id="gx-email"
          className={"gx-input" + (bad ? " bad" : "")}
          type="email"
          value={v}
          placeholder="you@studio.com"
          aria-invalid={bad}
          aria-describedby={bad ? "gx-email-err" : undefined}
          onChange={(e) => setV(e.target.value)}
        />
        {bad ? (
          <span className="gx-err" id="gx-email-err" role="alert">Enter a valid email address</span>
        ) : (
          <span className="gx-hint">We only use it for component drops.</span>
        )}
      </div>
    </GlassStage>
  );
}

export function GlassSelectField() {
  const [v, setV] = useState("pro");
  const draw = useFieldLens();
  return (
    <GlassStage height={FIELD_H} draw={draw} className="gx-stage" style={{ borderRadius: 16 }} ariaLabel="Plan select">
      <div className="gx-field">
        <label className="gx-label" htmlFor="gx-plan">Plan</label>
        <div className="gx-select-wrap">
          <select id="gx-plan" className="gx-select" value={v} onChange={(e) => setV(e.target.value)}>
            <option value="free">Free - 3 projects</option>
            <option value="pro">Pro - unlimited projects</option>
            <option value="team">Team - shared themes</option>
          </select>
          <svg className="gx-select-chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </div>
        <span className="gx-hint">Current: {v}</span>
      </div>
    </GlassStage>
  );
}

export function GlassChoiceGroup() {
  const [checks, setChecks] = useState({ blur: true, shadow: true, noise: false });
  const [radio, setRadio] = useState("medium");
  const [on, setOn] = useState(true);
  const toggle = (k: keyof typeof checks) => setChecks({ ...checks, [k]: !checks[k] });
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 6, hh = H / 2 - 6;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 20), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <GlassStage height={GROUP_H} draw={draw} className="gx-stage" style={{ borderRadius: 20 }} ariaLabel="Effects choice group">
      <div className="gx-choices">
        <fieldset className="gx-set">
          <legend>Effects</legend>
          {(["blur", "shadow", "noise"] as const).map((k) => (
            <label className="gx-check" key={k}>
              <input type="checkbox" checked={checks[k]} onChange={() => toggle(k)} />
              <span className="gx-box" aria-hidden="true">
                <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
              </span>
              {k[0].toUpperCase() + k.slice(1)}
            </label>
          ))}
        </fieldset>
        <fieldset className="gx-set">
          <legend>Intensity</legend>
          {(["low", "medium", "high"] as const).map((k) => (
            <label className="gx-check" key={k}>
              <input type="radio" name="gx-intensity" checked={radio === k} onChange={() => setRadio(k)} />
              <span className="gx-radio" aria-hidden="true" />
              {k[0].toUpperCase() + k.slice(1)}
            </label>
          ))}
        </fieldset>
        <label className="gx-switch-row">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            className={"gx-switch" + (on ? " on" : "")}
            onClick={() => setOn(!on)}
          >
            <span className="gx-switch-knob" />
          </button>
          Live preview
        </label>
      </div>
    </GlassStage>
  );
}
