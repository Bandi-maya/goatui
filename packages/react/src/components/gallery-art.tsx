/* Shared SVG subject art for the captioned gallery entries.
   Theme tokens are HSL channels, so always wrap var() in hsl(). Internal only. */
import * as React from "react";

const ART_STROKE = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const P = "hsl(var(--primary))";
const F = "hsl(var(--foreground))";
const M = "hsl(var(--muted))";
const MF = "hsl(var(--muted-foreground))";

export function StampArt({ kind }: { kind: number }) {
  const frame = <rect x="6" y="6" width="348" height="268" rx="4" {...ART_STROKE} stroke={F} strokeOpacity="0.25" strokeWidth="2" />;
  const bg = <rect width="360" height="280" fill={M} fillOpacity="0.5" />;
  switch (kind % 6) {
    case 0:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M0 220 L90 120 L150 190 L220 100 L300 200 L360 150 L360 280 L0 280 Z" fill={P} fillOpacity="0.15" />
        <path d="M0 220 L90 120 L150 190 L220 100 L300 200 L360 150" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <path d="M150 190 Q145 170 162 165 Q178 161 182 175 Q185 188 172 192 Q158 196 150 190 Z" fill={F} fillOpacity="0.8" />
        <circle cx="180" cy="163" r="7" fill={F} fillOpacity="0.8" />
        <path d="M186 162 L196 164 L186 167 Z" fill={P} />
        <path d="M150 186 Q138 190 132 182" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="4" />
      </svg>);
    case 1:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <circle cx="280" cy="70" r="26" fill={P} fillOpacity="0.35" />
        {[150, 185, 220].map((y) => (<path key={y} d={`M20 ${y} Q70 ${y - 14} 120 ${y} T220 ${y} T320 ${y} T420 ${y}`} {...ART_STROKE} stroke={P} strokeWidth="3" strokeOpacity={y === 185 ? 1 : 0.5} />))}
        <path d="M80 150 Q84 120 70 105 M80 150 Q80 118 95 100 M80 150 Q76 125 60 118 M80 150 L80 158" {...ART_STROKE} stroke={F} strokeOpacity="0.7" strokeWidth="3" />
        <ellipse cx="80" cy="96" rx="26" ry="12" fill={F} fillOpacity="0.2" />
      </svg>);
    case 2:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <circle cx="60" cy="60" r="20" fill={F} fillOpacity="0.25" />
        <rect x="70" y="130" width="220" height="60" rx="10" fill={P} fillOpacity="0.85" />
        {[92, 122, 152, 184, 216].map((x) => (<rect key={x} x={x} y="144" width="20" height="18" rx="3" fill={M} />))}
        <circle cx="110" cy="196" r="10" fill={F} /><circle cx="250" cy="196" r="10" fill={F} />
        <line x1="20" y1="212" x2="340" y2="212" {...ART_STROKE} stroke={F} strokeOpacity="0.4" strokeWidth="3" />
      </svg>);
    case 3:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M150 200 L150 130 Q180 95 210 130 L210 200" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M180 96 L180 76 M168 84 L192 84" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <circle cx="150" cy="216" r="18" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <circle cx="210" cy="216" r="18" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M120 200 L240 200" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <circle cx="180" cy="150" r="10" fill={P} fillOpacity="0.4" />
      </svg>);
    case 4:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M40 170 L120 80 L170 140 L230 60 L320 170" {...ART_STROKE} stroke={F} strokeOpacity="0.7" strokeWidth="3.5" />
        <path d="M212 76 L230 60 L246 78" {...ART_STROKE} stroke={M} strokeWidth="3.5" />
        <ellipse cx="180" cy="210" rx="120" ry="34" fill={P} fillOpacity="0.25" />
        <path d="M80 210 Q130 200 180 210 T280 210" {...ART_STROKE} stroke={P} strokeWidth="3" />
      </svg>);
    default:
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <rect x="120" y="120" width="80" height="70" rx="8" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M200 135 Q228 138 224 158 Q220 176 200 172" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M140 100 Q146 88 140 78 M160 102 Q166 90 160 80 M180 100 Q186 88 180 78" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <line x1="90" y1="205" x2="270" y2="205" {...ART_STROKE} stroke={F} strokeOpacity="0.4" strokeWidth="3" />
        <ellipse cx="160" cy="132" rx="26" ry="6" fill={P} fillOpacity="0.3" />
      </svg>);
  }
}

