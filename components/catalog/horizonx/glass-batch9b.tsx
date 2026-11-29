// @ts-nocheck
// GOAT UI glass batch 9b (own code) - skeleton, avatar group, stat card, empty state on the Drive liquid glass material.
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

// ---------------------------------------------------------------- GlassSkeleton (shimmer placeholder)
export function GlassSkeleton({lines=3,avatar=true,maxWidth=300,ariaLabel='loading'}:{
  lines?:number; avatar?:boolean; maxWidth?:number; ariaLabel?:string;
}){
  const cssW=maxWidth, cssH=(avatar?44:0)+lines*22+16;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  // shimmer is a genuinely continuous animation: dedicated always-on loop (sleeps only under reduced motion)
  useEffect(()=>{
    if(REDUCED){ Spring.version++; return; }
    let raf=0; const loop=()=>{ Spring.version++; raf=requestAnimationFrame(loop); };
    raf=requestAnimationFrame(loop); return ()=>cancelAnimationFrame(raf);
  },[]);
  const t0=useRef(performance.now());
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const ph=REDUCED?0.5:((performance.now()-t0.current)/1400)%1; // sweep phase
    const bar=(x:number,y:number,w:number,h:number,r:number)=>{
      surf.glass4({sdf:sdfRR(x+w/2,y+h/2,w/2,h/2,r),x0:x-14,y0:y-14,x1:x+w+14,y1:y+h+14,
        et:9*DPR,...CAP,...CAP_STRIP,tintMix:0.08});
    };
    let y=8*DPR;
    if(avatar){
      const ax=8*DPR+18*DPR, ay=y+18*DPR;
      surf.glass4({sdf:sdfCirc(ax,ay,18*DPR),x0:ax-34,y0:ay-34,x1:ax+34,y1:ay+34,et:9*DPR,refrRim:32,...CAP,...CAP_STRIP,tintMix:0.08});
      bar(52*DPR,y+6*DPR,cssW*DPR*0.45,10*DPR,5*DPR);
      bar(52*DPR,y+24*DPR,cssW*DPR*0.30,10*DPR,5*DPR);
      y+=44*DPR;
    }
    for(let i=0;i<lines;i++){ bar(8*DPR,y,cssW*DPR*(i===lines-1?0.55:0.85),10*DPR,5*DPR); y+=22*DPR; }
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // sheen sweep
    if(!REDUCED){
      const gx=-W*0.3+ph*W*1.6;
      const g=ctx.createLinearGradient(gx-60*DPR,0,gx+60*DPR,0);
      g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.5,'rgba(255,255,255,0.20)'); g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.save(); ctx.fillStyle=g;
      roundRectPath(ctx,0,0,W,H,10*DPR); ctx.clip(); ctx.fillRect(0,0,W,H); ctx.restore();
    }
  });
  return <canvas ref={cvRef} role="status" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassAvatarGroup
export function GlassAvatarGroup({members,max=4,ariaLabel='avatar group'}:{
  members:string[]; max?:number; ariaLabel?:string; // members: initials (placeholder avatars, disclosed)
}){
  const shown=members.slice(0,max);
  const extra=members.length-shown.length;
  const D=40, OV=12, PAD=6, cssH=D+PAD*2;
  const count=shown.length+(extra>0?1:0);
  const cssW=PAD*2+D+(count-1)*(D-OV);
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:-1,hovA:new Spring(0)});
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.hovA.step(dt); else { st.current.hovA.x=st.current.hovA.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    ctx.clearRect(0,0,W,H);
    // pass 1: accumulate all discs on the surface, then composite once (overlapping
    // glass must not paint over earlier initials)
    const lifts:number[]=[];
    for(let i=0;i<count;i++){
      const cx=(PAD+D/2+i*(D-OV))*DPR, cy=H/2, r=D*DPR/2;
      const lift=i===st.current.hov?st.current.hovA.x*2*DPR:0;
      lifts.push(lift);
      surf.glass4({sdf:sdfCirc(cx,cy-lift,r-2*DPR),x0:cx-r-18,y0:cy-lift-r-18,x1:cx+r+18,y1:cy-lift+r+18,
        et:8*DPR,refrRim:34,...CAP_SEL});
    }
    ctx.drawImage(surf.sc,0,0);
    // pass 2: separator rings + initials on top
    for(let i=0;i<count;i++){
      const cx=(PAD+D/2+i*(D-OV))*DPR, cy=H/2, r=D*DPR/2, lift=lifts[i];
      ctx.save(); ctx.strokeStyle='rgba(236,231,223,0.9)'; ctx.lineWidth=2*DPR;
      ctx.beginPath(); ctx.arc(cx,cy-lift,r-1*DPR,0,7); ctx.stroke(); ctx.restore();
      const txt=i<shown.length?shown[i]:`+${extra}`;
      label(ctx,txt,cx,cy-lift+1*DPR,`500 ${txt.length>2?10:12}px ${FONT}`,WHITE,1,'center');
    }
  });
  return <canvas ref={cvRef} role="img" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'default'}}
    onPointerMove={(e)=>{ const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
      const px=e.clientX-r.left; let idx=-1;
      for(let i=count-1;i>=0;i--){ if(Math.hypot(px-(PAD+D/2+i*(D-OV)),(e.clientY-r.top)-cssH/2)<=D/2){ idx=i; break; } }
      if(idx!==st.current.hov){ st.current.hov=idx; st.current.hovA.set(idx>=0?1:0); } }}
    onPointerLeave={()=>{ st.current.hov=-1; st.current.hovA.set(0); }}/>;
}

// ---------------------------------------------------------------- GlassStatCard
export function GlassStatCard({label:lbl,value,delta,deltaDir='up',width=170,ariaLabel}:{
  label:string; value:string; delta?:string; deltaDir?:'up'|'down'; width?:number; ariaLabel?:string;
}){
  const cssW=width, cssH=96, W=cssW*DPR, H=cssH*DPR, R=10*DPR; // 10px radius (card family)
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({inT:new Spring(0),hovA:new Spring(0)});
  useEffect(()=>{ st.current.inT.set(1); },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.inT.step(dt); st.current.hovA.step(dt); }
    else { st.current.inT.x=st.current.inT.target; st.current.hovA.x=st.current.hovA.target; }
    const t=st.current.inT.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const a=Math.min(1,t*1.6), dy=(1-t)*10*DPR;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:dy,x1:W,y1:H+dy,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.05*st.current.hovA.x});
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    label(ctx,lbl,16*DPR,dy+22*DPR,`500 11px ${FONT}`,MUT,a);
    label(ctx,value,16*DPR,dy+48*DPR,`500 22px ${FONT}`,INK,a);
    if(delta){
      const up=deltaDir==='up';
      chevron(ctx,20*DPR,dy+74*DPR,4.5*DPR,up?-Math.PI/2:Math.PI/2,up?OLIVE:MUT,a);
      label(ctx,delta,30*DPR,dy+74*DPR,`500 11px ${FONT}`,up?OLIVE:MUT,a);
    }
  });
  return <canvas ref={cvRef} role="group" aria-label={ariaLabel||`${lbl} ${value}`}
    style={{width:cssW,height:cssH,display:'block'}}
    onPointerEnter={()=>st.current.hovA.set(1)} onPointerLeave={()=>st.current.hovA.set(0)}/>;
}

