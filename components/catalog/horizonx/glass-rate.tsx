// @ts-nocheck
// GOAT UI glass rating + range slider (own code) on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#f5f7fa';
const MUT='rgba(232,238,246,0.72)';
const OLIVE='#7dd3fc';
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
function useSurface(cssW:number,cssH:number){
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  useEffect(()=>{
    const cv=cvRef.current; if(!cv) return;
    let live=true;
    const init=()=>{
      if(!live) return;
      cv.width=cssW*DPR; cv.height=cssH*DPR;
      surfRef.current=new GlassSurface(cssW*DPR,cssH*DPR);
      Spring.version++;
    };
    if(surfRef.current){ init(); return; }
    if(typeof IntersectionObserver==='undefined'){ init(); return; }
    cv.width=4; cv.height=4;
    const io=new IntersectionObserver((es)=>{
      if(es.some(en=>en.isIntersecting)){ io.disconnect(); init(); }
    },{rootMargin:'1200px'});
    io.observe(cv);
    return ()=>{ live=false; io.disconnect(); };
  },[cssW,cssH]);
  return {cvRef,surfRef};
}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,font:string,col:string,alpha:number,align:CanvasTextAlign='center'){
  c.save(); c.globalAlpha=Math.min(1,Math.max(0,alpha)); c.font=font; c.textAlign=align; c.textBaseline='middle'; c.shadowColor='rgba(0,0,0,0.85)'; c.shadowBlur=6*DPR; c.fillStyle=col; c.fillText(text,x,y); c.restore();
}
function starPath(c:CanvasRenderingContext2D,x:number,y:number,r:number){
  c.beginPath();
  for(let i=0;i<10;i++){
    const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*0.45:r;
    const px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr;
    i?c.lineTo(px,py):c.moveTo(px,py);
  }
  c.closePath();
}

// ---------------------------------------------------------------- GlassRating
export function GlassRating({value,defaultValue=0,max=5,onChange,ariaLabel='rating'}:{
  value?:number; defaultValue?:number; max?:number; onChange?:(v:number)=>void; ariaLabel?:string;
}){
  const cur=value!==undefined?value:defaultValue;
  const STAR=26, GAP=10, PADX=10, cssH=46;
  const cssW=PADX*2+max*STAR+(max-1)*GAP;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({fills:Array.from({length:max},(_,i)=>new Spring(i<cur?1:0)), hov:-1, disp:cur});
  useEffect(()=>{ st.current.disp=cur; st.current.fills.forEach((f,i)=>f.set(i<cur?1:0)); },[cur]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    st.current.fills.forEach(f=>{ if(!REDUCED) f.step(dt); else { f.x=f.target; f.v=0; } });
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const shown=st.current.hov>=0?st.current.hov+1:st.current.disp;
    for(let i=0;i<max;i++){
      const cx=(PADX+STAR/2+i*(STAR+GAP))*DPR, cy=H/2;
      surf.glass4({sdf:sdfCirc(cx,cy,STAR*DPR/2),x0:cx-STAR*DPR/2-14,y0:cy-STAR*DPR/2-14,x1:cx+STAR*DPR/2+14,y1:cy+STAR*DPR/2+14,
        et:8*DPR,refrRim:30,...CAP_STRIP,...{tint:CAP.tint,tintMix:0.09}});
    }
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    for(let i=0;i<max;i++){
      const cx=(PADX+STAR/2+i*(STAR+GAP))*DPR, cy=H/2;
      const f=st.current.fills[i].x;
      const pre=i<shown?0.35:0; // hover preview ghost
      starPath(ctx,cx,cy,STAR*DPR*0.36);
      ctx.save();
      ctx.fillStyle=`rgba(56,189,248,${Math.max(f,pre*0.4)})`;
      ctx.fill();
      ctx.strokeStyle=f>0.02||pre>0?OLIVE:MUT; ctx.globalAlpha=f>0.02||pre>0?1:0.55; ctx.lineWidth=1.4*DPR; ctx.stroke();
      ctx.restore();
    }
  });
  const idxAt=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left;
    for(let i=0;i<max;i++){ const x0=PADX+i*(STAR+GAP)-GAP/2; if(px>=x0&&px<x0+STAR+GAP) return i; }
    return -1;
  };
  return <canvas ref={cvRef} role="slider" aria-label={ariaLabel} aria-valuenow={cur} aria-valuemin={0} aria-valuemax={max} tabIndex={0}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ st.current.hov=idxAt(e); Spring.version++; }}
    onPointerLeave={()=>{ st.current.hov=-1; Spring.version++; }}
    onPointerDown={(e)=>{ const i=idxAt(e); if(i>=0){ const v=i+1; if(value===undefined){ st.current.disp=v; st.current.fills.forEach((f,k)=>f.set(k<v?1:0)); } onChange?.(v); } }}
    onKeyDown={(e)=>{ const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(d){ e.preventDefault();
      const v=Math.min(max,Math.max(0,st.current.disp+d));
      if(value===undefined){ st.current.disp=v; st.current.fills.forEach((f,k)=>f.set(k<v?1:0)); } onChange?.(v); } }}/>;
}

