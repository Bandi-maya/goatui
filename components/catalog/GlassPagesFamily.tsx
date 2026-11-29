"use client";
// GOAT UI glass pages as real React (replaces the standalone /goat-glass html pages).
// GlassLayer paints reference-lens glass behind every [data-glass] element, so the DOM children
// (state, clicks, drag, CSS transforms) drive the glass shapes live. Black graphic stage, light ink.
import React, { useEffect, useRef, useState } from "react";
import "./GlassPagesFamily.css";
import { paintBackdrop, glass4, sdfRR } from "./liquid-glass";

const LENS = {
  tint: [255, 255, 255], tintMix: 0.05, frost: 1.5, frostMix: 0.04, et: 14, rimPow: 1.8, refrRim: 24, refrBase: 3,
  fresPow: 2.2, fresK: 0.22, sp1K: 1.1, sp2K: 0.7,
  rimT: 255, rimB: 160, rimL: 140, rimR: 150, rimW: 1.4, menK: -2, menD0: 2, menD1: 6,
  shadowK: 0.5, shadowDX: 0, shadowDY: 8, shadowBlur: 22,
};
const PANEL = { ...LENS, tint: [6, 7, 10], tintMix: 0.8, frostMix: 0.75, frost: 3, refrRim: 22, refrBase: 2, rimT: 150, rimB: 70, rimL: 60, rimR: 70, rimW: 1.0, sp1K: 0.35, sp2K: 0.25, shadowK: 0.35, shadowDY: 12, shadowBlur: 30 };
const BLUE = { ...PANEL, tint: [56, 189, 248], tintMix: 0.55, frostMix: 0.3, refrRim: 14, shadowK: 0.1 };
const KINDS: Record<string, any> = { lens: LENS, panel: PANEL, blue: BLUE };

function GlassLayer({ height, children, className = "" }: { height: number; children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const b = box.current!, c = cv.current!; let raf = 0, sig = "";
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const br = b.getBoundingClientRect(); if (br.width < 2) return;
      const els = Array.from(b.querySelectorAll<HTMLElement>("[data-glass]"));
      const rects = els.map((e) => { const r = e.getBoundingClientRect(); return { e, x: r.left - br.left, y: r.top - br.top, w: r.width, h: r.height, k: e.dataset.glass!, o: +(e.dataset.z || 0), rad: e.dataset.r ? +e.dataset.r : -1, op: getComputedStyle(e).opacity };
      }).filter((r) => r.w > 2 && r.h > 2 && +r.op > 0.02);
      const s2 = Math.round(br.width) + "x" + Math.round(br.height) + rects.map((r) => [r.k, r.x, r.y, r.w, r.h, r.op].map((v) => (typeof v === "number" ? Math.round(v * 2) : v)).join(",")).join("|");
      if (s2 === sig) return; sig = s2;
      const W = Math.round(br.width), H = Math.round(br.height), dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = W * dpr; c.height = H * dpr;
      const ctx = c.getContext("2d")!; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sc = document.createElement("canvas"); sc.width = W; sc.height = H; const s = sc.getContext("2d")!;
      paintBackdrop(s, W, H, true);
      rects.sort((a, b2) => a.o - b2.o).forEach((r) => {
        const rad = r.rad >= 0 ? Math.min(r.rad, r.h / 2, r.w / 2) : Math.min(r.h, r.w) / 2;
        glass4(s, sc, W, H, { sdf: sdfRR(r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, rad), x0: r.x - 30, y0: r.y - 30, x1: r.x + r.w + 30, y1: r.y + r.h + 40, ...KINDS[r.k], et: Math.min(14, r.h / 3) });
      });
      ctx.clearRect(0, 0, W, H); ctx.drawImage(sc, 0, 0);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={box} className={"gp-stage dark " + className} style={{ height }}>
      <canvas ref={cv} className="gp-cv" />
      <div className="gp-ui">{children}</div>
    </div>
  );
}

