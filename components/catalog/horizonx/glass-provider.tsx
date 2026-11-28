// @ts-nocheck
// GOAT UI LiquidGlassProvider (own code) - DOM-side counterpart to the canvas glass engine.
// Mounts hidden SVG optical refraction filters (#lg-pill, #lg-card, #lg-circle, #lg-bar)
// generated from data-URI normal maps, plus the spec design tokens.
// Implements Bandi's 5 optical laws for plain-DOM consumers; the 35 canvas components
// use the same laws through glass-engine.ts (GlassSurface.glass4).
import React, {useEffect, useRef} from 'react';

export const LG_TOKENS = `
:root{
  --lg-surface: linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.15) 100%);
  --lg-gloss: linear-gradient(145deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.02) 48%, rgba(255,255,255,0.14) 100%);
  --lg-rim-shadow:
    0 18px 38px -8px rgba(0, 0, 0, 0.28),
    inset 0 1.5px 1.5px rgba(255, 255, 255, 0.95),
    inset 0 -1.5px 2px rgba(255, 255, 255, 0.65),
    inset 2px 0 3px rgba(255, 255, 255, 0.55),
    inset -2px 0 3px rgba(255, 255, 255, 0.55),
    inset 0 8px 18px rgba(255, 255, 255, 0.16);
}
.lg-glass{ background: var(--lg-surface); box-shadow: var(--lg-rim-shadow); }
.lg-glass::before{ content:""; position:absolute; inset:0; border-radius:inherit; background: var(--lg-gloss); pointer-events:none; }
.lg-text{ text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35); }
`;

// Normal map: R = X lens curvature, G = Y lens curvature, neutral #808000 in the
// sharp center (inner 80%), ramping sharply across the outer ~20% meniscus band.
function normalMapDataURI(kind:'pill'|'card'|'circle'|'bar',w=128,h=128):string{
  const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
  const c=cv.getContext('2d')!;
  const img=c.createImageData(w,h);
  const cx=w/2, cy=h/2;
  const hw=kind==='bar'?w/2-4:w/2-4, hh=kind==='circle'?w/2-4:kind==='pill'?Math.min(w,h)/2-4:kind==='bar'?10:h/2-4;
  const r=kind==='card'?12:Math.min(hw,hh);
  const sdf=(px:number,py:number)=>{
    if(kind==='circle') return Math.hypot(px-cx,py-cy)-r;
    const dx=Math.max(Math.abs(px-cx)-(hw-r),0), dy=Math.max(Math.abs(py-cy)-(hh-r),0);
    return Math.hypot(dx,dy)-r;
  };
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const d=sdf(x+0.5,y+0.5);
    const gx=(sdf(x+1.5,y+0.5)-sdf(x-1.5,y+0.5))*0.5, gy=(sdf(x+0.5,y+1.5)-sdf(x+0.5,y-1.5))*0.5;
    const gl=Math.hypot(gx,gy)||1;
    const depth=Math.max(0,-d);
    // curvature profile: 0 in the center 80%, sharp ramp across the outer 20%
    const band=Math.min(1,depth/(r*0.5));
    const curve=Math.pow(1-band,1.6);
    const i=(y*w+x)*4;
    img.data[i]  =Math.round(128+127*(gx/gl)*curve); // R: X curvature
    img.data[i+1]=Math.round(128+127*(gy/gl)*curve); // G: Y curvature
    img.data[i+2]=128;                               // B unused (kept 128)
    img.data[i+3]=255;
  }
  c.putImageData(img,0,0);
  return cv.toDataURL('image/png');
}

function LensFilter({id,kind}:{id:string;kind:'pill'|'card'|'circle'|'bar'}){
  const uri=normalMapDataURI(kind);
  return <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
    {/* Law 1: meniscus rim refraction (IOR ~1.50) from the normal map */}
    <feImage href={uri} result="nmap" preserveAspectRatio="none"/>
    <feDisplacementMap in="SourceGraphic" in2="nmap" scale="14" xChannelSelector="R" yChannelSelector="G" result="refr"/>
    {/* Law 2: chromatic dispersion - 1-2.5px red/cyan channel separation at the rim */}
    <feOffset in="refr" dx="1.2" dy="0" result="rOff"/>
    <feColorMatrix in="rOff" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rCh"/>
    <feOffset in="refr" dx="-1.2" dy="0" result="bOff"/>
    <feColorMatrix in="bOff" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="bCh"/>
    <feColorMatrix in="refr" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="gCh"/>
    <feBlend in="rCh" in2="gCh" mode="screen" result="rg"/>
    <feBlend in="rg" in2="bCh" mode="screen"/>
  </filter>;
}

export function LiquidGlassProvider({children}:{children?:React.ReactNode}){
  const ref=useRef<HTMLSpanElement|null>(null);
  useEffect(()=>{
    const st=document.createElement('style');
    st.textContent=LG_TOKENS;
    document.head.appendChild(st);
    return ()=>{ document.head.removeChild(st); };
  },[]);
  return <>
    <span ref={ref} style={{position:'absolute',width:0,height:0,overflow:'hidden'}} aria-hidden>
      <svg width="0" height="0" focusable="false">
        <defs>
          <LensFilter id="lg-pill" kind="pill"/>
          <LensFilter id="lg-card" kind="card"/>
          <LensFilter id="lg-circle" kind="circle"/>
          <LensFilter id="lg-bar" kind="bar"/>
        </defs>
      </svg>
    </span>
    {children}
  </>;
}
