// @ts-nocheck
// GOAT UI glass controls (own code) - React/TSX components using the Drive liquid glass material.
import React, {useEffect, useRef, useCallback, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#f5f7fa';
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
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=cssW*DPR; cv.height=cssH*DPR;
    surfRef.current=new GlassSurface(cssW*DPR,cssH*DPR);
    baseRef.current=document.createElement('canvas'); baseRef.current.width=cssW*DPR; baseRef.current.height=cssH*DPR;
  },[cssW,cssH]);
  return {cvRef,surfRef,baseRef};
}
function useFitWidth(maxW:number){
  const ref=useRef<HTMLDivElement|null>(null);
  const [w,setW]=useState(maxW);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const measure=()=>setW(Math.max(120,Math.min(maxW,el.clientWidth||maxW)));
    measure();
    const ro=new ResizeObserver(measure); ro.observe(el); return ()=>ro.disconnect();
  },[maxW]);
  return [ref,w] as const;
}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,font:string,col:string,alpha:number){
  c.save(); c.globalAlpha=Math.min(1,Math.max(0,alpha)); c.font=font; c.textAlign='center'; c.textBaseline='middle'; c.shadowColor='rgba(0,0,0,0.85)'; c.shadowBlur=6*DPR; c.fillStyle=col; c.fillText(text,x,y); c.restore();
}
const sstep=(x:number)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};

// ---------------------------------------------------------------- GlassSwitch
export function GlassSwitch({checked,defaultChecked=false,onChange,ariaLabel='switch'}:{
  checked?:boolean; defaultChecked?:boolean; onChange?:(v:boolean)=>void; ariaLabel?:string;
}){
  const cssW=132, cssH=76, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const on=checked!==undefined?checked:defaultChecked;
  const st=useRef({t:new Spring(on?1:0), on, baseT:-1});
  useEffect(()=>{ st.current.on=on; st.current.t.set(on?1:0); },[on]);
  const CX=W/2, CY=H/2;
  const trackHW=54*DPR, trackHH=27*DPR, thumbR=20*DPR, travel=29*DPR;
  const buildBase=useCallback(()=>{
    const surf=surfRef.current!, base=baseRef.current!.getContext('2d')!;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const t=st.current.t.x;
    const tint:[number,number,number]=[20+(56-20)*t,24+(189-24)*t,32+(248-32)*t]; // dark -> sky blue when on
    surf.glass4({sdf:sdfRR(CX,CY,trackHW,trackHH,trackHH),x0:CX-trackHW-30,y0:CY-trackHH-30,x1:CX+trackHW+30,y1:CY+trackHH+30,
      et:12*DPR,...CAP,...CAP_STRIP,tint,tintMix:0.10+0.18*t});
    base.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,trackHW,trackHH]);
  useEffect(()=>{ buildBase(); st.current.baseT=st.current.t.x; },[buildBase]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    if(Math.abs(t.x-st.current.baseT)>0.02){ st.current.baseT=t.x; buildBase(); }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H); s.drawImage(base,0,0);
    const tx=CX-travel+2*travel*t.x;
    surf.glass4({sdf:sdfCirc(tx,CY,thumbR),x0:tx-thumbR-24,y0:CY-thumbR-24,x1:tx+thumbR+24,y1:CY+thumbR+24,et:10*DPR,refrRim:34,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
  });
  const toggle=()=>{ const v=!(checked!==undefined?checked:st.current.t.target>0.5); st.current.t.set(v?1:0); onChange?.(v); if(checked===undefined) st.current.on=v; };
  return <canvas ref={cvRef} role="switch" aria-checked={on} aria-label={ariaLabel} tabIndex={0}
    style={{width:cssW,height:cssH,cursor:'pointer',touchAction:'none',display:'block'}}
    onPointerDown={(e)=>{e.preventDefault();toggle();}}
    onKeyDown={(e)=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle();}}}/>;
}

