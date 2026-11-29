// @ts-nocheck
// GOAT UI glass overlays 2 (own code) - command palette + drawer/sheet on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
import {chevron} from './glass-tabs';

const DPR=2;
const INK='#f5f7fa';
const MUT='rgba(232,238,246,0.72)';
const FONT='"Mont", "Montserrat", sans-serif';

function useRaf(draw:(dt:number)=>void){
  const ref=useRef(draw); ref.current=draw;
  useEffect(()=>{
    let raf=0, last=0, lastVer=-1, painted=false;
    const loop=(t:number)=>{
      const dt=Math.min(0.05,last?(t-last)/1000:0.016); last=t;
      if(!painted || Spring.anyActive || Spring.version!==lastVer){ painted=true; lastVer=Spring.version; ref.current(dt); }
      raf=requestAnimationFrame(loop);
    };
    raf=requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(raf);
  },[]);
}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,font:string,col:string,alpha:number,align:CanvasTextAlign='left'){
  c.save(); c.globalAlpha=Math.min(1,Math.max(0,alpha)); c.font=font; c.textAlign=align; c.textBaseline='middle'; c.shadowColor='rgba(0,0,0,0.85)'; c.shadowBlur=6*DPR; c.fillStyle=col; c.fillText(text,x,y); c.restore();
}

// ---------------------------------------------------------------- GlassCommandPalette
export interface PaletteCommand{ label:string; hint?:string; }
export function GlassCommandPalette({open,commands,onPick,onClose,placeholder='Type a command...'}:{
  open:boolean; commands:PaletteCommand[]; onPick?:(c:PaletteCommand)=>void; onClose?:()=>void; placeholder?:string;
}){
  const [q,setQ]=useState('');
  const [hi,setHi]=useState(0);
  const [mounted,setMounted]=useState(open);
  const inputRef=useRef<HTMLInputElement|null>(null);
  const cssW=320, ROWH=36, HEADH=46, MAXROWS=5;
  const filt=commands.filter(c=>c.label.toLowerCase().includes(q.toLowerCase()));
  const rows=filt.slice(0,MAXROWS);
  const cssH=HEADH+Math.max(rows.length,1)*ROWH+10;
  const W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const st=useRef({t:new Spring(0)});
  useEffect(()=>{ const cv=cvRef.current; if(!cv) return; cv.width=W; cv.height=H; surfRef.current=new GlassSurface(W,H); Spring.version++; },[W,H,mounted]);
  useEffect(()=>{ if(open) setMounted(true); st.current.t.set(open?1:0); if(open){ setQ(''); setHi(0); setTimeout(()=>inputRef.current?.focus(),80); } },[open]);
  useEffect(()=>{ setHi(0); Spring.version++; },[q]);
  useEffect(()=>{ Spring.version++; },[hi,cssH]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.t.step(dt); else { st.current.t.x=st.current.t.target; }
    if(!open&&st.current.t.settled&&mounted) setMounted(false);
    const t=st.current.t.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const a=Math.min(1,t*1.8), dy=(1-t)*10*DPR;
    s.save(); s.globalAlpha=a;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,12*DPR),x0:0,y0:dy,x1:W,y1:H+dy,
      et:12*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    // selected row highlight
    if(rows.length&&hi>=0&&hi<rows.length){
      const ry=HEADH*DPR+hi*ROWH*DPR+dy;
      s.save(); s.globalAlpha=0.16*a; s.fillStyle='#ffffff';
      roundRectPath(s,6*DPR,ry+3*DPR,W-12*DPR,ROWH*DPR-6*DPR,8*DPR); s.fill(); s.restore();
    }
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    // rows
    if(rows.length===0) label(ctx,'No matches',16*DPR,HEADH*DPR+ROWH*DPR/2+dy,`400 12px ${FONT}`,MUT,a);
    rows.forEach((c,i)=>{
      const ry=HEADH*DPR+i*ROWH*DPR+ROWH*DPR/2+dy;
      label(ctx,c.label,16*DPR,ry,`500 12.5px ${FONT}`,i===hi?'#7dd3fc':INK,a);
      if(c.hint) label(ctx,c.hint,W-16*DPR,ry,`400 10.5px ${FONT}`,MUT,a*0.85,'right');
    });
    // divider under input
    ctx.save(); ctx.globalAlpha=0.25*a; ctx.strokeStyle=MUT; ctx.lineWidth=DPR;
    ctx.beginPath(); ctx.moveTo(12*DPR,HEADH*DPR-4*DPR+dy); ctx.lineTo(W-12*DPR,HEADH*DPR-4*DPR+dy); ctx.stroke(); ctx.restore();
    s.restore();
  });
  useEffect(()=>{
    if(!open) return;
    const k=(e:KeyboardEvent)=>{ if(e.key==='Escape') onClose?.(); };
    window.addEventListener('keydown',k); return ()=>window.removeEventListener('keydown',k);
  },[open,onClose]);
  if(!mounted) return null;
  return <div role="dialog" aria-label="command palette"
    style={{position:'fixed',inset:0,zIndex:60,display:'flex',justifyContent:'center',alignItems:'flex-start',paddingTop:80,
      background:'rgba(40,38,34,0.28)'}}
    onPointerDown={(e)=>{ if(e.target===e.currentTarget) onClose?.(); }}>
    <div style={{position:'relative',width:cssW,height:cssH}}>
      <canvas ref={cvRef} style={{width:cssW,height:cssH,display:'block'}}/>
      <input ref={inputRef} value={q} aria-label="command search" placeholder={placeholder}
        onChange={(e)=>setQ(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key==='ArrowDown'){ e.preventDefault(); setHi(h=>Math.min(rows.length-1,h+1)); }
          else if(e.key==='ArrowUp'){ e.preventDefault(); setHi(h=>Math.max(0,h-1)); }
          else if(e.key==='Enter'&&rows[hi]){ onPick?.(rows[hi]); onClose?.(); }
        }}
        style={{position:'absolute',left:16,top:8,width:cssW-32,height:32,background:'transparent',border:'none',outline:'none',
          font:`500 13px ${FONT}`,color:INK,padding:0,opacity:open?1:0,transition:'opacity 0.15s ease',pointerEvents:open?'auto':'none'}}/>
    </div>
  </div>;
}

