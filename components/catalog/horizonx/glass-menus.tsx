// @ts-nocheck
// GOAT UI glass menus (own code) - dropdown menu and toast on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';

function useTextWidth(text:string,font:string,fallback:number){
  const [w,setW]=useState(fallback);
  useEffect(()=>{
    let live=true;
    const measure=()=>{ try{ const c=document.createElement('canvas').getContext('2d')!;
      c.font=font; const mm=c.measureText(text).width/DPR; if(live&&mm>0) setW(mm); }catch(e){} };
    if((document as any).fonts?.load) (document as any).fonts.load(font).then(measure); else measure();
    return ()=>{live=false;};
  },[text,font]);
  return w;
}
import {GlassSurface, sdfRR, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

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
function bakePanel(surfRef:React.MutableRefObject<GlassSurface|null>,baseRef:React.MutableRefObject<HTMLCanvasElement|null>,
  cv:HTMLCanvasElement,W:number,H:number,radius:number){
  cv.width=W; cv.height=H;
  surfRef.current=new GlassSurface(W,H);
  const surf=surfRef.current, s=surf.s;
  s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
  paintProBackdrop(s,W,H);
  const hw=W/2-4*DPR, hh=H/2-4*DPR;
  surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,radius),x0:W/2-hw-28,y0:H/2-hh-28,x1:W/2+hw+28,y1:H/2+hh+28,
    et:11*DPR,...CAP,...CAP_STRIP});
  baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
  baseRef.current.getContext('2d')!.drawImage(surf.sc,0,0);
}