export function PlantArt({ kind }: { kind: number }) {
  const pot = <path d="M200 235 L260 235 L252 262 L208 262 Z" fill={P} fillOpacity="0.8" />;
  switch (kind % 4) {
    case 0:
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        <path d="M230 235 Q225 180 200 150 Q170 115 185 75" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[[208, 168, -30], [188, 128, 20], [196, 92, -20], [180, 66, 15]].map(([x, y, r], i) => (
          <path key={i} d={`M${x} ${y} q-16 -18 2 -30 q20 10 8 30 q-6 6 -10 0 Z`} fill={P} fillOpacity={0.45 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        <path d="M230 235 Q240 190 262 168 Q285 148 300 120" {...ART_STROKE} stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />
        {[[258, 176, -15], [282, 148, 25], [298, 118, -25]].map(([x, y, r], i) => (
          <path key={i} d={`M${x} ${y} q-14 -16 2 -27 q18 9 7 27 q-5 5 -9 0 Z`} fill={P} fillOpacity={0.5 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        {pot}
      </svg>);
    case 1:
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        {[[205, -8, 190], [228, 0, 215], [252, 6, 175], [272, 12, 140]].map(([x, bend, h], i) => (
          <path key={i} d={`M${x} 240 Q${x + bend} ${240 - h / 2} ${x + bend * 1.4} ${240 - h} Q${x + bend * 1.4 + 12} ${240 - h / 2} ${x + 14} 240 Z`} fill={P} fillOpacity={0.35 + i * 0.14} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        ))}
        {pot}
      </svg>);
    case 2:
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        {[-70, -35, 0, 38, 72].map((a, i) => (
          <g key={a} transform={`rotate(${a} 230 235)`}>
            <path d="M230 235 Q230 150 230 95" {...ART_STROKE} stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
            {[...Array(6)].map((_, j) => (
              <path key={j} d={`M230 ${215 - j * 20} q-18 -4 -26 -16 M230 ${215 - j * 20} q18 -4 26 -16`} {...ART_STROKE} stroke={P} strokeWidth="3" strokeOpacity={0.45 + i * 0.1} />
            ))}
          </g>
        ))}
        {pot}
      </svg>);
    default:
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        <path d="M230 240 Q190 190 200 130 Q232 165 236 240" fill={P} fillOpacity="0.4" />
        <path d="M230 240 Q270 195 262 138 Q232 170 226 240" fill={P} fillOpacity="0.55" />
        <path d="M230 240 Q228 170 250 108" {...ART_STROKE} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M250 108 Q268 92 262 70 Q242 78 244 100 Q246 110 250 108 Z" fill="hsl(var(--card))" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M252 100 q4 10 0 18" {...ART_STROKE} stroke={P} strokeWidth="2.5" />
        {pot}
      </svg>);
  }
}

export function LabelArt({ kind, brand }: { kind: number; brand: string }) {
  const accents = [P, F, P, F, P, F];
  const acc = accents[kind % 6];
  const patterns = [
    <g key="p0"><circle cx="180" cy="120" r="46" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /><circle cx="180" cy="120" r="34" {...ART_STROKE} stroke={acc} strokeOpacity="0.4" strokeWidth="2" /></g>,
    <g key="p1">{[0, 45, 90, 135].map((a) => (<line key={a} x1="180" y1="76" x2="180" y2="164" {...ART_STROKE} stroke={acc} strokeOpacity="0.55" strokeWidth="2.5" transform={`rotate(${a} 180 120)`} />))}</g>,
    <g key="p2"><path d="M134 120 L180 76 L226 120 L180 164 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /><path d="M152 120 L180 94 L208 120 L180 146 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.4" strokeWidth="2" /></g>,
    <g key="p3"><path d="M140 96 Q180 140 220 96 M140 144 Q180 100 220 144" {...ART_STROKE} stroke={acc} strokeOpacity="0.6" strokeWidth="3" /></g>,
    <g key="p4">{[100, 120, 140].map((y, i) => (<path key={y} d={`M132 ${y} h96`} {...ART_STROKE} stroke={acc} strokeOpacity={0.35 + i * 0.2} strokeWidth="3" />))}</g>,
    <g key="p5"><path d="M180 78 L196 108 L228 112 L204 134 L210 166 L180 150 L150 166 L156 134 L132 112 L164 108 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /></g>,
  ];
  return (
    <svg viewBox="0 0 360 300" className="block aspect-[6/5] w-full" aria-hidden="true">
      <rect width="360" height="300" fill={M} fillOpacity="0.5" />
      <rect x="24" y="24" width="312" height="252" rx="8" {...ART_STROKE} stroke={acc} strokeOpacity="0.8" strokeWidth="4" />
      <rect x="38" y="38" width="284" height="224" rx="5" {...ART_STROKE} stroke={acc} strokeOpacity="0.35" strokeWidth="2" />
      {patterns[kind % 6]}
      <text x="180" y="128" textAnchor="middle" fontSize="40" fontWeight="700" fill={acc} fillOpacity="0.9" fontFamily="Georgia, serif">{brand.charAt(0)}</text>
      <text x="180" y="228" textAnchor="middle" fontSize="17" letterSpacing="3" fill={MF} fontFamily="Georgia, serif">{brand.toUpperCase()}</text>
      <path d="M110 242 h140" {...ART_STROKE} stroke={MF} strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

export function WeaveArt({ kind }: { kind: number }) {
  switch (kind % 6) {
    case 0:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.18" />
        {[0, 1, 2].map((i) => (<rect key={i} x={0} y={18 + i * 14} width="480" height={i === 1 ? 8 : 4} fill={F} fillOpacity={0.5 - i * 0.12} />))}
        {[0, 1, 2].map((i) => (<rect key={i} x={0} y={222 - i * 14 - (i === 1 ? 8 : 4)} width="480" height={i === 1 ? 8 : 4} fill={F} fillOpacity={0.5 - i * 0.12} />))}
      </svg>);
    case 1:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={M} fillOpacity="0.5" />
        {[...Array(4)].map((_, r) => [...Array(8)].map((_, c) => (
          <path key={`${r}-${c}`} d={`M${60 * c + 30} ${60 * r + 14} l18 16 l-18 16 l-18 -16 Z`} {...ART_STROKE} stroke={(r + c) % 2 ? P : F} strokeOpacity="0.6" strokeWidth="2.5" />
        )))}
      </svg>);
    case 2:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.22" />
        <path d="M0 200 L480 200" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[...Array(12)].map((_, i) => (<path key={i} d={`M${40 * i} 200 l14 -26 l14 26`} {...ART_STROKE} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />))}
        {[...Array(12)].map((_, i) => (<circle key={i} cx={40 * i + 14} cy={168} r="3" fill={M} />))}
      </svg>);
    case 3:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill="hsl(var(--card))" />
        <rect x="330" y="0" width="60" height="240" fill={P} fillOpacity="0.75" />
        <rect x="398" y="0" width="10" height="240" fill={F} fillOpacity="0.4" />
        <rect x="318" y="0" width="6" height="240" fill={F} fillOpacity="0.3" />
      </svg>);
    case 4:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.28" />
        {[...Array(5)].map((_, r) => [...Array(10)].map((_, c) => (
          <g key={`${r}-${c}`}><circle cx={48 * c + (r % 2 ? 24 : 0) + 24} cy={48 * r + 24} r="9" fill="hsl(var(--card))" fillOpacity="0.85" /><circle cx={48 * c + (r % 2 ? 24 : 0) + 24} cy={48 * r + 24} r="3.5" fill={F} fillOpacity="0.5" /></g>
        )))}
      </svg>);
    default:
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={M} fillOpacity="0.5" />
        {[...Array(3)].map((_, r) => [...Array(6)].map((_, c) => (
          <g key={`${r}-${c}`} transform={`translate(${80 * c + 40} ${80 * r + 40})`}>
            {[0, 90, 180, 270].map((a) => (<ellipse key={a} cx="0" cy="-9" rx="4" ry="9" {...ART_STROKE} stroke={P} strokeWidth="2" strokeOpacity="0.7" transform={`rotate(${a})`} />))}
            <circle r="3" fill={F} fillOpacity="0.6" />
          </g>
        )))}
        <rect x="0" y="210" width="480" height="10" fill={P} fillOpacity="0.5" />
      </svg>);
  }
}

