"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import "./HeroFamily.css";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Chevron() {
  return (
    <svg
      className="gu-hr-chev"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

function CTAs({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <div className="gu-hr-ctas">
      <a className="gu-hr-btn gu-hr-btn-primary" href="#get-started">
        {primary}
        <Chevron />
      </a>
      <a className="gu-hr-btn gu-hr-btn-ghost" href="#components">
        {secondary}
      </a>
    </div>
  );
}

function Headline({ text }: { text: string }) {
  return <h1 className="gu-hr-title gu-hr-reveal">{text}</h1>;
}

/* ------------------------------------------------------------------ */
/* v01 · AuroraHero — editorial: rule + index rail, offset plates      */
/* ------------------------------------------------------------------ */

export function AuroraHero() {
  return (
    <section className="gu-hr gu-hr-edit" aria-label="Aurora hero">
      <div className="gu-hr-plates" aria-hidden="true">
        <span className="gu-hr-plate gu-hr-plate-a" />
        <span className="gu-hr-plate gu-hr-plate-b" />
      </div>
      <div className="gu-hr-edit-main">
        <div className="gu-hr-rule">
          <span>No. 01</span>
          <span>Component library</span>
        </div>
        <Headline text="Interfaces that feel effortless" />
        <p className="gu-hr-sub">
          Copy a component, paste it into your project, and move on. No installs, no
          config, no lock-in.
        </p>
        <CTAs primary="Browse components" secondary="Get started" />
      </div>
      <aside className="gu-hr-edit-rail">
        <div className="gu-hr-rail-row">
          <span className="gu-hr-rail-num">692</span>
          <span className="gu-hr-rail-label">Components</span>
        </div>
        <div className="gu-hr-rail-row">
          <span className="gu-hr-rail-num">25</span>
          <span className="gu-hr-rail-label">Families</span>
        </div>
        <div className="gu-hr-rail-row">
          <span className="gu-hr-rail-num">38k</span>
          <span className="gu-hr-rail-label">Copies this month</span>
        </div>
      </aside>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v02 · SpotlightHero — headline + version card with changelog rows   */
/* ------------------------------------------------------------------ */

const VERSION_ROWS = [
  ["Effects", "12 new pieces"],
  ["Heroes", "17 layouts rebuilt"],
  ["Text", "19 animations tuned"],
];

export function SpotlightHero() {
  return (
    <section className="gu-hr gu-hr-duo" aria-label="Spotlight hero">
      <div className="gu-hr-duo-main">
        <span className="gu-hr-badge">
          <span className="gu-hr-badge-dot" /> v2.0 is live
        </span>
        <Headline text="One library. Every daily component." />
        <p className="gu-hr-sub">
          Buttons to dashboards, each one tested at phone, tablet and desktop widths in
          light and dark.
        </p>
        <CTAs primary="See what is new" secondary="Browse all" />
      </div>
      <aside className="gu-hr-version">
        <p className="gu-hr-version-head">In this release</p>
        {VERSION_ROWS.map(([k, v]) => (
          <div key={k} className="gu-hr-version-row">
            <span className="gu-hr-version-key">{k}</span>
            <span className="gu-hr-version-val">{v}</span>
            <Chevron />
          </div>
        ))}
      </aside>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v03 · GridOrbHero — blueprint: full grid, corner instrument         */
/* ------------------------------------------------------------------ */

export function GridOrbHero() {
  return (
    <section className="gu-hr gu-hr-blue" aria-label="Grid hero">
      <div className="gu-hr-blue-grid" aria-hidden="true" />
      <div className="gu-hr-blue-rings" aria-hidden="true">
        <span className="gu-hr-ring gu-hr-ring-1" />
        <span className="gu-hr-ring gu-hr-ring-2" />
        <span className="gu-hr-ring-dot" />
      </div>
      <div className="gu-hr-blue-main">
        <p className="gu-hr-index">48px module / 4px rhythm</p>
        <Headline text="Built on a grid, finished by hand" />
        <p className="gu-hr-sub">
          A strict rhythm under everything, so the pieces you copy always line up.
        </p>
        <CTAs primary="Start building" secondary="View the grid" />
      </div>
      <div className="gu-hr-blue-ticks" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className={i % 4 === 0 ? "is-major" : ""} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v04 · ParticlesHero — copy up top, ticker field along the floor     */
/* ------------------------------------------------------------------ */

const PARTICLE_SEED = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53 + 7) % 100,
  size: 3 + ((i * 7) % 4),
  delay: ((i * 31) % 70) / 10,
  dur: 6 + ((i * 13) % 40) / 10,
}));

export function ParticlesHero() {
  return (
    <section className="gu-hr gu-hr-tick" aria-label="Particles hero">
      <div className="gu-hr-tick-main">
        <p className="gu-hr-eyebrow">Lightweight by rule</p>
        <Headline text="Small pieces, big momentum" />
        <p className="gu-hr-sub">
          Every component stays light, so your pages stay fast on real phones.
        </p>
        <CTAs primary="Explore the library" secondary="Why lightweight" />
      </div>
      <div className="gu-hr-tick-field" aria-hidden="true">
        {PARTICLE_SEED.map((p, i) => (
          <span
            key={i}
            className="gu-hr-particle"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v05 · RotatingWordHero — rotating term with a static word index     */
/* ------------------------------------------------------------------ */

const ROTATE_WORDS = ["dashboards", "landing pages", "checkout flows", "admin panels"];

export function RotatingWordHero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ROTATE_WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="gu-hr gu-hr-rotate" aria-label="Rotating word hero">
      <div className="gu-hr-rotate-main">
        <p className="gu-hr-eyebrow">One library, every surface</p>
        <h1 className="gu-hr-title">
          Ship{" "}
          <span className="gu-hr-rotate-frame">
            <span key={i} className="gu-hr-rotate-word">
              {ROTATE_WORDS[i]}
            </span>
          </span>
          <br />
          without the blank page.
        </h1>
        <p className="gu-hr-sub">
          Sections arrive composed and themed. You wire the data, keep the credit.
        </p>
        <CTAs primary="Browse sections" secondary="See examples" />
      </div>
      <div className="gu-hr-rotate-index" aria-hidden="true">
        {ROTATE_WORDS.map((w, k) => (
          <span key={w} className={`gu-hr-rotate-chip ${k === i ? "is-on" : ""}`}>
            {w}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v06 · AnnouncementHero — copy left, capture card right              */
/* ------------------------------------------------------------------ */

export function AnnouncementHero() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="gu-hr gu-hr-duo" aria-label="Announcement hero">
      <div className="gu-hr-duo-main">
        <a className="gu-hr-badge gu-hr-badge-link" href="#changelog">
          <span className="gu-hr-badge-dot" /> New: text animation family <Chevron />
        </a>
        <Headline text="The component library that stays out of your way" />
        <p className="gu-hr-sub">
          Get one email when a new family lands. No noise, unsubscribe anytime.
        </p>
      </div>
      <div className="gu-hr-capture">
        {done ? (
          <p className="gu-hr-capture-note">You are on the list. First note lands Friday.</p>
        ) : (
          <form
            className="gu-hr-capture-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setDone(true);
            }}
          >
            <input
              className="gu-hr-input"
              type="email"
              required
              placeholder="you@work.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button className="gu-hr-btn gu-hr-btn-primary" type="submit">
              Notify me
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v07 · WaveHero — copy top-left, twin tides along the floor          */
/* ------------------------------------------------------------------ */

export function WaveHero() {
  return (
    <section className="gu-hr gu-hr-wavehero" aria-label="Wave hero">
      <div className="gu-hr-wavehero-main">
        <p className="gu-hr-eyebrow">Sections, not snippets</p>
        <Headline text="Ride the wave, skip the boilerplate" />
        <p className="gu-hr-sub">
          Heroes, pricing, footers and flows, copied as one piece, themed by your tokens.
        </p>
        <CTAs primary="See sections" secondary="How theming works" />
      </div>
      <div className="gu-hr-waves" aria-hidden="true">
        <svg className="gu-hr-wave gu-hr-wave-a" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C200,110 400,10 600,60 C800,110 1000,10 1200,60 L1200,120 L0,120 Z" />
        </svg>
        <svg className="gu-hr-wave gu-hr-wave-b" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,70 C220,20 420,110 640,60 C860,10 1040,100 1200,55 L1200,120 L0,120 Z" />
        </svg>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v08 · StarryHero — masthead with daylight sparkles                  */
/* ------------------------------------------------------------------ */

const HERO_STARS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 59 + 17) % 100,
  top: (i * 41 + 5) % 78,
  size: 2 + ((i * 5) % 3),
  delay: ((i * 23) % 40) / 10,
  dur: 2.6 + ((i * 17) % 30) / 10,
}));

export function StarryHero() {
  return (
    <section className="gu-hr gu-hr-mast" aria-label="Starry hero">
      <div className="gu-hr-stars" aria-hidden="true">
        {HERO_STARS.map((s, i) => (
          <span
            key={i}
            className="gu-hr-star"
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
      <div className="gu-hr-mast-top">
        <span>GOAT / UI</span>
        <span>EST. 2026</span>
      </div>
      <div className="gu-hr-mast-main">
        <Headline text="Reach for something greater" />
        <p className="gu-hr-sub">
          Daylight sparkles behind your boldest headline, all on theme tokens.
        </p>
        <CTAs primary="Get started" secondary="Star on GitHub" />
      </div>
      <div className="gu-hr-mast-bottom" aria-hidden="true" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v09 · SplitScreenHero — copy left, framed app preview right         */
/* ------------------------------------------------------------------ */

export function SplitScreenHero() {
  return (
    <section className="gu-hr gu-hr-split" aria-label="Split screen hero">
      <div className="gu-hr-split-copy">
        <p className="gu-hr-eyebrow">Design once, paste anywhere</p>
        <Headline text="Design once, paste anywhere" />
        <p className="gu-hr-sub">
          Every section reads your theme tokens, so the same paste fits your brand on the
          first try.
        </p>
        <CTAs primary="Copy a section" secondary="Theming guide" />
      </div>
      <div className="gu-hr-split-preview" aria-hidden="true">
        <div className="gu-hr-split-bar">
          <span /> <span /> <span />
        </div>
        <div className="gu-hr-split-body">
          <div className="gu-hr-split-side">
            <i /> <i /> <i /> <i />
          </div>
          <div className="gu-hr-split-content">
            <b />
            <i />
            <i />
            <div className="gu-hr-split-cards">
              <em /> <em />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v10 · ChipMarqueeHero — left copy, family chips streaming below     */
/* ------------------------------------------------------------------ */

const CHIPS = ["Buttons", "Modals", "Forms", "Tables", "Toasts", "Tabs", "Cards", "Navbars", "Charts", "Loaders"];

export function ChipMarqueeHero() {
  return (
    <section className="gu-hr gu-hr-chips" aria-label="Chip marquee hero">
      <div className="gu-hr-chips-main">
        <p className="gu-hr-eyebrow">Six hundred pieces, one language</p>
        <Headline text="Six hundred pieces, one language" />
        <p className="gu-hr-sub">
          Every family speaks the same tokens, so a card from us never fights a form from
          us.
        </p>
        <CTAs primary="Start with a family" secondary="See all components" />
      </div>
      <div className="gu-hr-chipstream" aria-hidden="true">
        <div className="gu-hr-chiptrack">
          {[...CHIPS, ...CHIPS].map((c, i) => (
            <span key={i} className="gu-hr-chip">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v11 · PanelHero — headline left, release checklist right            */
/* ------------------------------------------------------------------ */

const PANEL_ROWS = ["Backgrounds", "Text animation", "Effects", "Heroes"];

export function PanelHero() {
  return (
    <section className="gu-hr gu-hr-duo" aria-label="Panel hero">
      <div className="gu-hr-duo-main">
        <p className="gu-hr-eyebrow">New this week</p>
        <Headline text="Forty-seven pieces in motion" />
        <p className="gu-hr-sub">
          All reading your theme tokens, all tested on real screens.
        </p>
        <CTAs primary="See the new set" secondary="Changelog" />
      </div>
      <aside className="gu-hr-panel">
        {PANEL_ROWS.map((r, i) => (
          <div key={r} className="gu-hr-panel-row">
            <span className="gu-hr-panel-label">{r}</span>
            {i === 0 && <span className="gu-hr-panel-tag">New</span>}
            <Chevron />
          </div>
        ))}
      </aside>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v12 · LogoCloudHero — left copy, wordmark strip with dividers       */
/* ------------------------------------------------------------------ */

const LOGOS = ["Northwind", "Acme", "Lumen", "Vertex", "Halcyon"];

export function LogoCloudHero() {
  return (
    <section className="gu-hr gu-hr-logos" aria-label="Logo cloud hero">
      <div className="gu-hr-logos-main">
        <p className="gu-hr-eyebrow">In production</p>
        <Headline text="Quietly powering busy teams" />
        <p className="gu-hr-sub">
          From weekend projects to production dashboards, the same components hold up.
        </p>
        <CTAs primary="Join them" secondary="Read the stories" />
      </div>
      <div className="gu-hr-logostrip" aria-label="Teams using GOAT UI">
        {LOGOS.map((l) => (
          <span key={l} className="gu-hr-logo">
            {l}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v13 · TypingHero — typed line inside a mono chip, left aligned      */
/* ------------------------------------------------------------------ */

export function TypingHero({ line = "Components that write themselves into your app" }: { line?: string }) {
  const [n, setN] = useState(line.length);
  useEffect(() => {
    let cur = line.length;
    let dir = -1;
    const t = setInterval(() => {
      cur += dir;
      if (cur <= 0) dir = 1;
      if (cur >= line.length) dir = -1;
      setN(cur);
    }, 70);
    return () => clearInterval(t);
  }, [line]);
  return (
    <section className="gu-hr gu-hr-type" aria-label="Typing hero">
      <div className="gu-hr-type-main">
        <p className="gu-hr-eyebrow">Copy, paste, ship</p>
        <Headline text="The fastest way from zero to interface" />
        <p className="gu-hr-typechip" aria-label={line}>
          <span aria-hidden="true">
            {line.slice(0, n)}
            <span className="gu-hr-term-caret" />
          </span>
        </p>
        <CTAs primary="Start copying" secondary="How it works" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v14 · DualToneHero — solid primary slab beside a quiet half         */
/* ------------------------------------------------------------------ */

export function DualToneHero() {
  return (
    <section className="gu-hr gu-hr-dual" aria-label="Dual tone hero">
      <div className="gu-hr-dual-a">
        <p className="gu-hr-index gu-hr-index-light">Half bold</p>
        <h2 className="gu-hr-dual-title">Two tones,</h2>
      </div>
      <div className="gu-hr-dual-b">
        <p className="gu-hr-index">Half quiet</p>
        <h2 className="gu-hr-dual-title">one voice</h2>
        <p className="gu-hr-sub">
          A split backdrop that keeps contrast honest in both halves, no matter the theme.
        </p>
        <CTAs primary="See it themed" secondary="Copy the section" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v15 · AvatarStackHero — copy left, proof card right                 */
/* ------------------------------------------------------------------ */

const AVATARS = [
  { initials: "PK", tint: "hsl(var(--primary))" },
  { initials: "AR", tint: "hsl(199 89% 48%)" },
  { initials: "SM", tint: "hsl(160 84% 32%)" },
  { initials: "JT", tint: "hsl(24 90% 44%)" },
  { initials: "+9", tint: "hsl(var(--foreground))" },
];

export function AvatarStackHero() {
  return (
    <section className="gu-hr gu-hr-duo" aria-label="Avatar stack hero">
      <div className="gu-hr-duo-main">
        <Headline text="Loved by picky teams" />
        <p className="gu-hr-sub">
          The copy-paste library people reach for when the details have to be right.
        </p>
        <CTAs primary="Join them" secondary="Read the stories" />
      </div>
      <aside className="gu-hr-proof">
        <div className="gu-hr-avatars" aria-hidden="true">
          {AVATARS.map((a) => (
            <span key={a.initials} className="gu-hr-avatar" style={{ background: a.tint }}>
              {a.initials}
            </span>
          ))}
        </div>
        <div className="gu-hr-ratingrow" aria-label="Rated 4.9 out of 5">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 16 16" className="gu-hr-star-icon" aria-hidden="true">
              <path d="M8 1.6l2 4.1 4.5.6-3.3 3.1.8 4.5L8 11.8l-4 2.1.8-4.5L1.5 6.3l4.5-.6z" fill="currentColor" />
            </svg>
          ))}
          <span className="gu-hr-rating">4.9 from 2,100 builders</span>
        </div>
        <p className="gu-hr-quote">"The only library where the paste looked better than our mock."</p>
      </aside>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v16 · RetroGridHero — solid sun, rolling floor, bottom-left copy    */
/* ------------------------------------------------------------------ */

export function RetroGridHero() {
  return (
    <section className="gu-hr gu-hr-retro" aria-label="Retro grid hero">
      <div className="gu-hr-retro-sun" aria-hidden="true" />
      <div className="gu-hr-retro-floor" aria-hidden="true" />
      <div className="gu-hr-retro-main">
        <p className="gu-hr-index">Est. 2026</p>
        <Headline text="Old soul, new components" />
        <p className="gu-hr-sub">A perspective floor that scrolls toward you. Solid shapes only.</p>
        <CTAs primary="Enter the grid" secondary="How it works" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v17 · TerminalHero — copy left, live terminal right                 */
/* ------------------------------------------------------------------ */

const TERMINAL_LINES = ["$ npx goatui add button", "added Button to components/", "$ npx goatui add modal", "added Modal to components/"];

export function TerminalHero() {
  const [li, setLi] = useState(0);
  const [ch, setCh] = useState(0);
  useEffect(() => {
    const line = TERMINAL_LINES[li];
    if (ch < line.length) {
      const t = setTimeout(() => setCh((v) => v + 1), 34);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLi((v) => (v + 1) % TERMINAL_LINES.length);
      setCh(0);
    }, 1500);
    return () => clearTimeout(t);
  }, [li, ch]);
  return (
    <section className="gu-hr gu-hr-duo" aria-label="Terminal hero">
      <div className="gu-hr-duo-main">
        <p className="gu-hr-eyebrow">Zero install</p>
        <Headline text="One command, one component" />
        <p className="gu-hr-sub">Pull any piece straight into your project, themed by your tokens.</p>
        <CTAs primary="Try the CLI" secondary="Read the docs" />
      </div>
      <div className="gu-hr-term" aria-hidden="true">
        <div className="gu-hr-term-bar">
          <span /> <span /> <span />
        </div>
        <div className="gu-hr-term-body">
          {TERMINAL_LINES.slice(0, li).map((l, i) => (
            <p key={i} className={l.startsWith("$") ? "gu-hr-term-cmd" : "gu-hr-term-out"}>
              {l}
            </p>
          ))}
          <p className="gu-hr-term-cmd">
            {TERMINAL_LINES[li].slice(0, ch)}
            <span className="gu-hr-term-caret" />
          </p>
        </div>
      </div>
    </section>
  );
}
