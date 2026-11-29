// @ts-nocheck
// GOAT UI glass overlays (own code) - tooltip and popover on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';

// measure rendered text width so capsules get even side padding, never edge-hugging
function useTextWidth(text:string,font:string,fallback:number){
  const [w,setW]=useState(fallback);
  useEffect(()=>{
    let live=true;
    const measure=()=>{ try{ const c=document.createElement('canvas').getContext('2d')!;
      c.font=font; const m=c.measureText(text).width/DPR; if(live&&m>0) setW(m); }catch(e){} };
    if((document as any).fonts?.load) (document as any).fonts.load(font).then(measure); else measure();
    return ()=>{live=false;};
  },[text,font]);
  return w;
}
import {GlassSurface, sdfRR, CAP, CAP_SEL, CAP_STRIP, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#f5f7fa';
const FONT='"Mont", "Montserrat", sans-serif';
const sstep=(x:number)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};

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

// ---------------------------------------------------------------- GlassTooltip
// Wrap any trigger; a small glass capsule springs in above it on hover/focus.
export function GlassTooltip({label,children}:{
  label:string; children:React.ReactNode;
}){
  const textW=useTextWidth(label,`500 ${11*DPR}px ${FONT}`,label.length*6.6);
  const cssW=Math.ceil(textW)+36, cssH=44, W=cssW*DPR, H=cssH*DPR; // 18px even side padding
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const [show,setShow]=useState(false);
  const st=useRef({t:new Spring(0)});
  useEffect(()=>{ st.current.t.set(show?1:0); },[show]);
  const CX=W/2, CY=H/2, hw=(cssW/2-6)*DPR, hh=16*DPR;
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    surfRef.current=new GlassSurface(W,H);
    const surf=surfRef.current, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,hw,hh,hh),x0:CX-hw-24,y0:CY-hh-24,x1:CX+hw+24,y1:CY+hh+24,
      et:9*DPR,...CAP,...CAP_STRIP});
    baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
    baseRef.current.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,hw,hh]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    if(p<0.01) return;
    ctx.save();
    ctx.globalAlpha=p;
    const sc=0.92+0.08*p, dy=(1-p)*8*DPR;
    ctx.translate(CX,CY); ctx.scale(sc,sc); ctx.translate(-CX,-CY+dy);
    ctx.drawImage(base,0,0);
    ctx.font=`500 ${11*DPR}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=WHITE; ctx.fillText(label,CX,CY);
    ctx.restore();
  });
  return <span style={{position:'relative',display:'inline-block'}}
    onPointerEnter={()=>setShow(true)} onPointerLeave={()=>setShow(false)}
    onFocus={()=>setShow(true)} onBlur={()=>setShow(false)}>
    {children}
    <canvas ref={cvRef} role="tooltip" aria-hidden={!show}
      style={{position:'absolute',left:'50%',transform:'translateX(-50%)',bottom:'calc(100% + 6px)',
        width:cssW,height:cssH,pointerEvents:'none',visibility:show?'visible':'hidden'}}/>
  </span>;
}

// ---------------------------------------------------------------- GlassPopover
// Click trigger opens a glass panel; Escape or click outside closes.
export function GlassPopover({buttonLabel='Open',title,lines,width=240}:{
  buttonLabel?:string; title:string; lines:string[]; width?:number;
}){
  const cssW=width, pad=16, lineH=20, titleH=20, gap=8, cssH=pad+titleH+gap+lines.length*lineH+pad, W=cssW*DPR, H=cssH*DPR;
  const wrapRef=useRef<HTMLDivElement>(null);
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const [open,setOpen]=useState(false);
  const st=useRef({t:new Spring(0)});
  useEffect(()=>{ st.current.t.set(open?1:0); },[open]);
  useEffect(()=>{
    if(!open) return;
    const onDoc=(e:PointerEvent)=>{ if(wrapRef.current&&!wrapRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown',onDoc);
    return ()=>document.removeEventListener('pointerdown',onDoc);
  },[open]);
  const CX=W/2, CY=H/2, hw=(cssW/2-4)*DPR, hh=(cssH/2-4)*DPR;
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    surfRef.current=new GlassSurface(W,H);
    const surf=surfRef.current, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,hw,hh,16*DPR),x0:CX-hw-28,y0:CY-hh-28,x1:CX+hw+28,y1:CY+hh+28,
      et:11*DPR,...CAP,...CAP_STRIP});
    baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
    baseRef.current.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,hw,hh]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    if(p<0.01) return;
    ctx.save();
    ctx.globalAlpha=p;
    const sc=0.94+0.06*p, dy=(1-p)*10*DPR;
    ctx.translate(CX,20*DPR); ctx.scale(sc,sc); ctx.translate(-CX,-(20*DPR)+dy);
    ctx.drawImage(base,0,0);
    ctx.textBaseline='middle';
    ctx.font=`500 ${12.5*DPR}px ${FONT}`; ctx.textAlign='left';
    ctx.fillStyle=WHITE; ctx.fillText(title,pad*DPR,(pad+titleH/2)*DPR);
    ctx.font=`500 ${11*DPR}px ${FONT}`;
    ctx.fillStyle='rgba(255,255,255,0.82)';
    lines.forEach((ln,i)=>ctx.fillText(ln,pad*DPR,(pad+titleH+gap+lineH*(i+0.5))*DPR));
    ctx.restore();
  });
  return <div ref={wrapRef} style={{position:'relative',display:'inline-block'}}>
    <button onClick={()=>setOpen(o=>!o)} aria-expanded={open}
      onKeyDown={(e)=>{if(e.key==='Escape') setOpen(false);}}
      style={{font:`500 13px ${FONT}`,color:INK,background:'rgba(255,255,255,0.10)',border:'1px solid rgba(255,255,255,0.28)',
        borderRadius:999,padding:'8px 18px',cursor:'pointer'}}>{buttonLabel}</button>
    <canvas ref={cvRef} role="dialog" aria-label={title} aria-hidden={!open}
      style={{position:'absolute',left:0,top:'calc(100% + 8px)',width:cssW,height:cssH,
        visibility:open?'visible':'hidden',zIndex:10}}/>
  </div>;
}