// ---------------------------------------------------------------- GlassSlider
export function GlassSlider({value,defaultValue=40,min=0,max=100,maxWidth=280,onChange,ariaLabel='slider'}:{
  value?:number; defaultValue?:number; min?:number; max?:number; maxWidth?:number; onChange?:(v:number)=>void; ariaLabel?:string;
}){
  const [fitRef,cssW]=useFitWidth(maxWidth);
  const cssH=76, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const val=value!==undefined?value:defaultValue;
  const st=useRef({v:new Spring((val-min)/(max-min)),drag:false});
  useEffect(()=>{ if(!st.current.drag) st.current.v.set((val-min)/(max-min),false); },[val,min,max]);
  const CX=W/2, CY=H/2+6*DPR, trackHW=W/2-22*DPR, trackHH=8*DPR, thumbR=15*DPR;
  const xOf=(t:number)=>CX-trackHW+2*trackHW*t;
  const buildBase=useCallback(()=>{
    const surf=surfRef.current!, base=baseRef.current!.getContext('2d')!;
    const s=surf.s; s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,trackHW,trackHH,trackHH),x0:CX-trackHW-26,y0:CY-trackHH-26,x1:CX+trackHW+26,y1:CY+trackHH+26,
      et:10*DPR,...CAP,...CAP_STRIP});
    base.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,trackHW,trackHH]);
  useEffect(()=>{ buildBase(); },[buildBase]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const sp=st.current.v; if(!sp.settled&&!st.current.drag){ if(!REDUCED) sp.step(dt); else {sp.x=sp.target;sp.v=0;} }
    const t=Math.min(1,Math.max(0,sp.x));
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H); s.drawImage(base,0,0);
    const tx=xOf(t);
    surf.glass4({sdf:sdfCirc(tx,CY,thumbR),x0:tx-thumbR-24,y0:CY-thumbR-24,x1:tx+thumbR+24,y1:CY+thumbR+24,et:10*DPR,refrRim:34,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,String(Math.round(min+(max-min)*t)),CX,CY-24*DPR,`500 ${11*DPR}px ${FONT}`,INK,1);
  });
  const setFromEvent=(e:React.PointerEvent)=>{
    const r=(e.target as HTMLCanvasElement).getBoundingClientRect();
    const px=(e.clientX-r.left)*DPR;
    const t=Math.min(1,Math.max(0,(px-(CX-trackHW))/(2*trackHW)));
    st.current.v.set(t); onChange?.(Math.round(min+(max-min)*t));
  };
  return <div ref={fitRef} style={{width:'100%',maxWidth}}>
   <canvas ref={cvRef} role="slider" aria-valuemin={min} aria-valuemax={max} aria-valuenow={Math.round(val)} aria-label={ariaLabel} tabIndex={0}
    style={{width:cssW,height:cssH,cursor:'pointer',touchAction:'none',display:'block'}}
    onPointerDown={(e)=>{(e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);st.current.drag=true;setFromEvent(e);e.preventDefault();}}
    onPointerMove={(e)=>{if(st.current.drag) setFromEvent(e);}}
    onPointerUp={()=>{st.current.drag=false;}}
    onPointerCancel={()=>{st.current.drag=false;}}
    onKeyDown={(e)=>{const d=e.key==='ArrowRight'?0.05:e.key==='ArrowLeft'?-0.05:0; if(d){e.preventDefault();const t=Math.min(1,Math.max(0,st.current.v.target+d));st.current.v.set(t);onChange?.(Math.round(min+(max-min)*t));}}}/>
   </div>;
}