// ---------------------------------------------------------------- GlassRangeSlider (dual thumb)
export function GlassRangeSlider({min=0,max=100,defaultLow=20,defaultHigh=70,maxWidth=280,onChange,ariaLabel='range'}:{
  min?:number; max?:number; defaultLow?:number; defaultHigh?:number; maxWidth?:number; onChange?:(lo:number,hi:number)=>void; ariaLabel?:string;
}){
  const [cssW,setCssW]=useState(maxWidth);
  const wrapRef=useRef<HTMLDivElement|null>(null);
  useEffect(()=>{
    const el=wrapRef.current; if(!el) return;
    const m=()=>setCssW(Math.max(160,Math.min(maxWidth,el.clientWidth||maxWidth)));
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxWidth]);
  const cssH=76, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const n=(v:number)=>(v-min)/(max-min);
  const st=useRef({lo:new Spring(n(defaultLow)),hi:new Spring(n(defaultHigh)),drag:-1,vals:[defaultLow,defaultHigh]});
  const CY=H/2+8*DPR, trackHW=W/2-22*DPR, trackHH=8*DPR, thumbR=14*DPR;
  const xOf=(t:number)=>W/2-trackHW+2*trackHW*t;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.lo.step(dt); st.current.hi.step(dt); }
    else { st.current.lo.x=st.current.lo.target; st.current.hi.x=st.current.hi.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const lx=xOf(st.current.lo.x), hx=xOf(st.current.hi.x);
    // track
    surf.glass4({sdf:sdfRR(W/2,CY,trackHW,trackHH,trackHH),x0:W/2-trackHW-24,y0:CY-trackHH-24,x1:W/2+trackHW+24,y1:CY+trackHH+24,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    // selected span
    const cx=(lx+hx)/2, hw=Math.max(4,(hx-lx)/2);
    surf.glass4({sdf:sdfRR(cx,CY,hw,trackHH,trackHH),x0:lx-14,y0:CY-trackHH-14,x1:hx+14,y1:CY+trackHH+14,
      et:8*DPR,refrRim:26,...CAP_SEL,tint:[150,158,110] as [number,number,number],tintMix:0.35});
    // thumbs
    for(const tx of [lx,hx])
      surf.glass4({sdf:sdfCirc(tx,CY,thumbR),x0:tx-thumbR-20,y0:CY-thumbR-20,x1:tx+thumbR+20,y1:CY+thumbR+20,
        et:9*DPR,refrRim:32,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const loV=Math.round(min+(max-min)*st.current.lo.x), hiV=Math.round(min+(max-min)*st.current.hi.x);
    label(ctx,String(loV),lx,CY-24*DPR,`500 11.5px ${FONT}`,INK,1);
    label(ctx,String(hiV),hx,CY-24*DPR,`500 11.5px ${FONT}`,INK,1);
  });
  const toT=(px:number)=>Math.min(1,Math.max(0,(px-(cssW/2-trackHW/DPR))/(2*trackHW/DPR)));
  const move=(e:React.PointerEvent)=>{
    if(st.current.drag<0) return;
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    let t=toT(e.clientX-r.left);
    if(st.current.drag===0){ t=Math.min(t,st.current.hi.target); st.current.lo.set(t); }
    else { t=Math.max(t,st.current.lo.target); st.current.hi.set(t); }
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="slider" aria-label={ariaLabel} aria-valuemin={min} aria-valuemax={max} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'none'}}
      onPointerDown={(e)=>{ const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
        const px=e.clientX-r.left; const t=toT(px);
        st.current.drag=Math.abs(t-st.current.lo.x)<=Math.abs(t-st.current.hi.x)?0:1;
        (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={move}
      onPointerUp={()=>{ if(st.current.drag>=0){ onChange?.(Math.round(min+(max-min)*st.current.lo.x),Math.round(min+(max-min)*st.current.hi.x)); } st.current.drag=-1; }}/>
  </div>;
}