const Chev = ({ d = "right" }: { d?: "right" | "down" | "up" | "left" }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ transform: `rotate(${{ right: 0, down: 90, left: 180, up: 270 }[d]}deg)` }}><path d="M5 2.5 9.5 7 5 11.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Ico = ({ n }: { n: string }) => {
  const p: Record<string, string> = {
    home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z", search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4-4", heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z", user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6", plus: "M12 5v14M5 12h14", bell: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4", gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3", mail: "M3 6h18v12H3zM3 7l9 7 9-7", cam: "M3 8h4l2-3h6l2 3h4v11H3zM12 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z", play: "M8 5v14l11-7z", pause: "M8 5v14M16 5v14", next: "M6 5v14l9-7zM18 5v14", prev: "M18 5v14L9 12zM6 5v14", wifi: "M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01", moon: "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z", sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2", folder: "M3 6h7l2 2h9v11H3z", chat: "M4 5h16v11H9l-5 4z", grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", x: "M6 6l12 12M18 6 6 18", bolt: "M13 2 5 13h6l-1 9 8-11h-6z",
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p[n] || p.grid} /></svg>;
};

/* hook: press squash for any lens element */
function usePress() {
  const [p, setP] = useState(false);
  return { p, bind: { onPointerDown: () => setP(true), onPointerUp: () => setP(false), onPointerLeave: () => setP(false), onPointerCancel: () => setP(false) } };
}