// ---------------------------------------------------------------- GlassDropdownMenu
export function GlassDropdownMenu({buttonLabel='Menu',items,onSelect,width=200}:{
  buttonLabel?:string; items:string[]; onSelect?:(item:string)=>void; width?:number;
}){
  const itemH=36, pad=8, inset=16, cssW=width, cssH=pad*2+items.length*itemH, W=cssW*DPR, H=cssH*DPR;
  const wrapRef=useRef<HTMLDivElement>(null);
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const [open,setOpen]=useState(false);
  const st=useRef({t:new Spring(0),hover:-1,picked:-1});
  useEffect(()=>{ st.current.t.set(open?1:0); if(open) st.current.hover=-1; },[open]);
  useEffect(()=>{
    if(!open) return;
    const onDoc=(e:PointerEvent)=>{ if(wrapRef.current&&!wrapRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown',onDoc);
    return ()=>document.removeEventListener('pointerdown',onDoc);
  },[open]);
  useEffect(()=>{ if(cvRef.current) bakePanel(surfRef,baseRef,cvRef.current,W,H,14*DPR); },[W,H]);
  const pick=(i:number)=>{ if(i<0||i>=items.length) return; st.current.picked=i; setOpen(false); onSelect?.(items[i]); };
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    if(p<0.01) return;
    ctx.save();
    ctx.globalAlpha=p;
    const sc=0.96+0.04*p, dy=(1-p)*8*DPR;
    ctx.translate(W/2,0); ctx.scale(sc,sc); ctx.translate(-W/2,dy);
    ctx.drawImage(base,0,0);
    // hover highlight: a soft selected-glass pill behind the hovered row
    if(st.current.hover>=0){
      const y=(pad+itemH*st.current.hover+itemH/2)*DPR;
      const hw=(cssW/2-pad+2)*DPR, hh=(itemH/2-3)*DPR;
      surf.s.setTransform(1,0,0,1,0,0); surf.s.clearRect(0,0,W,H);
      surf.s.drawImage(base,0,0);
      surf.glass4({sdf:sdfRR(W/2,y,hw,hh,hh),x0:W/2-hw-20,y0:y-hh-20,x1:W/2+hw+20,y1:y+hh+20,
        et:8*DPR,refrRim:40,...CAP_SEL});
      ctx.drawImage(surf.sc,0,0);
    }
    ctx.textBaseline='middle'; ctx.textAlign='left';
    items.forEach((it,i)=>{
      const y=(pad+itemH*i+itemH/2)*DPR;
      ctx.font=`500 ${11.5*DPR}px ${FONT}`;
      ctx.fillStyle=i===st.current.picked?LIME:WHITE;
      ctx.fillText(it,inset*DPR,y);
      if(i===st.current.picked){ ctx.textAlign='right'; ctx.fillText('\u2713',(cssW-inset)*DPR,y); ctx.textAlign='left'; }
    });
    ctx.restore();
  });
  const itemFromY=(clientY:number)=>{
    const r=cvRef.current!.getBoundingClientRect();
    const py=(clientY-r.top)/r.height*H/DPR;
    return Math.floor((py-pad)/itemH);
  };
  return <div ref={wrapRef} style={{position:'relative',display:'inline-block'}}>
    <button onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-haspopup="menu"
      onKeyDown={(e)=>{
        if(e.key==='Escape') setOpen(false);
        if(open&&(e.key==='ArrowDown'||e.key==='ArrowUp')){ e.preventDefault();
          const d=e.key==='ArrowDown'?1:-1;
          st.current.hover=(st.current.hover+d+items.length)%items.length; }
        if(open&&(e.key==='Enter'||e.key===' ')){ e.preventDefault(); if(st.current.hover>=0) pick(st.current.hover); }
      }}
      style={{font:`500 13px ${FONT}`,color:INK,background:'rgba(255,255,255,0.10)',border:'1px solid rgba(255,255,255,0.28)',
        borderRadius:999,padding:'8px 18px',cursor:'pointer'}}>{buttonLabel} {'\u25BE'}</button>
    <canvas ref={cvRef} role="menu" aria-label={buttonLabel} aria-hidden={!open}
      style={{position:'absolute',left:0,top:'calc(100% + 6px)',width:cssW,height:cssH,
        visibility:open?'visible':'hidden',zIndex:10,cursor:'pointer'}}
      onPointerMove={(e)=>{st.current.hover=itemFromY(e.clientY);}}
      onPointerLeave={()=>{st.current.hover=-1;}}
      onPointerDown={(e)=>{e.preventDefault();pick(itemFromY(e.clientY));}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassToast
export function GlassToast({message,actionLabel,show,duration=2600,onAction,onDismiss}:{
  message:string; actionLabel?:string; show:boolean; duration?:number; onAction?:()=>void; onDismiss?:()=>void;
}){
  const msgW=useTextWidth(message,`500 ${12*DPR}px ${FONT}`,message.length*6.8);
  const actW=useTextWidth(actionLabel||'',`500 ${12*DPR}px ${FONT}`,(actionLabel||'').length*6.8);
  const cssW=Math.ceil(msgW+(actionLabel?actW+24:0)+32), cssH=52, W=cssW*DPR, H=cssH*DPR; // 16px side insets, 24px gap before action
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const st=useRef({t:new Spring(0)});
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>{ st.current.t.set(show?1:0);
    if(timer.current) clearTimeout(timer.current);
    if(show){ timer.current=setTimeout(()=>onDismiss?.(),duration); }
    return ()=>{ if(timer.current) clearTimeout(timer.current); };
  },[show,duration]);
  useEffect(()=>{ if(cvRef.current) bakePanel(surfRef,baseRef,cvRef.current,W,H,(cssH/2-4)*DPR); },[W,H]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    if(p<0.01) return;
    ctx.save();
    ctx.globalAlpha=p;
    const dy=(1-p)*14*DPR;
    ctx.translate(0,dy);
    ctx.drawImage(base,0,0);
    ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.font=`500 ${12*DPR}px ${FONT}`; ctx.fillStyle=WHITE;
    ctx.fillText(message,16*DPR,H/2);
    if(actionLabel){
      ctx.textAlign='right'; ctx.fillStyle=LIME;
      ctx.fillText(actionLabel,W-16*DPR,H/2);
    }
    ctx.restore();
  });
  const onClick=(e:React.PointerEvent)=>{
    if(!actionLabel) return;
    const r=cvRef.current!.getBoundingClientRect();
    if(e.clientX-r.left>r.width-90){ onAction?.(); onDismiss?.(); }
  };
  return <canvas ref={cvRef} role="status" aria-live="polite" aria-hidden={!show}
    style={{width:cssW,height:cssH,visibility:show?'visible':'hidden',cursor:actionLabel?'pointer':'default'}}
    onPointerDown={onClick}/>;
}
