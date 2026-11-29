// @ts-nocheck
// GOAT UI glass batch 10a (own code) - stat chart/sparkline, timeline, vertical stepper, toggle group.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
import {chevron} from './glass-tabs';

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
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,font:string,col:string,alpha:number,align:CanvasTextAlign='left'){
  c.save(); c.globalAlpha=Math.min(1,Math.max(0,alpha)); c.font=font; c.textAlign=align; c.textBaseline='middle'; c.shadowColor='rgba(0,0,0,0.85)'; c.shadowBlur=6*DPR; c.fillStyle=col; c.fillText(text,x,y); c.restore();
}

// ---------------------------------------------------------------- GlassSparkline (stat chart)
export function GlassSparkline({label:lbl,value,data,width=180,ariaLabel}:{
  label:string; value:string; data:number[]; width?:number; ariaLabel?:string;
}){
  const cssW=width, cssH=110, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({inT:new Spring(0),hov:-1});
  useEffect(()=>{ st.current.inT.set(1); },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.inT.step(dt); else { st.current.inT.x=st.current.inT.target; }
    const t=st.current.inT.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const a=Math.min(1,t*1.6), dy=(1-t)*10*DPR;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:dy,x1:W,y1:H+dy,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    label(ctx,lbl,14*DPR,dy+18*DPR,`500 10.5px ${FONT}`,MUT,a);
    label(ctx,value,14*DPR,dy+40*DPR,`500 20px ${FONT}`,INK,a);
    // sparkline area
    const gx=14*DPR, gw=W-28*DPR, gy=dy+62*DPR, gh=H-dy-62*DPR-14*DPR;
    const lo=Math.min(...data), hi=Math.max(...data), span=Math.max(1e-6,hi-lo);
    const pts=data.map((v,i)=>[gx+gw*i/(data.length-1),gy+gh-(gh)*( (v-lo)/span )]);
    // reveal clip by entrance
    ctx.save(); ctx.globalAlpha=a;
    ctx.beginPath(); ctx.rect(gx-2,gy-4,gw*t+4,gh+8); ctx.clip();
    ctx.beginPath();
    pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.strokeStyle=OLIVE; ctx.lineWidth=1.8*DPR; ctx.lineJoin='round'; ctx.stroke();
    ctx.lineTo(pts[pts.length-1][0],gy+gh); ctx.lineTo(pts[0][0],gy+gh); ctx.closePath();
    ctx.fillStyle='rgba(56,189,248,0.12)'; ctx.fill();
    // end dot
    const [ex,ey]=pts[pts.length-1];
    ctx.beginPath(); ctx.arc(ex,ey,3*DPR,0,7); ctx.fillStyle=OLIVE; ctx.fill();
    ctx.beginPath(); ctx.arc(ex,ey,5.5*DPR,0,7); ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=DPR; ctx.stroke();
    ctx.restore();
  });
  return <canvas ref={cvRef} role="img" aria-label={ariaLabel||`${lbl} ${value}`}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassTimeline
export interface TimelineItem{ title:string; time:string; done?:boolean; }
export function GlassTimeline({items,maxWidth=320,ariaLabel='timeline'}:{
  items:TimelineItem[]; maxWidth?:number; ariaLabel?:string;
}){
  const ROW=52, PADX=14, PADY=14;
  const cssW=maxWidth, cssH=PADY*2+items.length*ROW-10;
  const W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({inT:new Spring(0)});
  useEffect(()=>{ st.current.inT.set(1); },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.inT.step(dt); else { st.current.inT.x=st.current.inT.target; }
    const t=st.current.inT.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const a=Math.min(1,t*1.6), dy=(1-t)*10*DPR;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:dy,x1:W,y1:H+dy,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    const nx=(PADX+11)*DPR;
    // connector line
    ctx.save(); ctx.globalAlpha=a*0.5; ctx.strokeStyle=MUT; ctx.lineWidth=DPR; ctx.setLineDash([3*DPR,4*DPR]);
    ctx.beginPath(); ctx.moveTo(nx,(PADY+18)*DPR+dy); ctx.lineTo(nx,H-(PADY+18)*DPR+dy); ctx.stroke(); ctx.restore();
    items.forEach((it,i)=>{
      const y=(PADY+26+i*ROW)*DPR+dy;
      const itemA=a*Math.max(0,Math.min(1,t*items.length-i*0.6));
      // node
      ctx.save(); ctx.globalAlpha=itemA;
      ctx.beginPath(); ctx.arc(nx,y,7*DPR,0,7);
      ctx.fillStyle=it.done?OLIVE:'rgba(255,255,255,0.65)'; ctx.fill();
      ctx.lineWidth=1.5*DPR; ctx.strokeStyle=it.done?OLIVE:MUT; ctx.stroke();
      if(it.done) chevron(ctx,nx,y+0.5*DPR,3*DPR,Math.PI/2,WHITE,1); // check-ish tick via chevron down pair
      ctx.restore();
      label(ctx,it.title,(PADX+28)*DPR,y-8*DPR,`500 12.5px ${FONT}`,INK,itemA);
      label(ctx,it.time,(PADX+28)*DPR,y+9*DPR,`400 10.5px ${FONT}`,MUT,itemA*0.9);
    });
  });
  return <canvas ref={cvRef} role="list" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassStepperVertical
