"use client";

import * as React from "react";
import "./BackgroundsFamily.css";

/* ------------------------------------------------------------------ */
/* Shared stage: every background renders inside a framed preview      */
/* box with a small sample heading so usage is obvious.                */
/* ------------------------------------------------------------------ */

function Stage({
  children,
  label,
  dark,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`gu-bg-stage ${dark ? "gu-bg-ink" : ""} ${className}`}
      role="img"
      aria-label={label}
    >
      {children}
    </div>
  );
}

function Sample({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="gu-bg-sample">
      <p className="gu-bg-sample-title">{title}</p>
      <p className="gu-bg-sample-sub">{sub}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v01 · AuroraBackground — slow drifting light blobs, premium blue    */
/* ------------------------------------------------------------------ */

export function AuroraBackground() {
  return (
    <Stage label="Aurora background">
      <div className="gu-bg-aurora" aria-hidden="true">
        <span className="gu-bg-aurora-blob gu-bg-aurora-a" />
        <span className="gu-bg-aurora-blob gu-bg-aurora-b" />
        <span className="gu-bg-aurora-blob gu-bg-aurora-c" />
      </div>
      <Sample title="Calm, layered light" sub="A soft aurora that never fights your content." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v02 · GridLinesBackground — fine grid fading toward the middle      */
/* ------------------------------------------------------------------ */

export function GridLinesBackground() {
  return (
    <Stage label="Grid lines background">
      <div className="gu-bg-grid" aria-hidden="true" />
      <Sample title="Engineering grid" sub="Hairline grid with a soft centre fade." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v03 · DotFieldBackground — dotted canvas with a radial reveal       */
/* ------------------------------------------------------------------ */

export function DotFieldBackground() {
  return (
    <Stage label="Dot field background">
      <div className="gu-bg-dots" aria-hidden="true" />
      <Sample title="Dot field" sub="Even dots that dissolve toward the edges." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v04 · BeamsBackground — diagonal beams sweeping across the stage    */
/* ------------------------------------------------------------------ */

export function BeamsBackground() {
  return (
    <Stage label="Light beams background" dark>
      <div className="gu-bg-beams" aria-hidden="true">
        <span className="gu-bg-beam gu-bg-beam-1" />
        <span className="gu-bg-beam gu-bg-beam-2" />
        <span className="gu-bg-beam gu-bg-beam-3" />
      </div>
      <Sample title="Moving beams" sub="Slow diagonal light for dark hero sections." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v05 · StarfieldBackground — twinkling stars, generated once         */
/* ------------------------------------------------------------------ */

const STAR_SEED = Array.from({ length: 42 }, (_, i) => ({
  left: (i * 61 + 13) % 100,
  top: (i * 37 + 7) % 100,
  size: 1 + ((i * 7) % 3) * 0.6,
  delay: ((i * 29) % 40) / 10,
  dur: 2.4 + ((i * 11) % 30) / 10,
}));

export function StarfieldBackground() {
  return (
    <Stage label="Starfield background" dark>
      <div className="gu-bg-stars" aria-hidden="true">
        {STAR_SEED.map((s, i) => (
          <span
            key={i}
            className="gu-bg-star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.dur}s`,
            }}
          />
        ))}
      </div>
      <Sample title="Night starfield" sub="Forty-two quiet stars, pure CSS twinkle." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v06 · WavesBackground — two layered waves drifting sideways         */
/* ------------------------------------------------------------------ */

export function WavesBackground() {
  return (
    <Stage label="Waves background" className="gu-bg-stage-end">
      <div className="gu-bg-waves" aria-hidden="true">
        <svg className="gu-bg-wave gu-bg-wave-a" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C200,110 400,10 600,60 C800,110 1000,10 1200,60 L1200,120 L0,120 Z" />
        </svg>
        <svg className="gu-bg-wave gu-bg-wave-b" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,70 C220,20 420,110 640,60 C860,10 1040,100 1200,55 L1200,120 L0,120 Z" />
        </svg>
      </div>
      <Sample title="Layered waves" sub="Two tides moving at different speeds." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v07 · MeshGradientBackground — rotating conic mesh, blurred         */
/* ------------------------------------------------------------------ */

export function MeshGradientBackground() {
  return (
    <Stage label="Mesh gradient background">
      <div className="gu-bg-mesh" aria-hidden="true" />
      <Sample title="Mesh gradient" sub="A slow-turning blend of blue, sky and emerald." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v08 · SpotlightSweepBackground — conic beam rotating from centre    */
/* ------------------------------------------------------------------ */

export function SpotlightSweepBackground() {
  return (
    <Stage label="Spotlight sweep background" dark>
      <div className="gu-bg-sweep" aria-hidden="true" />
      <Sample title="Sweeping spotlight" sub="One beam circling behind the headline." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v09 · ConstellationBackground — linked stars that pulse gently      */
/* ------------------------------------------------------------------ */

const CONST_NODES = [
  { x: 12, y: 26 }, { x: 26, y: 60 }, { x: 38, y: 22 }, { x: 52, y: 48 },
  { x: 64, y: 18 }, { x: 74, y: 58 }, { x: 86, y: 32 }, { x: 46, y: 76 }, { x: 68, y: 82 },
];
const CONST_LINKS = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6], [3, 7], [5, 8], [6, 8]];

export function ConstellationBackground() {
  return (
    <Stage label="Constellation background" dark>
      <svg className="gu-bg-const" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {CONST_LINKS.map(([a, b], i) => (
          <line
            key={i}
            x1={CONST_NODES[a].x} y1={CONST_NODES[a].y}
            x2={CONST_NODES[b].x} y2={CONST_NODES[b].y}
            className="gu-bg-const-line"
          />
        ))}
        {CONST_NODES.map((n, i) => (
          <circle
            key={i}
            cx={n.x} cy={n.y} r={0.9}
            className="gu-bg-const-node"
            style={{ animationDelay: `${(i % 5) * 0.6}s` }}
          />
        ))}
      </svg>
      <Sample title="Constellation" sub="Nine stars, ten quiet links, one night sky." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v10 · TopographyBackground — layered contour rings                  */
/* ------------------------------------------------------------------ */

export function TopographyBackground() {
  return (
    <Stage label="Topography background">
      <svg className="gu-bg-topo" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            className="gu-bg-topo-line"
            d={`M-20 ${48 + i * 38} C 60 ${18 + i * 38}, 120 ${78 + i * 38}, 200 ${48 + i * 38} S 340 ${18 + i * 38}, 420 ${52 + i * 38}`}
          />
        ))}
      </svg>
      <Sample title="Topography" sub="Contour lines drawn straight from your theme ink." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v11 · SunriseBackground — warm horizon glow rising on a loop        */
/* ------------------------------------------------------------------ */

export function SunriseBackground() {
  return (
    <Stage label="Sunrise background">
      <div className="gu-bg-sunrise" aria-hidden="true">
        <span className="gu-bg-sun" />
      </div>
      <Sample title="Slow sunrise" sub="An amber glow breathing over the fold." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v12 · RainfallBackground — thin lines of rain on a night stage      */
/* ------------------------------------------------------------------ */

const RAIN_DROPS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 9) % 100,
  delay: ((i * 23) % 40) / 10,
  dur: 1.1 + ((i * 13) % 9) / 10,
  h: 26 + ((i * 17) % 30),
}));

export function RainfallBackground() {
  return (
    <Stage label="Rainfall background" dark>
      <div className="gu-bg-rain" aria-hidden="true">
        {RAIN_DROPS.map((d, i) => (
          <span
            key={i}
            className="gu-bg-raindrop"
            style={{
              left: `${d.left}%`,
              height: d.h,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.dur}s`,
            }}
          />
        ))}
      </div>
      <Sample title="Night rain" sub="Twenty-six threads of rain, all CSS." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v13 · HorizonLinesBackground — lines running to a vanishing point   */
/* ------------------------------------------------------------------ */

export function HorizonLinesBackground() {
  return (
    <Stage label="Horizon lines background">
      <div className="gu-bg-horizon" aria-hidden="true" />
      <Sample title="Vanishing point" sub="A floor of lines rushing to the horizon." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v14 · CircuitBackground — traces and pads like a quiet circuit      */
/* ------------------------------------------------------------------ */

export function CircuitBackground() {
  return (
    <Stage label="Circuit background">
      <svg className="gu-bg-circuit" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[
          "M20 40 H120 V100 H220",
          "M60 200 V140 H180 V90",
          "M300 30 V80 H360",
          "M260 210 V160 H340 V120",
          "M40 120 H90",
          "M320 190 H380",
        ].map((d, i) => (
          <path key={i} d={d} className="gu-bg-circuit-trace" />
        ))}
        {[
          [120, 40], [220, 100], [60, 200], [180, 90], [300, 30], [360, 80], [340, 120], [260, 210], [90, 120], [320, 190],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} className="gu-bg-circuit-pad" style={{ animationDelay: `${(i % 4) * 0.7}s` }} />
        ))}
      </svg>
      <Sample title="Circuit traces" sub="Signals laid out with a steady hand." />
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* v15 · SnowfallBackground — slow drifting flakes on a night stage    */
/* ------------------------------------------------------------------ */

const FLAKES = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 41 + 7) % 100,
  size: 2 + ((i * 7) % 4),
  delay: ((i * 19) % 60) / 10,
  dur: 6 + ((i * 11) % 50) / 10,
  drift: ((i * 13) % 30) - 15,
}));

export function SnowfallBackground() {
  return (
    <Stage label="Snowfall background" dark>
      <div className="gu-bg-snow" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            className="gu-bg-flake"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.dur}s`,
              ["--drift" as string]: `${f.drift}px`,
            }}
          />
        ))}
      </div>
      <Sample title="First snow" sub="Thirty flakes, each with its own pace." />
    </Stage>
  );
}

/* =========================================================
   PulseRingsBackground
   Concentric rings radiating out from a point, radar style.
   ========================================================= */
export interface PulseRingsBackgroundProps {
  color?: string;
  rings?: number;
  speed?: number;
  cx?: number;
  cy?: number;
  opacity?: number;
  className?: string;
}
export function PulseRingsBackground({
  color = 'var(--goat-primary, #2563eb)',
  rings = 5,
  speed = 4,
  cx = 50,
  cy = 50,
  opacity = 0.45,
  className = '',
}: PulseRingsBackgroundProps) {
  return (
    <Stage label="Pulse rings background">
      <div className={`goat-pulse-rings ${className}`} aria-hidden="true">
        {Array.from({ length: rings }, (_, i) => (
          <span
            key={i}
            className="goat-pulse-ring"
            style={{
              left: `${cx}%`,
              top: `${cy}%`,
              borderColor: color,
              opacity,
              animationDelay: `${(speed / rings) * i}s`,
              animationDuration: `${speed}s`,
            }}
          />
        ))}
      </div>
      <Sample title="Radar pulse" sub="Rings radiating from a steady centre." />
    </Stage>
  );
}

/* =========================================================
   BokehBackground
   Soft out-of-focus light orbs drifting slowly.
   ========================================================= */
export interface BokehBackgroundProps {
  colors?: string[];
  orbs?: number;
  blur?: number;
  opacity?: number;
  className?: string;
}
export function BokehBackground({
  colors = ['var(--goat-primary, #2563eb)', 'var(--goat-accent, #0891b2)', 'var(--goat-muted, #94a3b8)'],
  orbs = 8,
  blur = 28,
  opacity = 0.5,
  className = '',
}: BokehBackgroundProps) {
  const items = React.useMemo(
    () =>
      Array.from({ length: orbs }, (_, i) => ({
        left: `${(i * 137) % 100}%`,
        top: `${(i * 61 + 20) % 100}%`,
        size: 90 + ((i * 53) % 120),
        color: colors[i % colors.length],
        duration: 12 + ((i * 7) % 10),
        delay: -(i * 3.3),
        drift: 30 + ((i * 29) % 50),
      })),
    [orbs, colors],
  );
  return (
    <Stage label="Bokeh background">
      <div className={`goat-bokeh ${className}`} aria-hidden="true" style={{ filter: `blur(${blur}px)` }}>
        {items.map((o, i) => (
          <span
            key={i}
            className="goat-bokeh-orb"
            style={{
              left: o.left,
              top: o.top,
              width: o.size,
              height: o.size,
              background: o.color,
              opacity,
              animationDuration: `${o.duration}s`,
              animationDelay: `${o.delay}s`,
              ['--goat-bokeh-drift' as string]: `${o.drift}px`,
            }}
          />
        ))}
      </div>
      <Sample title="Soft focus" sub="Out-of-focus light drifting behind your content." />
    </Stage>
  );
}

/* =========================================================
   CrosshatchBackground — fine diagonal hairlines, both ways
   ========================================================= */
export interface CrosshatchBackgroundProps {
  color?: string;
  size?: number;
  opacity?: number;
  className?: string;
}
export function CrosshatchBackground({
  color = 'var(--goat-ink, #0f172a)',
  size = 14,
  opacity = 0.07,
  className = '',
}: CrosshatchBackgroundProps) {
  return (
    <Stage label="Crosshatch background">
      <div
        className={`goat-crosshatch ${className}`}
        aria-hidden="true"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 1px, transparent ${size}px), repeating-linear-gradient(-45deg, ${color} 0, ${color} 1px, transparent 1px, transparent ${size}px)`,
          opacity,
        }}
      />
      <Sample title="Crosshatch" sub="Two sets of hairlines, drawn at forty-five degrees." />
    </Stage>
  );
}

/* =========================================================
   NoiseTextureBackground — fine paper grain, zero images
   ========================================================= */
export function NoiseTextureBackground() {
  return (
    <Stage label="Noise texture background">
      <div className="gu-bg-noise" aria-hidden="true" />
      <Sample title="Quiet texture" sub="Paper grain that keeps flat sections from feeling empty." />
    </Stage>
  );
}

/* =========================================================
   DiagonalStripesBackground — hairline stripes, soft centre fade
   ========================================================= */
export function DiagonalStripesBackground() {
  return (
    <Stage label="Diagonal stripes background">
      <div className="gu-bg-stripes" aria-hidden="true" />
      <Sample title="Drafting lines" sub="Hairline diagonals that fade before they reach your words." />
    </Stage>
  );
}

/* =========================================================
   CornerBracketsBackground — survey-frame corner ticks
   ========================================================= */
export function CornerBracketsBackground() {
  return (
    <Stage label="Corner brackets background">
      <div className="gu-bg-brackets" aria-hidden="true">
        <span className="gu-bg-bracket gu-bg-bracket-tl" />
        <span className="gu-bg-bracket gu-bg-bracket-tr" />
        <span className="gu-bg-bracket gu-bg-bracket-bl" />
        <span className="gu-bg-bracket gu-bg-bracket-br" />
      </div>
      <Sample title="Survey frame" sub="Corner ticks give flat sections a measured, engineered edge." />
    </Stage>
  );
}

/* =========================================================
   PlusGridBackground — plus-sign lattice, theme-adaptive
   ========================================================= */
export function PlusGridBackground() {
  return (
    <Stage label="Plus grid background">
      <div className="gu-bg-plusgrid" aria-hidden="true" />
      <Sample title="Plus grid" sub="A plus-sign lattice that reads technical without going full blueprint." />
    </Stage>
  );
}

/* =========================================================
   IsometricGridBackground — three-axis iso linework
   ========================================================= */
export function IsometricGridBackground() {
  return (
    <Stage label="Isometric grid background">
      <div className="gu-bg-isogrid" aria-hidden="true" />
      <Sample title="Isometric grid" sub="Three-axis linework with quiet engineering energy." />
    </Stage>
  );
}
