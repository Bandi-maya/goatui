// @ts-nocheck
// GOAT UI glass cards (own code) - avatar and card on the Drive liquid glass material.
import React, {useEffect, useRef} from 'react';
import {GlassSurface, sdfRR, sdfCirc, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, paintProBackdrop, Spring} from './glass-engine';

const DPR=2;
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

// ---------------------------------------------------------------- GlassAvatar
// Disclosed placeholder: initials monogram drawn in the glass disc (no real photo).
export function GlassAvatar({initials,size=56}:{initials:string; size?:number}){
  const cssW=size+16, cssH=size+16, W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    const surf=new GlassSurface(W,H); surfRef.current=surf;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const CX=W/2, CY=H/2, R=(size/2)*DPR;
    surf.glass4({sdf:sdfCirc(CX,CY,R),x0:CX-R-24,y0:CY-R-24,x1:CX+R+24,y1:CY+R+24,
      et:9*DPR,refrRim:40,...CAP_SEL});
    const ctx=cv.getContext('2d')!;
    ctx.drawImage(surf.sc,0,0);
    ctx.font=`500 ${size*0.34*DPR}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=WHITE; ctx.fillText(initials,CX,CY+1*DPR);
  },[W,H,initials,size]);
  useRaf(()=>{});
  return <canvas ref={cvRef} role="img" aria-label={`avatar placeholder, initials ${initials}`}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassCard
export function GlassCard({title,body,footer,width=300}:{
  title:string; body:string[]; footer?:string; width?:number;
}){
  const pad=20, lineH=20, footH=footer?36:0;
  const cssW=width, cssH=pad*2+22+10+body.length*lineH+footH, W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    const surf=new GlassSurface(W,H);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const hw=W/2-6*DPR, hh=H/2-6*DPR;
    surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,18*DPR),x0:W/2-hw-32,y0:H/2-hh-32,x1:W/2+hw+32,y1:H/2+hh+32,
      et:12*DPR,...CAP,...CAP_STRIP});
    const ctx=cv.getContext('2d')!;
    ctx.drawImage(surf.sc,0,0);
    ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.font=`500 ${13.5*DPR}px ${FONT}`; ctx.fillStyle=WHITE;
    ctx.fillText(title,pad*DPR,(pad+11)*DPR);
    ctx.font=`500 ${11.5*DPR}px ${FONT}`; ctx.fillStyle='rgba(255,255,255,0.82)';
    body.forEach((ln,i)=>ctx.fillText(ln,pad*DPR,(pad+22+10+lineH*(i+0.5))*DPR));
    if(footer){
      const fy=H-(pad+footH/2)*DPR;
      ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=DPR;
      ctx.beginPath(); ctx.moveTo(pad*DPR,H-(pad+footH-10)*DPR); ctx.lineTo(W-pad*DPR,H-(pad+footH-10)*DPR); ctx.stroke();
      ctx.fillStyle=LIME; ctx.font=`500 ${11.5*DPR}px ${FONT}`;
      ctx.fillText(footer,pad*DPR,fy+5*DPR);
    }
  },[W,H,title,body,footer,pad,lineH,footH]);
  useRaf(()=>{});
  return <canvas ref={cvRef} role="group" aria-label={title} style={{width:cssW,height:cssH,display:'block'}}/>;
}
