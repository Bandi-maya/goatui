// @ts-nocheck
// GOAT UI glass controls 2 (own code) - checkbox, radio, badge, chip, progress bar.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#33363b';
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
function useSurface(cssW:number,cssH:number){
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=cssW*DPR; cv.height=cssH*DPR;
    surfRef.current=new GlassSurface(cssW*DPR,cssH*DPR);
    baseRef.current=document.createElement('canvas'); baseRef.current.width=cssW*DPR; baseRef.current.height=cssH*DPR;
  },[cssW,cssH]);
  return {cvRef,surfRef,baseRef};
}

// ---------------------------------------------------------------- GlassCheckbox
export function GlassCheckbox({label,checked,defaultChecked=false,onChange}:{
  label:string; checked?:boolean; defaultChecked?:boolean; onChange?:(v:boolean)=>void;
}){
  const cssW=40, cssH=40, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const on=checked!==undefined?checked:defaultChecked;
  const st=useRef({t:new Spring(on?1:0)});
  useEffect(()=>{ st.current.t.set(on?1:0); },[on]);
  const CX=W/2, CY=H/2, hw=13*DPR;
  useEffect(()=>{
    const surf=surfRef.current!, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,hw,hw,9*DPR),x0:CX-hw-20,y0:CY-hw-20,x1:CX+hw+20,y1:CY+hw+20,
      et:8*DPR,...CAP,...CAP_STRIP});
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,hw]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    if(p>0.01){
      ctx.save();
      ctx.globalAlpha=p;
      ctx.strokeStyle=LIME; ctx.lineWidth=3*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath();
      ctx.moveTo(CX-6*DPR,CY+0.5*DPR); ctx.lineTo(CX-1.5*DPR,CY+5*DPR); ctx.lineTo(CX+6.5*DPR,CY-4.5*DPR);
      ctx.stroke();
      ctx.restore();
    }
  });
  const toggle=()=>onChange?.(!(checked!==undefined?checked:st.current.t.target>0.5));
  return <label style={{display:'inline-flex',alignItems:'center',gap:12,cursor:'pointer'}}>
    <canvas ref={cvRef} role="checkbox" aria-checked={on} aria-label={label} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block'}}
      onPointerDown={(e)=>{e.preventDefault();toggle();}}
      onKeyDown={(e)=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle();}}}/>
    <span style={{font:`500 13px ${FONT}`,color:INK}}>{label}</span>
  </label>;
}

// ---------------------------------------------------------------- GlassRadio
export function GlassRadio({label,checked,onSelect}:{
  label:string; checked:boolean; onSelect?:()=>void;
}){
  const cssW=40, cssH=40, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const st=useRef({t:new Spring(checked?1:0)});
  useEffect(()=>{ st.current.t.set(checked?1:0); },[checked]);
  const CX=W/2, CY=H/2, R=13*DPR;
  useEffect(()=>{
    const surf=surfRef.current!, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfCirc(CX,CY,R),x0:CX-R-20,y0:CY-R-20,x1:CX+R+20,y1:CY+R+20,
      et:8*DPR,...CAP,...CAP_STRIP});
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,R]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    if(p>0.01){
      ctx.save();
      ctx.globalAlpha=p;
      const r=6*DPR*(0.6+0.4*p);
      ctx.fillStyle=LIME;
      ctx.beginPath(); ctx.arc(CX,CY,r,0,7); ctx.fill();
      ctx.restore();
    }
  });
  return <label style={{display:'inline-flex',alignItems:'center',gap:12,cursor:'pointer'}}>
    <canvas ref={cvRef} role="radio" aria-checked={checked} aria-label={label} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block'}}
      onPointerDown={(e)=>{e.preventDefault();onSelect?.();}}
      onKeyDown={(e)=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();onSelect?.();}}}/>
    <span style={{font:`500 13px ${FONT}`,color:INK}}>{label}</span>
  </label>;
}