export function GrowthArt({ stage }: { stage: number }) {
  const s = Math.min(Math.max(stage, 0), 4);
  const leaf = (x: number, y: number, r: number, o: number, key: string) => (
    <path key={key} d={`M${x} ${y} q-24 -24 3 -40 q28 14 11 40 q-9 8 -14 0 Z`} fill={P} fillOpacity={o} transform={`rotate(${r} ${x} ${y})`} />
  );
  return (
    <svg viewBox="0 0 900 560" className="block aspect-[8/5] w-full" aria-hidden="true">
      <rect width="900" height="560" fill={M} fillOpacity="0.5" />
      <path d="M60 470 Q450 440 840 470 L840 560 L60 560 Z" fill={F} fillOpacity="0.15" />
      <line x1="60" y1="468" x2="840" y2="468" {...ART_STROKE} stroke={F} strokeOpacity="0.35" strokeWidth="4" />
      {s === 0 && (<g><path d="M450 468 Q448 440 450 425" {...ART_STROKE} stroke={P} strokeWidth="5" /><path d="M450 428 q-26 -4 -34 -22 q26 -2 34 22 Z" fill={P} fillOpacity="0.6" /><path d="M450 428 q26 -4 34 -22 q-26 -2 -34 22 Z" fill={P} fillOpacity="0.75" /></g>)}
      {s === 1 && (<g><path d="M450 468 Q446 410 450 380" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(418, 420, -25, 0.5, "a")}{leaf(482, 410, 25, 0.6, "b")}{leaf(424, 372, -20, 0.7, "c")}{leaf(478, 362, 20, 0.8, "d")}</g>)}
      {s === 2 && (<g><line x1="505" y1="250" x2="505" y2="470" {...ART_STROKE} stroke={MF} strokeWidth="6" /><path d="M450 468 Q446 380 452 320" {...ART_STROKE} stroke={P} strokeWidth="5" /><path d="M452 330 Q500 322 505 300" {...ART_STROKE} stroke={MF} strokeOpacity="0.7" strokeWidth="3" />{leaf(418, 430, -25, 0.45, "a")}{leaf(484, 415, 25, 0.55, "b")}{leaf(420, 370, -20, 0.65, "c")}{leaf(486, 355, 20, 0.75, "d")}{leaf(452, 316, -5, 0.85, "e")}</g>)}
      {s === 3 && (<g><path d="M450 468 Q446 370 452 300" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(416, 428, -25, 0.5, "a")}{leaf(486, 412, 25, 0.6, "b")}{leaf(418, 364, -20, 0.7, "c")}{leaf(488, 348, 20, 0.8, "d")}<circle cx="452" cy="290" r="12" fill={P} fillOpacity="0.55" /><circle cx="430" cy="312" r="9" fill={P} fillOpacity="0.4" /><circle cx="474" cy="310" r="9" fill={P} fillOpacity="0.45" /></g>)}
      {s >= 4 && (<g><path d="M450 468 Q446 370 452 300" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(416, 428, -25, 0.5, "a")}{leaf(486, 412, 25, 0.6, "b")}{leaf(418, 364, -20, 0.7, "c")}{leaf(488, 348, 20, 0.8, "d")}<g transform="translate(452 278)">{[0, 72, 144, 216, 288].map((a) => (<ellipse key={a} cx="0" cy="-20" rx="11" ry="20" fill={P} fillOpacity="0.65" transform={`rotate(${a})`} />))}<circle r="10" fill={F} fillOpacity="0.7" /></g></g>)}
    </svg>
  );
}