// ---------------------------------------------------------------- GlassSegmentedControl
export function GlassSegmentedControl({options=['Day','Week','Month'],value,defaultValue,maxWidth=300,onChange,ariaLabel='segmented control'}:{
  options?:string[]; value?:string; defaultValue?:string; maxWidth?:number; onChange?:(v:string)=>void; ariaLabel?:string;
}){
  const [fitRef,cssW]=useFitWidth(maxWidth);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const sel=value!==undefined?value:(defaultValue??options[0]);
  const idx0=Math.max(0,options.indexOf(sel));
  const st=useRef({x:new Spring(idx0),drag:false,moved:0,downX:0,startX:0});
  useEffect(()=>{ const i=Math.max(0,options.indexOf(sel)); if(!st.current.drag) st.current.x.set(i); },[sel,options]);
  const CX=W/2, CY=H/2, stripHW=W/2-4*DPR, stripHH=28*DPR;
  const n=options.length, segW=(2*stripHW-8*DPR)/n, thumbHW=segW/2-2*DPR, thumbHH=stripHH-4*DPR;
  const segCX=(i:number)=>CX-stripHW+4*DPR+segW*(i+0.5);
  const buildBase=useCallback(()=>{
    const surf=surfRef.current!, base=baseRef.current!.getContext('2d')!;
    const s=surf.s; s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(CX,CY,stripHW,stripHH,stripHH),x0:CX-stripHW-30,y0:CY-stripHH-30,x1:CX+stripHW+30,y1:CY+stripHH+30,
      et:12*DPR,...CAP,...CAP_STRIP});
    base.drawImage(surf.sc,0,0);
  },[W,H,CX,CY,stripHW,stripHH]);
  useEffect(()=>{ buildBase(); },[buildBase]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const sp=st.current.x;
    if(!st.current.drag&&!sp.settled){ if(!REDUCED) sp.step(dt); else {sp.x=sp.target;sp.v=0;} }
    const i=Math.min(n-1,Math.max(0,sp.x));
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H); s.drawImage(base,0,0);
    const tx=segCX(i);
    surf.glass4({sdf:sdfRR(tx,CY,thumbHW,thumbHH,thumbHH),x0:tx-thumbHW-26,y0:CY-thumbHH-26,x1:tx+thumbHW+26,y1:CY+thumbHH+26,
      et:10*DPR,refrRim:45,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const font=`500 ${11*DPR}px ${FONT}`;
    options.forEach((op,k)=>{
      const x=segCX(k);
      const w=sstep(1-(Math.abs(x-tx)/(segW*0.55)));
      label(ctx,op,x,CY,font,WHITE,1);
      if(w>0.01) label(ctx,op,x,CY,font,LIME,w);
    });
  });
  const optFromX=(px:number)=>{ let best=0,bd=1e9; for(let k=0;k<n;k++){const d=Math.abs(px-segCX(k)); if(d<bd){bd=d;best=k;}} return best; };
  return <div ref={fitRef} style={{width:'100%',maxWidth}}>
   <canvas ref={cvRef} role="tablist" aria-label={ariaLabel} tabIndex={0}
    style={{width:cssW,height:cssH,cursor:'pointer',touchAction:'none',display:'block'}}
    onPointerDown={(e)=>{const c=e.target as HTMLCanvasElement;c.setPointerCapture(e.pointerId);
      const px=(e.clientX-c.getBoundingClientRect().left)*DPR;
      st.current.drag=true; st.current.moved=0; st.current.downX=px; st.current.startX=st.current.x.x; e.preventDefault();}}
    onPointerMove={(e)=>{if(!st.current.drag)return;
      const px=(e.clientX-(e.target as HTMLCanvasElement).getBoundingClientRect().left)*DPR;
      const dx=px-st.current.downX; st.current.moved=Math.max(st.current.moved,Math.abs(dx));
      st.current.x.x=Math.min(n-1,Math.max(0,st.current.startX+dx/segW)); st.current.x.v=0;}}
    onPointerUp={(e)=>{if(!st.current.drag)return; st.current.drag=false;
      const px=(e.clientX-(e.target as HTMLCanvasElement).getBoundingClientRect().left)*DPR;
      const i=st.current.moved<6*DPR?optFromX(px):Math.round(st.current.x.x);
      st.current.x.set(i); onChange?.(options[i]);}}
    onPointerCancel={()=>{st.current.drag=false;st.current.x.set(Math.round(st.current.x.x));}}
    onKeyDown={(e)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(d){e.preventDefault();
      const i=Math.min(n-1,Math.max(0,Math.round(st.current.x.target)+d)); st.current.x.set(i); onChange?.(options[i]);}}}/>
   </div>;
}
