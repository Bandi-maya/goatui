// @ts-nocheck
// GOAT UI glass lists (own code) - table row / list item + notification card on the Drive liquid glass material.
import React, {useEffect, useRef, useCallback, useState} from 'react';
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

// ---------------------------------------------------------------- GlassListItem (table row / list item)
export function GlassListItem({title,subtitle,value,leading='dot',maxWidth=340,onClick,ariaLabel}:{
  title:string; subtitle?:string; value?:string; leading?:'dot'|'none'; maxWidth?:number; onClick?:()=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth);
  const cssH=subtitle?56:44, W=cssW*DPR, H=cssH*DPR, R=10*DPR; // 10px radius (table/card family)
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:new Spring(0),press:new Spring(0)});
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.hov.step(dt); st.current.press.step(dt); }
    else { st.current.hov.x=st.current.hov.target; st.current.press.x=st.current.press.target; }
    const hov=st.current.hov.x, press=st.current.press.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-2*DPR,H/2-2*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.06*hov,rimT:12+30*hov});
    if(press>0.01){ s.save(); s.globalAlpha=0.10*press; s.fillStyle='#ffffff';
      roundRectPath(s,2*DPR,2*DPR,W-4*DPR,H-4*DPR,R); s.fill(); s.restore(); }
    let tx=14*DPR;
    if(leading==='dot'){
      const dx=tx+7*DPR, dy=H/2, dr=7*DPR;
      surf.glass4({sdf:sdfCirc(dx,dy,dr),x0:dx-dr-16,y0:dy-dr-16,x1:dx+dr+16,y1:dy+dr+16,et:7*DPR,refrRim:30,...CAP_SEL});
      tx+=26*DPR;
    }
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    if(subtitle){
      label(ctx,title,tx,H/2-9*DPR,`500 12.5px ${FONT}`,INK,1);
      label(ctx,subtitle,tx,H/2+10*DPR,`400 11px ${FONT}`,MUT,1);
    } else {
      label(ctx,title,tx,H/2,`500 12.5px ${FONT}`,INK,1);
    }
    const chevX=W-18*DPR;
    if(value) label(ctx,value,chevX-10*DPR,H/2,`500 11.5px ${FONT}`,MUT,1,'right');
    chevron(ctx,chevX,H/2,4.5*DPR,0,MUT,0.9);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="row" aria-label={ariaLabel||title} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block',cursor:onClick?'pointer':'default',touchAction:'manipulation'}}
      onPointerEnter={()=>st.current.hov.set(1)} onPointerLeave={()=>{st.current.hov.set(0);st.current.press.set(0);}}
      onPointerDown={()=>{st.current.press.set(1);}}
      onPointerUp={()=>{st.current.press.set(0); onClick?.();}}
      onKeyDown={(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onClick?.();}}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassNotificationCard
export function GlassNotificationCard({title,body,time,actions=[],maxWidth=340,onClose,onAction}:{
  title:string; body:string; time:string; actions?:string[]; maxWidth?:number;
  onClose?:()=>void; onAction?:(a:string)=>void;
}){
  const [wrapRef,cssW]=useFit(maxWidth);
  const BODYF=`400 12px ${FONT}`;
  const [lines,setLines]=useState<string[]>([]);
  useEffect(()=>{
    const wrap=()=>{
      const c=document.createElement('canvas').getContext('2d')!; c.font=BODYF;
      const maxW=cssW-16-44; // left inset + icon column
      const words=body.split(/\s+/); const out:string[]=[]; let cur='';
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width>maxW&&cur){ out.push(cur); cur=w; } else cur=t; }
      if(cur) out.push(cur); setLines(out);
    };
    if((document as any).fonts?.load) (document as any).fonts.load(BODYF).then(wrap); else wrap();
  },[body,cssW]);
  const actH=actions.length?34:0;
  const cssH=16+Math.max(40,16+lines.length*16)+12+actH+14;
  const W=cssW*DPR, H=cssH*DPR, R=10*DPR; // 10px radius (card family)
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({inT:new Spring(0),outT:new Spring(0),hov:new Spring(0),hovAct:-1,closing:false});
  useEffect(()=>{ st.current.inT.set(1); },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.inT.step(dt); st.current.outT.step(dt); st.current.hov.step(dt); }
    else { st.current.inT.x=st.current.inT.target; st.current.outT.x=st.current.outT.target; st.current.hov.x=st.current.hov.target; }
    const tIn=st.current.inT.x*(1-st.current.outT.x);
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    // entrance: slide up 14px + fade
    const dy=(1-tIn)*14*DPR, a=Math.min(1,tIn*1.6);
    if(a<=0.01){ ctx.clearRect(0,0,W,H); return; }
    s.save(); s.globalAlpha=a;
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2+dy,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:dy,x1:W,y1:H+dy,
      et:12*DPR,...CAP,...CAP_STRIP,tintMix:0.11});
    // icon disc (bell dot)
    const ix=16*DPR+14*DPR, iy=dy+16*DPR+14*DPR, ir=14*DPR;
    surf.glass4({sdf:sdfCirc(ix,iy,ir),x0:ix-ir-18,y0:iy-ir-18,x1:ix+ir+18,y1:iy+ir+18,et:8*DPR,refrRim:32,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.globalAlpha=a; ctx.drawImage(surf.sc,0,0); ctx.globalAlpha=1;
    const tx=16*DPR+44*DPR;
    label(ctx,title,tx,dy+24*DPR,`500 13px ${FONT}`,INK,a);
    lines.forEach((ln,i)=>label(ctx,ln,tx,dy+(24+16+8+i*16)*DPR,BODYF,MUT,a));
    label(ctx,time,tx,dy+(24+16+8+lines.length*16+4)*DPR,`400 10px ${FONT}`,MUT,a*0.8);
    // close x
    label(ctx,'×',W-18*DPR,dy+18*DPR,`400 16px ${FONT}`,MUT,st.current.hov.x>-0.5&&st.current.hovAct===-2?1*a:0.7*a,'center');
    // action capsules
    if(actions.length){
      let ax=W-14*DPR;
      const ay=H-14*DPR-actH*DPR/2+2*DPR;
      for(let i=actions.length-1;i>=0;i--){
        const t=actions[i];
        ctx.font=`500 11.5px ${FONT}`;
        const tw=ctx.measureText(t).width+22*DPR;
        ax-=tw;
        const prim=i===0;
        ctx.save(); ctx.globalAlpha=a;
        roundRectPath(ctx,ax,ay-actH*DPR/2,tw,actH*DPR-4*DPR,(actH*DPR-4*DPR)/2);
        ctx.fillStyle=prim?'rgba(56,189,248,0.85)':'rgba(255,255,255,0.35)'; ctx.fill();
        ctx.strokeStyle='rgba(255,255,255,0.5)'; ctx.lineWidth=DPR; ctx.stroke();
        label(ctx,t,ax+tw/2,ay,`500 11.5px ${FONT}`,prim?LIME:INK,a,'center');
        ctx.restore();
        ax-=8*DPR;
      }
    }
    s.restore();
  });
  const hit=(e:React.PointerEvent):{kind:string;idx:number}|null=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=(e.clientX-r.left), py=(e.clientY-r.top);
    if(Math.hypot(px-(cssW-18),py-18)<14) return {kind:'close',idx:-1};
    if(actions.length){
      let ax=cssW-14; const ay=cssH-14-actH/2+2;
      const c=document.createElement('canvas').getContext('2d')!; c.font=`500 11.5px ${FONT}`;
      for(let i=actions.length-1;i>=0;i--){
        const tw=c.measureText(actions[i]).width/DPR+22;
        ax-=tw;
        if(px>=ax&&px<=ax+tw&&Math.abs(py-ay)<=actH/2) return {kind:'action',idx:i};
        ax-=8;
      }
    }
    return null;
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="alert" aria-label={title}
      style={{width:cssW,height:cssH,display:'block',cursor:'default',touchAction:'manipulation'}}
      onPointerMove={(e)=>{ const h=hit(e); st.current.hovAct=h?(h.kind==='close'?-2:h.idx):-1; }}
      onPointerDown={(e)=>{ const h=hit(e); if(!h) return;
        if(h.kind==='close'){ st.current.outT.set(1); setTimeout(()=>onClose?.(),REDUCED?60:420); }
        else onAction?.(actions[h.idx]); }}/>
  </div>;
}