/* 1. Tab bar: frosted pill with floating action circle */
export function GlassTabBarPage() {
  const tabs = [["home", "Home"], ["search", "Search"], ["heart", "Saved"], ["user", "Me"]];
  const [a, setA] = useState(0); const [n, setN] = useState(0); const pr = usePress();
  return (
    <GlassLayer height={150}>
      <div className="gp-row gp-center" style={{ gap: 8, paddingTop: 36 }}>
        <div className="gp-tabs" data-glass="panel" role="tablist">
          <span className="gp-blob" data-glass="lens" data-z="1" style={{ width: 56, transform: `translateX(${a * 56}px)` }} />
          {tabs.map(([ic, l], i) => <button key={l} role="tab" aria-selected={a === i} className={"gp-tab" + (a === i ? " on" : "")} onClick={() => setA(i)} style={{ width: 56 }}><Ico n={ic} /><small>{l}</small></button>)}
        </div>
        <button className="gp-fab" data-glass="lens" data-z="1" aria-label="New" onClick={() => setN(n + 1)} {...pr.bind} style={{ transform: pr.p ? "scale(1.12,.94)" : "" }}><Ico n="plus" />{n > 0 && <b className="gp-badge">{n}</b>}</button>
      </div>
    </GlassLayer>
  );
}
/* 2. Tab nav: dark pill, selected glass blob that stretches while moving */
export function GlassTabNavPage() {
  const t = ["Overview", "Activity", "Team", "Billing"]; const [a, setA] = useState(1);
  const [stretch, setStretch] = useState(false);
  const go = (i: number) => { setStretch(true); setA(i); setTimeout(() => setStretch(false), 220); };
  return (
    <GlassLayer height={130}>
      <div className="gp-row gp-center" style={{ paddingTop: 40 }}>
        <div className="gp-pill" data-glass="panel">
          <span className="gp-blob" data-glass="lens" data-z="1" style={{ width: 76, transform: `translateX(${a * 76}px) scale(${stretch ? "1.14,.92" : "1,1"})` }} />
          {t.map((l, i) => <button key={l} className={"gp-seg" + (a === i ? " on" : "")} style={{ width: 76 }} onClick={() => go(i)}>{l}</button>)}
        </div>
      </div>
    </GlassLayer>
  );
}
/* 3. Icon bar */
export function GlassIconBarPage() {
  const ics = ["home", "chat", "bell", "mail", "gear"]; const [a, setA] = useState(0); const [on, setOn] = useState<number | null>(null);
  return (
    <GlassLayer height={130}>
      <div className="gp-row gp-center" style={{ paddingTop: 40 }}>
        <div className="gp-pill" data-glass="panel" style={{ padding: 6 }}>
          {ics.map((n, i) => (
            <button key={n} className="gp-ico" aria-label={n} data-glass={a === i || on === i ? "lens" : undefined} data-z="1" onClick={() => setA(i)}
              onPointerDown={() => setOn(i)} onPointerUp={() => setOn(null)} onPointerLeave={() => setOn(null)}
              style={{ transform: on === i ? "scale(1.14,.94)" : "" }}><Ico n={n} /></button>
          ))}
        </div>
      </div>
    </GlassLayer>
  );
}
/* 4. Camera toolbar: mode capsules */
export function GlassCameraToolbarPage() {
  const modes = ["Photo", "Video", "Portrait", "Pano"]; const [a, setA] = useState(0); const [shot, setShot] = useState(false);
  return (
    <GlassLayer height={170}>
      <div className="gp-col gp-center" style={{ paddingTop: 22, gap: 14 }}>
        <div className="gp-modes" data-glass="panel">
          {modes.map((m, i) => <button key={m} data-glass={a === i ? "lens" : undefined} data-z="1" className={"gp-mode" + (a === i ? " on" : "")} onClick={() => setA(i)}>{m}</button>)}
        </div>
        <button className="gp-shutter" data-glass="lens" data-z="1" aria-label="Shutter" onClick={() => { setShot(true); setTimeout(() => setShot(false), 160); }} style={{ transform: shot ? "scale(.9)" : "" }}><Ico n="cam" /></button>
      </div>
    </GlassLayer>
  );
}
/* 5. Buttons */
export function GlassButtonsPage() {
  const [sw, setSw] = useState(true); const [liked, setLiked] = useState(false); const [dn, setDn] = useState("");
  const P = (k: string) => ({ onPointerDown: () => setDn(k), onPointerUp: () => setDn(""), onPointerLeave: () => setDn("") });
  return (
    <GlassLayer height={210}>
      <div className="gp-col gp-center" style={{ paddingTop: 24, gap: 16 }}>
        <div className="gp-row" style={{ gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="gp-btn" data-glass="lens" data-z="1" {...P("a")} style={{ transform: dn === "a" ? "scale(.96)" : "" }}>Continue</button>
          <button className="gp-btn ghost" data-glass="panel" {...P("b")} style={{ transform: dn === "b" ? "scale(.96)" : "" }}>Cancel</button>
          <button className="gp-ico round" data-glass="lens" data-z="1" aria-pressed={liked} aria-label="Like" onClick={() => setLiked(!liked)} {...P("c")} style={{ transform: dn === "c" ? "scale(1.12,.94)" : "", color: liked ? "#7dd3fc" : "" }}><Ico n="heart" /></button>
        </div>
        <button role="switch" aria-checked={sw} className="gp-switch" data-glass={sw ? "blue" : "panel"} onClick={() => setSw(!sw)} aria-label="Switch">
          <span className="gp-knob" data-glass="lens" data-z="1" style={{ transform: `translateX(${sw ? 22 : 0}px)` }} />
        </button>
      </div>
    </GlassLayer>
  );
}
/* 6. Music player */
export function GlassMusicPlayerPage() {
  const [play, setPlay] = useState(false); const [pos, setPos] = useState(0.3); const tr = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!play) return; const t = setInterval(() => setPos((p) => (p >= 1 ? 0 : p + 0.004)), 100); return () => clearInterval(t); }, [play]);
  const seek = (e: React.PointerEvent) => { const r = tr.current!.getBoundingClientRect(); setPos(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))); };
  const fmt = (x: number) => { const s = Math.round(x * 214); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  return (
    <GlassLayer height={340}>
      <div className="gp-card" data-glass="panel" data-r="26">
        <div className={"gp-disc" + (play ? " spin" : "")} aria-hidden="true"><i /></div>
        <div className="gp-meta"><b>Golden Hour</b><span>Maya Studio</span></div>
        <div ref={tr} className="gp-track" role="slider" aria-valuenow={Math.round(pos * 100)} aria-label="Seek" tabIndex={0} onPointerDown={(e) => { (e.currentTarget as any).setPointerCapture(e.pointerId); seek(e); }} onPointerMove={(e) => e.buttons && seek(e)}
          onKeyDown={(e) => { if (e.key === "ArrowRight") setPos(Math.min(1, pos + 0.05)); if (e.key === "ArrowLeft") setPos(Math.max(0, pos - 0.05)); }}>
          <span className="gp-fill" style={{ width: pos * 100 + "%" }} />
          <span className="gp-thumb" data-glass="lens" data-z="1" style={{ left: `calc(${pos * 100}% - 11px)` }} />
        </div>
        <div className="gp-times"><span>{fmt(pos)}</span><span>3:34</span></div>
        <div className="gp-row gp-center" style={{ gap: 14 }}>
          <button className="gp-ico" aria-label="Previous" onClick={() => setPos(0)}><Ico n="prev" /></button>
          <button className="gp-ico big" data-glass="lens" data-z="1" aria-label={play ? "Pause" : "Play"} onClick={() => setPlay(!play)}><Ico n={play ? "pause" : "play"} /></button>
          <button className="gp-ico" aria-label="Next" onClick={() => setPos(0)}><Ico n="next" /></button>
        </div>
      </div>
    </GlassLayer>
  );
}
/* 7. Dock with magnification */
export function GlassDockPage() {
  const apps = ["home", "folder", "mail", "cam", "chat", "gear"]; const [mx, setMx] = useState<number | null>(null); const [bounce, setBounce] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const sc = (i: number) => { if (mx == null || !ref.current) return 1; const w = 46, cx = 10 + i * w + w / 2; return 1 + 0.55 * Math.max(0, 1 - Math.abs(mx - cx) / 90); };
  return (
    <GlassLayer height={150}>
      <div className="gp-row gp-center" style={{ paddingTop: 44 }}>
        <div ref={ref} className="gp-dock" data-glass="panel" onPointerMove={(e) => setMx(e.clientX - ref.current!.getBoundingClientRect().left)} onPointerLeave={() => setMx(null)}>
          {apps.map((n, i) => (
            <button key={n} className="gp-app" aria-label={n} data-glass="lens" data-z="1" onClick={() => { setBounce(i); setTimeout(() => setBounce(-1), 380); }}
              style={{ transform: `translateY(${bounce === i ? -14 : -(sc(i) - 1) * 14}px) scale(${sc(i)})`, transformOrigin: "bottom center" }}><Ico n={n} /></button>
          ))}
        </div>
      </div>
    </GlassLayer>
  );
}
/* 8. Control center */
export function GlassControlCenterPage() {
  const [t, setT] = useState({ wifi: true, moon: false, bolt: true, bell: false }); const [v, setV] = useState([0.6, 0.35]);
  const Slider = ({ i, icon }: { i: number; icon: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const set = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(); const n = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height)); setV((a) => a.map((x, k) => (k === i ? n : x))); };
    return (
      <div ref={ref} className="gp-vs" data-glass="panel" role="slider" aria-valuenow={Math.round(v[i] * 100)} aria-label={icon === "sun" ? "Brightness" : "Volume"} onPointerDown={(e) => { (e.currentTarget as any).setPointerCapture(e.pointerId); set(e); }} onPointerMove={(e) => e.buttons && set(e)}>
        <span className="gp-vfill" data-glass="blue" data-z="1" style={{ height: `calc(${v[i] * 100}% - 0px)`, minHeight: 20 }} />
        <span className="gp-vic"><Ico n={icon} /></span>
      </div>
    );
  };
  return (
    <GlassLayer height={250}>
      <div className="gp-cc" data-glass="panel" data-r="28">
        <div className="gp-grid2">
          {(Object.keys(t) as (keyof typeof t)[]).map((k) => (
            <button key={k} className="gp-tog" aria-pressed={t[k]} aria-label={k} data-glass={t[k] ? "blue" : "lens"} data-z="1" onClick={() => setT({ ...t, [k]: !t[k] })}><Ico n={k} /></button>
          ))}
        </div>
        <Slider i={0} icon="sun" /><Slider i={1} icon="play" />
      </div>
    </GlassLayer>
  );
}
/* 9. Color picker */
export function GlassColorPickerPage() {
  const [h, setH] = useState(200); const [sat, setSat] = useState(0.7); const [val, setVal] = useState(0.9); const sq = useRef<HTMLDivElement>(null), hu = useRef<HTMLDivElement>(null);
  const sw = ["#38bdf8", "#f97316", "#facc15", "#34d399", "#fb7185", "#ffffff"];
  const hsv2hex = (h: number, s: number, v: number) => { const f = (n: number) => { const k = (n + h / 60) % 6; const x = v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); return Math.round(x * 255).toString(16).padStart(2, "0"); }; return "#" + f(5) + f(3) + f(1); };
  const hex = hsv2hex(h, sat, val);
  const mv = (e: React.PointerEvent) => { const r = sq.current!.getBoundingClientRect(); setSat(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))); setVal(Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height))); };
  const mh = (e: React.PointerEvent) => { const r = hu.current!.getBoundingClientRect(); setH(Math.min(359, Math.max(0, ((e.clientX - r.left) / r.width) * 360))); };
  return (
    <GlassLayer height={290}>
      <div className="gp-cp" data-glass="panel" data-r="26">
        <div ref={sq} className="gp-sq" style={{ background: `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${h},100%,50%))` }} onPointerDown={(e) => { (e.currentTarget as any).setPointerCapture(e.pointerId); mv(e); }} onPointerMove={(e) => e.buttons && mv(e)}>
          <span className="gp-puck" data-glass="lens" data-z="1" style={{ left: `calc(${sat * 100}% - 13px)`, top: `calc(${(1 - val) * 100}% - 13px)` }} />
        </div>
        <div ref={hu} className="gp-hue" onPointerDown={(e) => { (e.currentTarget as any).setPointerCapture(e.pointerId); mh(e); }} onPointerMove={(e) => e.buttons && mh(e)}>
          <span className="gp-puck sm" data-glass="lens" data-z="1" style={{ left: `calc(${(h / 360) * 100}% - 11px)` }} />
        </div>
        <div className="gp-row" style={{ gap: 8, alignItems: "center" }}>
          {sw.map((c) => <button key={c} className="gp-sw" aria-label={c} style={{ background: c }} onClick={() => { const n = parseInt(c.slice(1), 16); const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let hh = 0; if (d) hh = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; setH(hh * 60); setSat(mx ? d / mx : 0); setVal(mx); }} />)}
          <code className="gp-hex" style={{ borderColor: hex }}>{hex.toUpperCase()}</code>
        </div>
      </div>
    </GlassLayer>
  );
}
/* 10. Notifications stack */
export function GlassNotificationsPage() {
  const seed = [["Gallery ready", "Lakeside gallery is ready to share.", "now"], ["New comment", "Priya liked your frame 24.", "2m"], ["Backup done", "128 photos synced.", "1h"]];
  const [items, setItems] = useState(seed.map((x, i) => ({ id: i, t: x[0], b: x[1], w: x[2], out: false })));
  const dismiss = (id: number) => { setItems((a) => a.map((x) => (x.id === id ? { ...x, out: true } : x))); setTimeout(() => setItems((a) => a.filter((x) => x.id !== id)), 300); };
  const [n, setN] = useState(3);
  return (
    <GlassLayer height={370}>
      <div className="gp-col" style={{ padding: "16px 14px", gap: 10, alignItems: "stretch" }}>
        {items.map((x) => (
          <div key={x.id} className="gp-note" data-glass="panel" data-r="20" style={{ opacity: x.out ? 0 : 1, transform: x.out ? "translateX(40px)" : "" }}>
            <div><b>{x.t}</b><span>{x.b}</span></div><time>{x.w}</time>
            <button className="gp-x" aria-label="Dismiss" onClick={() => dismiss(x.id)}><Ico n="x" /></button>
          </div>
        ))}
        <div className="gp-row gp-center" style={{ gap: 10 }}>
          <button className="gp-btn" data-glass="lens" data-z="1" onClick={() => { setItems((a) => [{ id: n, t: "New alert " + n, b: "Just arrived.", w: "now", out: false }, ...a].slice(0, 4)); setN(n + 1); }}>Add</button>
          <button className="gp-btn ghost" data-glass="panel" onClick={() => items.forEach((x) => dismiss(x.id))}>Clear all</button>
        </div>
      </div>
    </GlassLayer>
  );
}
/* 11. Sidebar with moving selection blob */
export function GlassSidebarPage() {
  const it = [["home", "Dashboard"], ["folder", "Projects"], ["chat", "Messages"], ["gear", "Settings"]]; const [a, setA] = useState(0);
  return (
    <GlassLayer height={250}>
      <div className="gp-row" style={{ padding: 14, gap: 12, alignItems: "stretch", height: "100%", boxSizing: "border-box" }}>
        <nav className="gp-rail" data-glass="panel" data-r="22">
          <span className="gp-blob v" data-glass="lens" data-z="1" style={{ transform: `translateY(${a * 46}px)` }} />
          {it.map(([ic, l], i) => <button key={l} className={"gp-side" + (a === i ? " on" : "")} onClick={() => setA(i)}><Ico n={ic} /><span>{l}</span></button>)}
        </nav>
        <section className="gp-pane"><h4>{it[a][1]}</h4><p>{["12 shoots this month, 3 awaiting delivery.", "Lakeside, Studio 5, Harbour Day.", "4 unread from clients.", "Theme, storage and notifications."][a]}</p></section>
      </div>
    </GlassLayer>
  );
}