// ---------------------------------------------------------------- GlassDrawer (sheet)
export function GlassDrawer({open,title,children,onClose,width=300,ariaLabel}:{
  open:boolean; title:string; children?:React.ReactNode; onClose?:()=>void; width?:number; ariaLabel?:string;
}){
  const cssW=Math.min(300,width);
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const st=useRef({t:new Spring(0)});
  const [mounted,setMounted]=useState(open);
  const [vh,setVh]=useState(480);
  useEffect(()=>{ const m=()=>setVh(window.innerHeight); m(); window.addEventListener('resize',m); return ()=>window.removeEventListener('resize',m); },[]);
  const H=vh*DPR, W=cssW*DPR;
  useEffect(()=>{ const cv=cvRef.current; if(!cv) return; cv.width=W; cv.height=H; surfRef.current=new GlassSurface(W,H); Spring.version++; },[W,H,mounted]);
  useEffect(()=>{ if(open) setMounted(true); st.current.t.set(open?1:0); },[open]);
  useEffect(()=>{
    if(!open) return;
    const k=(e:KeyboardEvent)=>{ if(e.key==='Escape') onClose?.(); };
    window.addEventListener('keydown',k); return ()=>window.removeEventListener('keydown',k);
  },[open,onClose]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.t.step(dt); else { st.current.t.x=st.current.t.target; }
    if(!open&&st.current.t.settled&&mounted) setMounted(false);
    if(!open&&st.current.t.settled&&mounted) setMounted(false);
    const t=st.current.t.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const dx=(1-t)*W*0.35, a=Math.min(1,t*1.6);
    s.save(); s.globalAlpha=a;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2+dx,H/2,W/2,H/2,16*DPR),x0:dx,y0:0,x1:W+dx,y1:H,
      et:13*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    label(ctx,title,(16+14)*DPR+dx,30*DPR,`500 14px ${FONT}`,INK,a);
    chevron(ctx,(16+7)*DPR+dx,30*DPR,6*DPR,0,MUT,a); // left-pointing chevron closes (rot 0 => '>'; flip below)
    s.restore();
  });
  if(!mounted) return null;
  return <div role="dialog" aria-label={ariaLabel||title}
    style={{position:'fixed',inset:0,zIndex:60,background:`rgba(40,38,34,${open?0.28:0})`,transition:'background 0.25s ease'}}
    onPointerDown={(e)=>{ if(e.target===e.currentTarget) onClose?.(); }}>
    <div style={{position:'absolute',right:0,top:0,bottom:0,width:cssW}}>
      <canvas ref={cvRef} style={{width:cssW,height:vh,display:'block'}}
        onPointerDown={(e)=>{
          const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
          const px=e.clientX-r.left, py=e.clientY-r.top;
          if(px<44&&py<52) onClose?.();
        }}/>
      <div style={{position:'absolute',left:16,top:56,right:16,bottom:16,overflow:'auto',color:INK,font:`400 12.5px ${FONT}`,
        opacity:open?1:0,transform:open?'translateX(0)':'translateX(30%)',transition:'opacity 0.22s ease, transform 0.22s ease',pointerEvents:open?'auto':'none'}}>
        {children}
      </div>
    </div>
  </div>;
}