export function GlassStepperVertical({steps,current=1,maxWidth=300,ariaLabel='progress'}:{
  steps:string[]; current?:number; maxWidth?:number; ariaLabel?:string;
}){
  const ROW=46, PADX=14, PADY=14;
  const cssW=maxWidth, cssH=PADY*2+steps.length*ROW-8;
  const W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({prog:new Spring(current)});
  useEffect(()=>{ st.current.prog.set(current); },[current]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.prog.step(dt); else { st.current.prog.x=st.current.prog.target; }
    const prog=st.current.prog.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const nx=(PADX+12)*DPR;
    // spine: muted full, olive up to progress (spring)
    const y0=(PADY+23)*DPR, y1=(PADY+23+(steps.length-1)*ROW)*DPR;
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.4)'; ctx.lineWidth=2*DPR;
    ctx.beginPath(); ctx.moveTo(nx,y0); ctx.lineTo(nx,y1); ctx.stroke();
    ctx.strokeStyle=OLIVE; ctx.lineCap='round';
    const py=y0+(y1-y0)*Math.max(0,Math.min(1,(prog-0)/(steps.length-1||1)));
    ctx.beginPath(); ctx.moveTo(nx,y0); ctx.lineTo(nx,py); ctx.stroke(); ctx.restore();
    steps.forEach((t2,i)=>{
      const y=(PADY+23+i*ROW)*DPR;
      const doneN=i<prog, actN=i===Math.round(prog);
      const r=10*DPR;
      ctx.save();
      ctx.beginPath(); ctx.arc(nx,y,r,0,7);
      ctx.fillStyle=doneN?OLIVE:'rgba(255,255,255,0.7)'; ctx.fill();
      ctx.lineWidth=1.6*DPR; ctx.strokeStyle=doneN||actN?OLIVE:MUT; ctx.stroke();
      label(ctx,String(i+1),nx,y+0.5*DPR,`500 10px ${FONT}`,doneN?LIME:MUT,1,'center');
      ctx.restore();
      label(ctx,t2,(PADX+32)*DPR,y,`500 ${actN?13:12}px ${FONT}`,actN?INK:MUT,actN||doneN?1:0.75);
    });
  });
  return <canvas ref={cvRef} role="list" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassToggleGroup
export function GlassToggleGroup({options,defaultOn=[],onChange,ariaLabel='toggle group'}:{
  options:string[]; defaultOn?:string[]; onChange?:(on:string[])=>void; ariaLabel?:string;
}){
  const [on,setOn]=useState<string[]>(defaultOn);
  const F=`500 12px ${FONT}`;
  const [widths,setWidths]=useState<number[]>(()=>options.map(o=>o.length*7));
  useEffect(()=>{
    const c=document.createElement('canvas').getContext('2d')!; c.font=F;
    const m=()=>setWidths(options.map(o=>Math.ceil(c.measureText(o).width)+2));
    if((document as any).fonts?.load) (document as any).fonts.load(F).then(m); else m();
  },[options.join('|')]);
  const HPAD=14, GAP=8, cssH=40;
  const cssW=widths.reduce((a,b)=>a+b+HPAD*2,0)+(options.length-1)*GAP;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({spr:new Map<string,Spring>(),hov:-1,hovA:new Spring(0)});
  const sprOf=(o:string)=>{ let s=st.current.spr.get(o); if(!s){ s=new Spring(on.includes(o)?1:0); st.current.spr.set(o,s); } return s; };
  useEffect(()=>{ options.forEach(o=>sprOf(o).set(on.includes(o)?1:0)); },[on,options]);
  const xOf=(i:number)=>{ let x=0; for(let k=0;k<i;k++) x+=widths[k]+HPAD*2+GAP; return x; };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    st.current.spr.forEach(sp=>{ if(!REDUCED) sp.step(dt); else { sp.x=sp.target; sp.v=0; } });
    if(!REDUCED) st.current.hovA.step(dt); else { st.current.hovA.x=st.current.hovA.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    options.forEach((o,i)=>{
      const t=sprOf(o).x;
      const x=xOf(i)*DPR, w=(widths[i]+HPAD*2)*DPR, cx=x+w/2, cy=H/2;
      const tint:[number,number,number]=[128+(183-128)*t,132+(226-132)*t,140+(90-140)*t];
      surf.glass4({sdf:sdfRR(cx,cy,w/2,H/2-2*DPR,H/2-2*DPR),x0:x-14,y0:-14,x1:x+w+14,y1:H+14,
        et:9*DPR,...CAP,...CAP_STRIP,tint,tintMix:0.10+0.20*t});
    });
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    options.forEach((o,i)=>{
      const t=sprOf(o).x;
      const x=xOf(i)*DPR, w=(widths[i]+HPAD*2)*DPR;
      if(i===st.current.hov){ ctx.save(); ctx.globalAlpha=0.10*st.current.hovA.x; ctx.fillStyle='#fff';
        roundRectPath(ctx,x+2*DPR,2*DPR,w-4*DPR,H-4*DPR,H/2); ctx.fill(); ctx.restore(); }
      label(ctx,o,x+w/2,H/2,F,t>0.5?OLIVE:INK,1,'center');
    });
  });
  const hit=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left;
    for(let i=0;i<options.length;i++){ if(px>=xOf(i)&&px<xOf(i)+widths[i]+HPAD*2) return i; }
    return -1;
  };
  return <canvas ref={cvRef} role="group" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ const i=hit(e); if(i!==st.current.hov){ st.current.hov=i; st.current.hovA.set(i>=0?1:0); } }}
    onPointerLeave={()=>{ st.current.hov=-1; st.current.hovA.set(0); }}
    onPointerDown={(e)=>{ const i=hit(e); if(i<0) return;
      const o=options[i];
      const next=on.includes(o)?on.filter(x=>x!==o):[...on,o];
      setOn(next); onChange?.(next); }}/>;
}