// ---------------------------------------------------------------- GlassBadge
export function GlassBadge({text,tone='lime'}:{text:string; tone?:'lime'|'neutral'}){
  const textW=useTextWidth(text,`500 ${11*DPR}px ${FONT}`,text.length*6.6);
  const cssW=Math.ceil(textW)+28, cssH=26, W=cssW*DPR, H=cssH*DPR; // 14px even side padding
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  useEffect(()=>{
    const surf=surfRef.current!, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const hw=W/2-4*DPR, hh=H/2-4*DPR;
    surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,hh),x0:W/2-hw-20,y0:H/2-hh-20,x1:W/2+hw+20,y1:H/2+hh+20,
      et:7*DPR,...CAP,...CAP_STRIP,
      tint:tone==='lime'?[183,226,90]:[150,155,165],tintMix:tone==='lime'?0.22:0.14});
    const ctx=baseRef.current!.getContext('2d')!;
    ctx.drawImage(surf.sc,0,0);
    ctx.font=`500 ${11*DPR}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=tone==='lime'?LIME:WHITE;
    ctx.fillText(text,W/2,H/2);
  },[W,H,text,tone]);
  useRaf(()=>{
    const base=baseRef.current, cv=cvRef.current; if(!base||!cv) return;
    const ctx=cv.getContext('2d')!; ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
  });
  return <canvas ref={cvRef} role="status" aria-label={text} style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassChip
export function GlassChip({label,active,defaultActive=false,onChange}:{
  label:string; active?:boolean; defaultActive?:boolean; onChange?:(v:boolean)=>void;
}){
  const textW=useTextWidth(label,`500 ${12*DPR}px ${FONT}`,label.length*7);
  const cssW=Math.ceil(textW)+36, cssH=36, W=cssW*DPR, H=cssH*DPR; // 18px even side padding
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const on=active!==undefined?active:defaultActive;
  const st=useRef({t:new Spring(on?1:0)});
  useEffect(()=>{ st.current.t.set(on?1:0); },[on]);
  useEffect(()=>{
    const surf=surfRef.current!, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const hw=W/2-4*DPR, hh=H/2-4*DPR;
    surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,hh),x0:W/2-hw-24,y0:H/2-hh-24,x1:W/2+hw+24,y1:H/2+hh+24,
      et:8*DPR,...CAP,...CAP_STRIP});
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    if(p>0.01){ // lime wash over the capsule when active
      ctx.save();
      ctx.globalAlpha=0.22*p;
      ctx.fillStyle='rgb(183,226,90)';
      ctx.beginPath();
      const r=(H/2-4*DPR);
      (ctx as any).roundRect(4*DPR,4*DPR,W-8*DPR,H-8*DPR,r);
      ctx.fill();
      ctx.restore();
    }
    ctx.font=`500 ${12*DPR}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=WHITE; ctx.fillText(label,W/2,H/2);
    if(p>0.01){ ctx.globalAlpha=p; ctx.fillStyle=LIME; ctx.fillText(label,W/2,H/2); ctx.globalAlpha=1; }
  });
  const toggle=()=>onChange?.(!(active!==undefined?active:st.current.t.target>0.5));
  return <canvas ref={cvRef} role="button" aria-pressed={on} aria-label={label} tabIndex={0}
    style={{width:cssW,height:cssH,cursor:'pointer',display:'block'}}
    onPointerDown={(e)=>{e.preventDefault();toggle();}}
    onKeyDown={(e)=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle();}}}/>;
}

// ---------------------------------------------------------------- GlassProgressBar
export function GlassProgressBar({value=40,max=100,ariaLabel='progress'}:{
  value?:number; max?:number; ariaLabel?:string;
}){
  const cssW=280, cssH=48, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const st=useRef({v:new Spring(value/max)});
  useEffect(()=>{ st.current.v.set(value/max); },[value,max]);
  const CX=W/2, CY=H/2+4*DPR, trackHW=W/2-16*DPR, trackHH=9*DPR;
  useEffect(()=>{
    const surf=surfRef.current!, s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,trackHW,trackHH,trackHH),x0:CX-trackHW-24,y0:CY-trackHH-24,x1:CX+trackHW+24,y1:CY+trackHH+24,
      et:9*DPR,...CAP,...CAP_STRIP});
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,trackHW,trackHH]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const sp=st.current.v; if(!REDUCED) sp.step(dt); else { sp.x=sp.target; sp.v=0; }
    const t=Math.min(1,Math.max(0,sp.x));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    const fw=(2*trackHW)*t;
    if(fw>8*DPR){ // lime glass fill clipped to track shape
      const x0=CX-trackHW;
      ctx.save();
      ctx.beginPath(); (ctx as any).roundRect(x0,CY-trackHH,fw,2*trackHH,trackHH); ctx.clip();
      ctx.globalAlpha=0.5; ctx.fillStyle='rgb(183,226,90)';
      ctx.fillRect(x0,CY-trackHH,fw,2*trackHH);
      ctx.globalAlpha=1; ctx.fillStyle='rgba(255,255,255,0.35)';
      ctx.fillRect(x0,CY-trackHH,fw,trackHH*0.55);
      ctx.restore();
    }
    ctx.font=`500 ${10.5*DPR}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=INK;
    ctx.fillText(Math.round(t*100)+'%',CX,CY-22*DPR);
  });
  return <canvas ref={cvRef} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(value)} aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}