export function HerbariumArt({ kind }: { kind: number }) {
  switch (kind % 4) {
    case 0:
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M150 300 Q200 210 260 130 Q290 90 320 60" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        {[[215, 195, -35], [255, 140, -25], [285, 100, -15]].map(([x, y, r], i) => (<path key={i} d={`M${x} ${y} q-8 -30 18 -38 q16 26 -8 40 Z`} fill={P} fillOpacity={0.5 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />))}
        {[[185, 245], [240, 165], [300, 82]].map(([x, y], i) => (<path key={i} d={`M${x} ${y} q-30 -12 -42 6 q24 18 42 -6 Z`} fill={F} fillOpacity="0.35" />))}
        <line x1="120" y1="310" x2="350" y2="310" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    case 1:
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M230 310 Q225 250 235 195" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        <path d="M235 195 Q180 160 175 95 Q235 105 245 190 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M238 195 Q295 165 300 100 Q240 108 232 190 Z" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M235 190 Q228 140 210 108 M238 190 Q248 140 268 110" {...ART_STROKE} stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <line x1="150" y1="315" x2="360" y2="315" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    case 2:
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M140 305 Q230 240 330 180 Q380 148 420 120" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[...Array(6)].map((_, i) => { const x = 200 + i * 38; const y = 268 - i * 27; return (
          <g key={i}>
            <ellipse cx={x - 12} cy={y - 10} rx="13" ry="6" fill={P} fillOpacity="0.5" transform={`rotate(-40 ${x - 12} ${y - 10})`} />
            <ellipse cx={x + 12} cy={y + 4} rx="13" ry="6" fill={P} fillOpacity="0.6" transform={`rotate(-40 ${x + 12} ${y + 4})`} />
          </g> ); })}
        <circle cx="428" cy="112" r="12" fill={P} fillOpacity="0.4" />
        <line x1="110" y1="312" x2="440" y2="312" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    default:
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M110 260 Q260 300 410 258" {...ART_STROKE} stroke={P} strokeOpacity="0.4" strokeWidth="3" />
        <path d="M150 250 Q190 205 260 210 Q262 250 220 262 Q170 268 150 250 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
        <g transform="translate(330 190)">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (<ellipse key={a} cx="0" cy="-16" rx="7" ry="17" fill={P} fillOpacity="0.6" transform={`rotate(${a})`} />))}<circle r="8" fill={F} fillOpacity="0.65" /></g>
        <path d="M330 208 Q326 235 318 250" {...ART_STROKE} stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />
      </svg>);
  }
}
