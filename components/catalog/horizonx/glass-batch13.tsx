// @ts-nocheck
// GOAT UI glass batch 13 (own code) - FAB speed dial, bottom tab bar, bottom sheet, lightbox, tour card, consent banner, kbd hint, password strength field.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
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
function useFit(maxW:number,minW=200){
  const ref=useRef<HTMLDivElement|null>(null);
  const [w,setW]=useState(maxW);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const m=()=>setW(Math.max(minW,Math.min(maxW,el.clientWidth||maxW)));
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxW]);
  return [ref,w] as const;
}
function baseCard(surf:GlassSurface,W:number,H:number,R:number,hov=0){
  const s=surf.s;
  s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
  paintProBackdrop(s,W,H);
  surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
    et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.05*hov,rimT:12+26*hov});
}
function stepAll(st:{[k:string]:Spring},dt:number){
  if(!REDUCED) for(const k in st) st[k].step(dt);
  else for(const k in st) st[k].x=st[k].target;
}

// ---------------------------------------------------------------- GlassFabSpeedDial
export function GlassFabSpeedDial({actions=['Share','Edit','Delete'],onAction,ariaLabel='quick actions'}:{
  actions?:string[]; onAction?:(a:string)=>void; ariaLabel?:string;
}){
  const fab=52, act=36, gap=10;
  const cssW=170, cssH=fab+16+(act+gap)*actions.length;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [open,setOpen]=useState(false);
  const st=useRef({open:new Spring(0)});
  useEffect(()=>{ st.current.open.set(open?1:0); Spring.version++; },[open]);
  const fabCx=cssW-fab/2-10, fabCy=cssH-fab/2-8;
  const actAt=(x:number,y:number)=>{
    for(let i=0;i<actions.length;i++){
      const ay=cssH-16-fab-8-i*(act+gap)-act/2;
      if(Math.hypot(x-(cssW-10-act/2),y-ay)<=act/2+6) return i;
    }
    return -1;
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const t=st.current.open.x;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    // main fab
    surf.glass4({sdf:sdfCirc(fabCx*DPR,fabCy*DPR,fab/2*DPR),x0:(fabCx-fab/2)*DPR,y0:(fabCy-fab/2)*DPR,x1:(fabCx+fab/2)*DPR,y1:(fabCy+fab/2)*DPR,
      et:12*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    // action bubbles (scale/fade in)
    for(let i=0;i<actions.length;i++){
      const k=Math.max(0,Math.min(1,t*1.4-i*0.18));
      if(k<=0.01) continue;
      const ay=cssH-16-fab-8-i*(act+gap)-act/2;
      const r=act/2*k;
      surf.glass4({sdf:sdfCirc((cssW-10-act/2)*DPR,ay*DPR,r*DPR),x0:(cssW-10-act/2-r)*DPR,y0:(ay-r)*DPR,x1:(cssW-10-act/2+r)*DPR,y1:(ay+r)*DPR,
        et:9*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // plus / x morph
    ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=2.2*DPR; ctx.lineCap='round';
    ctx.translate(fabCx*DPR,fabCy*DPR); ctx.rotate(t*Math.PI/4);
    ctx.beginPath(); ctx.moveTo(-7*DPR,0); ctx.lineTo(7*DPR,0); ctx.moveTo(0,-7*DPR); ctx.lineTo(0,7*DPR); ctx.stroke();
    ctx.restore();
    // action labels
    for(let i=0;i<actions.length;i++){
      const k=Math.max(0,Math.min(1,t*1.4-i*0.18));
      if(k<=0.01) continue;
      const ay=cssH-16-fab-8-i*(act+gap)-act/2;
      label(ctx,actions[i],(cssW-10-act-10)*DPR,ay*DPR,`500 11px ${FONT}`,INK,k,'right');
    }
  });
  return <canvas ref={cvRef} role="button" aria-expanded={open} aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left, y=e.clientY-rc.top;
      if(Math.hypot(x-fabCx,y-fabCy)<=fab/2+4){ setOpen(o=>!o); return; }
      const i=actAt(x,y);
      if(i>=0&&open){ onAction?.(actions[i]); setOpen(false); }
    }}/>;
}

// ---------------------------------------------------------------- GlassTabBar
export function GlassTabBar({tabs=['Home','Gallery','Bookings','Profile'],active=0,maxWidth=340,onSelect,ariaLabel='tab bar'}:{
  tabs?:string[]; active?:number; maxWidth?:number; onSelect?:(i:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const cssH=60, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [sel,setSel]=useState(active);
  const [hovI,setHovI]=useState(-1);
  const seg=cssW/tabs.length;
  const idxAt=(x:number)=>Math.max(0,Math.min(tabs.length-1,Math.floor(x/seg)));
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,16*DPR),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.11});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    tabs.forEach((t,i)=>{
      const cx=(seg*(i+0.5))*DPR;
      const on=i===sel;
      // glyph dot + label
      ctx.save();
      if(on){ ctx.fillStyle=OLIVE; } else { ctx.fillStyle='rgba(232,238,246,0.55)'; }
      ctx.beginPath(); ctx.arc(cx,20*DPR,(on?4.4:3.4)*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      label(ctx,t,cx,40*DPR,`${on?'600':'400'} 10.5px ${FONT}`,on?OLIVE:MUT,i===hovI&&!on?0.95:1,'center');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="tablist" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{ const rc=cvRef.current!.getBoundingClientRect(); setHovI(idxAt(e.clientX-rc.left)); }}
      onPointerLeave={()=>setHovI(-1)}
      onPointerDown={(e)=>{ const rc=cvRef.current!.getBoundingClientRect(); const i=idxAt(e.clientX-rc.left);
        setSel(i); onSelect?.(i); Spring.version++; }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassBottomSheet
export function GlassBottomSheet({title='Share gallery',options=['Copy link','Email to client','Download ZIP'],maxWidth=320,defaultOpen=false,onPick,ariaLabel='bottom sheet'}:{
  title?:string; options?:string[]; maxWidth?:number; defaultOpen?:boolean; onPick?:(i:number)=>void; ariaLabel?:string;
}){
  const [open,setOpen]=useState(defaultOpen);
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=40, cssH=64+options.length*rowH+16, W=cssW*DPR, H=cssH*DPR, R=14*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({open:new Spring(0)});
  useEffect(()=>{ st.current.open.set(open?1:0); Spring.version++; },[open]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const t=st.current.open.x;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    if(t>0.01){
      // sheet slides up from bottom
      const sh=H*t;
      surf.glass4({sdf:sdfRR(W/2,H-sh/2,W/2-3*DPR,sh/2,R),x0:0,y0:H-sh,x1:W,y1:H,
        et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    } else {
      // closed: peek handle strip at the bottom
      surf.glass4({sdf:sdfRR(W/2,H-14*DPR,W/2-3*DPR,14*DPR,14*DPR),x0:0,y0:H-28*DPR,x1:W,y1:H,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    if(t<=0.01){
      ctx.save(); ctx.fillStyle='rgba(232,238,246,0.55)';
      roundRectPath(ctx,W/2-18*DPR,H-16*DPR,36*DPR,4*DPR,2*DPR); ctx.fill(); ctx.restore();
      label(ctx,'Tap to open',W/2,H-34*DPR,`500 10px ${FONT}`,MUT,0.85,'center');
    }
    if(t>0.01){
      const sh=H*t, top=H-sh;
      // grab handle
      ctx.save(); ctx.fillStyle='rgba(232,238,246,0.5)';
      roundRectPath(ctx,W/2-18*DPR,top+10*DPR,36*DPR,4*DPR,2*DPR); ctx.fill(); ctx.restore();
      label(ctx,title,W/2,top+32*DPR,`600 13px ${FONT}`,INK,Math.min(1,t*1.6),'center');
      options.forEach((o,i)=>{
        const oy=top+(64+i*rowH)*DPR;
        if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.25)'; ctx.lineWidth=1*DPR;
          ctx.beginPath(); ctx.moveTo(16*DPR,oy-rowH*DPR/2); ctx.lineTo(W-16*DPR,oy-rowH*DPR/2); ctx.stroke(); ctx.restore(); }
        label(ctx,o,20*DPR,oy,`500 12px ${FONT}`,INK,Math.min(1,t*1.6));
        chevron(ctx,W-24*DPR,oy,4*DPR,0,MUT,Math.min(1,t*1.6));
      });
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="dialog" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        if(!open){ setOpen(true); return; }
        const i=Math.floor((y-64)/rowH);
        if(i>=0&&i<options.length){ onPick?.(i); }
        setOpen(false);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassLightbox
export function GlassLightbox({caption='Lakeside 04 - final edit',counter='4 / 24',maxWidth=320,ariaLabel='lightbox'}:{
  caption?:string; counter?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=220, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [zoom,setZoom]=useState(false);
  const st=useRef({zoom:new Spring(0)});
  useEffect(()=>{ st.current.zoom.set(zoom?1:0); Spring.version++; },[zoom]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const z=st.current.zoom.x;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // photo placeholder (muted gradient, zooms)
    ctx.save(); roundRectPath(ctx,8*DPR,8*DPR,W-16*DPR,H-56*DPR,(R-4*DPR)); ctx.clip();
    const g=ctx.createLinearGradient(0,0,W,H*0.8);
    g.addColorStop(0,'rgb(170,190,210)'); g.addColorStop(1,'rgb(210,196,172)');
    ctx.fillStyle=g;
    const zx=1+0.25*z;
    ctx.fillRect(W/2-(W/2)*zx,8*DPR+((H-64*DPR)/2)*(1-zx),W*zx,(H-64*DPR)*zx);
    ctx.restore();
    // top bar: counter + close
    label(ctx,counter,16*DPR,22*DPR,`500 10.5px ${FONT}`,WHITE,1);
    ctx.save(); ctx.strokeStyle=WHITE; ctx.lineWidth=1.7*DPR; ctx.lineCap='round';
    const cx2=W-24*DPR, cy2=22*DPR;
    ctx.shadowColor='rgba(0,0,0,0.3)'; ctx.shadowBlur=2*DPR;
    ctx.beginPath(); ctx.moveTo(cx2-4*DPR,cy2-4*DPR); ctx.lineTo(cx2+4*DPR,cy2+4*DPR);
    ctx.moveTo(cx2+4*DPR,cy2-4*DPR); ctx.lineTo(cx2-4*DPR,cy2+4*DPR); ctx.stroke(); ctx.restore();
    // chevrons
    chevron(ctx,22*DPR,(H-40*DPR)/2,5.5*DPR,Math.PI,WHITE,1);
    chevron(ctx,W-22*DPR,(H-40*DPR)/2,5.5*DPR,0,WHITE,1);
    // caption bar
    ctx.save(); ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=3*DPR; ctx.shadowOffsetY=1*DPR;
    label(ctx,caption,W/2,H-26*DPR,`500 11.5px ${FONT}`,WHITE,1,'center');
    ctx.restore();
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="dialog" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'zoom-in',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(x>cssW-40&&y<40) return; // close affordance (visual only)
        setZoom(v=>!v);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTourCard
export function GlassTourCard({step=2,total=4,title='Client proofing',body='Clients can favorite and comment on photos directly in the shared gallery.',maxWidth=280,onNext,onSkip,ariaLabel='onboarding tour'}:{
  step?:number; total?:number; title?:string; body?:string; maxWidth?:number; onNext?:()=>void; onSkip?:()=>void; ariaLabel?:string;
}){
  const [n,setN]=useState(step);
  const [wrapRef,cssW]=useFit(maxWidth,230);
  const cssH=148, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useEffect(()=>{ Spring.version++; },[n]);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,`Step ${n} of ${total}`,16*DPR,22*DPR,`600 9.5px ${FONT}`,MUT,0.9);
    label(ctx,title,16*DPR,44*DPR,`600 14px ${FONT}`,INK,1);
    // wrapped body (2 lines)
    ctx.font=`400 11px ${FONT}`;
    const words=body.split(' '); let l1='',l2='';
    for(const w of words){ if(ctx.measureText(l1+' '+w).width<(cssW-32)*DPR) l1=(l1?l1+' ':'')+w; else l2=(l2?l2+' ':'')+w; }
    label(ctx,l1,16*DPR,66*DPR,`400 11px ${FONT}`,MUT,1);
    if(l2) label(ctx,l2,16*DPR,82*DPR,`400 11px ${FONT}`,MUT,0.95);
    // dots
    for(let i=0;i<total;i++){
      ctx.save(); ctx.fillStyle=i+1===n?OLIVE:'rgba(232,238,246,0.4)';
      ctx.beginPath(); ctx.arc((16+i*12)*DPR,106*DPR,(i+1===n?3.2:2.4)*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    }
    // actions
    label(ctx,'Skip',W-24*DPR,106*DPR,`500 11px ${FONT}`,MUT,0.9,'right');
    const bw=84*DPR, bx=W-24*DPR-bw, by=118*DPR;
    ctx.save(); ctx.fillStyle='rgba(125,211,252,0.8)';
    roundRectPath(ctx,bx,by,bw,22*DPR,11*DPR); ctx.fill(); ctx.restore();
    label(ctx,n===total?'Done':'Next',bx+bw/2-6*DPR,by+11*DPR,`600 11px ${FONT}`,OLIVE,1,'center');
    chevron(ctx,bx+bw-14*DPR,by+11*DPR,3.5*DPR,0,OLIVE,1);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="dialog" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y>=118&&y<=140&&x>=cssW-24-84){ setN(v=>v>=total?1:v+1); onNext?.(); }
        else if(y>96&&y<116&&x>cssW-70){ setN(1); onSkip?.(); }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassConsentBanner
export function GlassConsentBanner({text='Cookies keep your galleries loading fast.',acceptLabel='Accept',declineLabel='Decline',maxWidth=340,onChoice,ariaLabel='consent banner'}:{
  text?:string; acceptLabel?:string; declineLabel?:string; maxWidth?:number; onChoice?:(ok:boolean)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const cssH=76, W=cssW*DPR, H=cssH*DPR, R=14*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [gone,setGone]=useState(false);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // cookie glyph
    ctx.save(); ctx.fillStyle='rgba(138,122,94,0.8)';
    ctx.beginPath(); ctx.arc(26*DPR,H/2,11*DPR,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(246,247,248,0.9)';
    for(const [dx,dy] of[[-3,-3],[3,-1],[0,4]] as const){ ctx.beginPath(); ctx.arc((26+dx)*DPR,(cssH/2+dy)*DPR,1.6*DPR,0,Math.PI*2); ctx.fill(); }
    ctx.restore();
    label(ctx,text,46*DPR,H/2-8*DPR,`400 11px ${FONT}`,INK,0.95);
    label(ctx,'Manage preferences',46*DPR,H/2+10*DPR,`500 10px ${FONT}`,MUT,0.9);
    // buttons
    const bw=64*DPR, bh=24*DPR;
    ctx.save(); ctx.fillStyle='rgba(125,211,252,0.9)';
    roundRectPath(ctx,W-12*DPR-bw,H/2-bh/2,bw,bh,12*DPR); ctx.fill(); ctx.restore();
    label(ctx,acceptLabel,W-12*DPR-bw/2,H/2,`600 10.5px ${FONT}`,OLIVE,1,'center');
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.5)'; ctx.lineWidth=1*DPR;
    roundRectPath(ctx,W-20*DPR-bw*2,H/2-bh/2,bw,bh,12*DPR); ctx.stroke(); ctx.restore();
    label(ctx,declineLabel,W-20*DPR-bw*1.5,H/2,`500 10.5px ${FONT}`,MUT,1,'center');
  });
  if(gone) return null;
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="region" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left;
        if(x>cssW-12-64){ setGone(true); onChoice?.(true); }
        else if(x>cssW-20-128){ setGone(true); onChoice?.(false); }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassKbdHint
export function GlassKbdHint({keys=['⌘','K'],action='Quick search',maxWidth=220,ariaLabel='keyboard shortcut'}:{
  keys?:string[]; action?:string; maxWidth?:number; ariaLabel?:string;
}){
  const cssH=34;
  const [cssW,setCssW]=useState(maxWidth);
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const ctx=cv.getContext('2d')!;
    // measure chips
    ctx.font=`600 11px ${FONT}`;
    const chips=keys.map(k=>ctx.measureText(k).width/DPR+16);
    const totalChips=chips.reduce((a,b)=>a+b,0)+(keys.length-1)*6;
    ctx.font=`400 11.5px ${FONT}`;
    const actionW=ctx.measureText(action).width/DPR;
    const need=16+totalChips+12+actionW+14;
    if(Math.abs(need-cssW)>4){ setCssW(Math.min(maxWidth,Math.ceil(need))); return; }
    // one glass capsule
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,H/2-3*DPR),x0:0,y0:0,x1:W,y1:H,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    let x=16*DPR;
    keys.forEach((k,i)=>{
      const cw=chips[i]*DPR;
      ctx.save(); ctx.fillStyle='rgba(246,247,248,0.85)';
      roundRectPath(ctx,x,7*DPR,cw,20*DPR,6*DPR); ctx.fill();
      ctx.strokeStyle='rgba(232,238,246,0.4)'; ctx.lineWidth=1*DPR;
      roundRectPath(ctx,x+0.5*DPR,7.5*DPR,cw-1*DPR,19*DPR,5.5*DPR); ctx.stroke(); ctx.restore();
      label(ctx,k,x+cw/2,17*DPR,`600 11px ${FONT}`,INK,1,'center');
      x+=cw+6*DPR;
    });
    label(ctx,action,x+6*DPR,17*DPR,`400 11.5px ${FONT}`,MUT,1);
  });
  return <canvas ref={cvRef} role="note" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassPasswordField
export function GlassPasswordField({label:fl='Password',maxWidth=280,onChange,ariaLabel='password'}:{
  label?:string; maxWidth?:number; onChange?:(v:string)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cssH=92, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [val,setVal]=useState('');
  const [show,setShow]=useState(false);
  const [focus,setFocus]=useState(false);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  const st=useRef({focus:new Spring(0)});
  useEffect(()=>{ st.current.focus.set(focus?1:0); },[focus]);
  const strength=(v:string)=>{
    let sc=0;
    if(v.length>=8) sc++;
    if(/[A-Z]/.test(v)&&/[a-z]/.test(v)) sc++;
    if(/\d/.test(v)) sc++;
    if(/[^A-Za-z0-9]/.test(v)) sc++;
    return sc; // 0-4
  };
  const names=['Too short','Weak','Fair','Good','Strong'];
  const tones=['#fcd34d','#fcd34d','rgba(232,238,246,0.72)','#7dd3fc','#7dd3fc'];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,42*DPR,W/2-3*DPR,24*DPR,12*DPR),x0:0,y0:18*DPR,x1:W,y1:66*DPR,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.06*st.current.focus.x});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,2*DPR,10*DPR,`500 10px ${FONT}`,MUT,0.9);
    const shown=show?val:'•'.repeat(val.length);
    label(ctx,shown||' ',16*DPR,42*DPR,`500 13px ${FONT}`,INK,1);
    if(focus){
      ctx.save(); ctx.fillStyle=INK;
      const tw=ctx.measureText(shown).width;
      ctx.fillRect(16*DPR+tw+2*DPR,34*DPR,1.2*DPR,16*DPR); ctx.restore();
    }
    // eye toggle
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.5*DPR;
    const ex=W-26*DPR, ey=42*DPR;
    ctx.beginPath(); ctx.ellipse(ex,ey,8*DPR,5*DPR,0,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(ex,ey,2.2*DPR,0,Math.PI*2); ctx.stroke();
    if(!show){ ctx.beginPath(); ctx.moveTo(ex-9*DPR,ey+7*DPR); ctx.lineTo(ex+9*DPR,ey-7*DPR); ctx.stroke(); }
    ctx.restore();
    // strength meter
    const sc=strength(val);
    for(let i=0;i<4;i++){
      ctx.save(); ctx.fillStyle=i<sc?tones[sc]:'rgba(232,238,246,0.25)';
      roundRectPath(ctx,(16+i*((cssW-90)/4+6))*DPR,74*DPR,((cssW-90)/4)*DPR,4*DPR,2*DPR); ctx.fill(); ctx.restore();
    }
    label(ctx,val?names[sc]:'8+ chars, mixed case, number, symbol',16*DPR,86*DPR,`500 9.5px ${FONT}`,val?tones[sc]:MUT,0.95);
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        e.preventDefault();
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left;
        if(x>cssW-44&&e.clientY-rc.top>24&&e.clientY-rc.top<60){ setShow(v=>!v); Spring.version++; return; }
        hiddenRef.current?.focus();
      }}/>
    <input ref={hiddenRef} type={show?'text':'password'} aria-label={ariaLabel} value={val}
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
      onChange={(e)=>{ setVal(e.target.value); onChange?.(e.target.value); Spring.version++; }}/>
  </div>;
}