// ---------------------------------------------------------------- GlassEmptyState
export function GlassEmptyState({title,body,actionLabel,onAction,maxWidth=300,ariaLabel}:{
  title:string; body:string; actionLabel?:string; onAction?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const BODYF=`400 12px ${FONT}`;
  const [cssW,setCssW]=useState(maxWidth);
  const wrapRef=useRef<HTMLDivElement|null>(null);
  useEffect(()=>{
    const el=wrapRef.current; if(!el) return;
    const m=()=>setCssW(Math.max(220,Math.min(maxWidth,el.clientWidth||maxWidth)));
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxWidth]);
  const [lines,setLines]=useState<string[]>([]);
  useEffect(()=>{
    const wrap=()=>{
      const c=document.createElement('canvas').getContext('2d')!; c.font=BODYF;
      const words=body.split(/\s+/); const out:string[]=[]; let cur='';
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width>(cssW-48)&&cur){ out.push(cur); cur=w; } else cur=t; }
      if(cur) out.push(cur); setLines(out);
    };
    if((document as any).fonts?.load) (document as any).fonts.load(BODYF).then(wrap); else wrap();
  },[body,cssW]);
  const actH=actionLabel?40:0;
  const cssH=28+44+14+20+10+lines.length*16+18+actH+22;
  const W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({inT:new Spring(0),hovA:new Spring(0)});
  useEffect(()=>{ st.current.inT.set(1); },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.inT.step(dt); st.current.hovA.step(dt); }
    else { st.current.inT.x=st.current.inT.target; st.current.hovA.x=st.current.hovA.target; }
    const t=st.current.inT.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    ctx.clearRect(0,0,W,H);
    if(t<0.02) return;
    const a=Math.min(1,t*1.6), dy=(1-t)*12*DPR;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:dy,x1:W,y1:H+dy,
      et:12*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    // icon disc: glass circle with a small tray glyph (box + chevron up)
    const ix=W/2, iy=dy+(28+22)*DPR, ir=20*DPR;
    surf.glass4({sdf:sdfCirc(ix,iy,ir),x0:ix-ir-20,y0:iy-ir-20,x1:ix+ir+20,y1:iy+ir+20,et:9*DPR,refrRim:34,...CAP_SEL});
    ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    ctx.save(); ctx.globalAlpha=a*0.8; ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineJoin='round'; ctx.lineCap='round';
    ctx.strokeRect(ix-8*DPR,iy-4*DPR,16*DPR,10*DPR);
    chevron(ctx,ix,iy-7*DPR,4*DPR,-Math.PI/2,MUT,a*0.8);
    ctx.restore();
    label(ctx,title,W/2,dy+(28+44+14+10)*DPR,`500 14px ${FONT}`,INK,a,'center');
    lines.forEach((ln,i)=>label(ctx,ln,W/2,dy+(28+44+14+20+10+8+i*16)*DPR,BODYF,MUT,a,'center'));
    if(actionLabel){
      const ay=H-22*DPR-actH*DPR/2;
      ctx.font=`500 12px ${FONT}`;
      const tw=ctx.measureText(actionLabel).width+30*DPR;
      ctx.save(); ctx.globalAlpha=a;
      roundRectPath(ctx,W/2-tw/2,ay-15*DPR,tw,30*DPR,15*DPR);
      ctx.fillStyle=st.current.hovA.x>0.02?`rgba(56,189,248,${0.85+0.15*st.current.hovA.x})`:'rgba(56,189,248,0.85)';
      ctx.fill(); ctx.strokeStyle='rgba(255,255,255,0.4)'; ctx.lineWidth=DPR; ctx.stroke();
      label(ctx,actionLabel,W/2,ay,`500 12px ${FONT}`,LIME,a,'center');
      ctx.restore();
    }
  });
  const click=(e:React.PointerEvent)=>{
    if(!actionLabel) return;
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const py=e.clientY-r.top;
    if(py>cssH-22-actH) onAction?.();
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel||title}
      style={{width:cssW,height:cssH,display:'block',cursor:actionLabel?'pointer':'default'}}
      onPointerMove={(e)=>{ const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
        const over=(e.clientY-r.top)>cssH-22-actH&&!!actionLabel;
        st.current.hovA.set(over?1:0); }}
      onPointerLeave={()=>st.current.hovA.set(0)}
      onPointerDown={click}/>
  </div>;
}
