// @ts-nocheck
// GOAT UI glass fields (own code) - text input, textarea, select on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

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
function bakeCapsule(surf:GlassSurface,W:number,H:number,radius:number){
  const s=surf.s;
  s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
  paintProBackdrop(s,W,H);
  const hw=W/2-4*DPR, hh=H/2-4*DPR;
  surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,radius),x0:W/2-hw-28,y0:H/2-hh-28,x1:W/2+hw+28,y1:H/2+hh+28,
    et:10*DPR,...CAP,...CAP_STRIP});
}
function measure(text:string,font:string){
  const c=document.createElement('canvas').getContext('2d')!;
  c.font=font; return c.measureText(text).width;
}

// ---------------------------------------------------------------- GlassTextInput
export function GlassTextInput({value,defaultValue='',placeholder='Type here',onChange,ariaLabel='text input'}:{
  value?:string; defaultValue?:string; placeholder?:string; onChange?:(v:string)=>void; ariaLabel?:string;
}){
  const cssW=280, cssH=48, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const inRef=useRef<HTMLInputElement>(null);
  const val=value!==undefined?value:defaultValue;
  const st=useRef({focus:new Spring(0),caret:0});
  const font=`500 ${13*DPR}px ${FONT}`;
  useEffect(()=>{
    const surf=surfRef.current!;
    bakeCapsule(surf,W,H,(H/2-4*DPR));
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const f=st.current.focus; if(!REDUCED) f.step(dt); else { f.x=f.target; f.v=0; }
    const focused=document.activeElement===inRef.current;
    f.set(focused?1:0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    if(f.x>0.02){ // lime focus ring, springs in
      ctx.save(); ctx.globalAlpha=0.55*sstep(f.x);
      ctx.strokeStyle='rgb(183,226,90)'; ctx.lineWidth=2*DPR;
      ctx.beginPath(); (ctx as any).roundRect(5*DPR,5*DPR,W-10*DPR,H-10*DPR,(H/2-5*DPR)); ctx.stroke();
      ctx.restore();
    }
    const text=inRef.current?inRef.current.value:val;
    ctx.font=font; ctx.textBaseline='middle'; ctx.textAlign='left';
    const padX=18*DPR;
    if(text){
      ctx.fillStyle=WHITE;
      ctx.save(); ctx.beginPath(); ctx.rect(padX,0,W-padX*2,H); ctx.clip();
      ctx.fillText(text,padX,H/2); ctx.restore();
    } else {
      ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.fillText(placeholder,padX,H/2);
    }
    if(focused){ // blinking caret at end of text
      st.current.caret+=dt;
      if(st.current.caret%1.1<0.65){
        const tw=Math.min(measure(text,font),W-padX*2-4*DPR);
        ctx.fillStyle=WHITE; ctx.fillRect(padX+tw+2*DPR,H/2-8*DPR,1.6*DPR,16*DPR);
      }
    }
  });
  return <div style={{position:'relative',width:cssW,height:cssH}}>
    <canvas ref={cvRef} style={{width:cssW,height:cssH,display:'block'}}/>
    <input ref={inRef} defaultValue={defaultValue} value={value} aria-label={ariaLabel}
      onChange={(e)=>onChange?.(e.target.value)}
      style={{position:'absolute',inset:0,opacity:0,width:'100%',height:'100%',border:'none',background:'transparent',cursor:'text'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTextarea
export function GlassTextarea({value,defaultValue='',placeholder='Write a note',rows=3,onChange,ariaLabel='text area'}:{
  value?:string; defaultValue?:string; placeholder?:string; rows?:number; onChange?:(v:string)=>void; ariaLabel?:string;
}){
  const lineH=20, cssW=280, cssH=16*2+rows*lineH, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const inRef=useRef<HTMLTextAreaElement>(null);
  const val=value!==undefined?value:defaultValue;
  const st=useRef({focus:new Spring(0)});
  const font=`500 ${12.5*DPR}px ${FONT}`;
  useEffect(()=>{
    const surf=surfRef.current!;
    bakeCapsule(surf,W,H,14*DPR);
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
  },[W,H]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const f=st.current.focus; if(!REDUCED) f.step(dt); else { f.x=f.target; f.v=0; }
    const focused=document.activeElement===inRef.current;
    f.set(focused?1:0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    if(f.x>0.02){
      ctx.save(); ctx.globalAlpha=0.55*sstep(f.x);
      ctx.strokeStyle='rgb(183,226,90)'; ctx.lineWidth=2*DPR;
      ctx.beginPath(); (ctx as any).roundRect(5*DPR,5*DPR,W-10*DPR,H-10*DPR,12*DPR); ctx.stroke();
      ctx.restore();
    }
    const text=inRef.current?inRef.current.value:val;
    ctx.font=font; ctx.textBaseline='middle'; ctx.textAlign='left';
    const padX=18*DPR, topY=16*DPR+lineH*DPR/2;
    if(!text){
      ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.fillText(placeholder,padX,topY);
      return;
    }
    // word-wrap into rows, clip overflow
    const words=text.split(/\s+/), lines:string[]=[]; let cur='';
    for(const w of words){
      const t=cur?cur+' '+w:w;
      if(measure(t,font)>W-padX*2-8*DPR&&cur){ lines.push(cur); cur=w; } else cur=t;
    }
    if(cur) lines.push(cur);
    ctx.fillStyle=WHITE;
    ctx.save(); ctx.beginPath(); ctx.rect(0,8*DPR,W,H-16*DPR); ctx.clip();
    lines.slice(0,rows+2).forEach((ln,i)=>ctx.fillText(ln,padX,topY+i*lineH*DPR));
    ctx.restore();
  });
  return <div style={{position:'relative',width:cssW,height:cssH}}>
    <canvas ref={cvRef} style={{width:cssW,height:cssH,display:'block'}}/>
    <textarea ref={inRef} defaultValue={defaultValue} value={value} aria-label={ariaLabel} rows={rows}
      onChange={(e)=>onChange?.(e.target.value)}
      style={{position:'absolute',inset:0,opacity:0,width:'100%',height:'100%',border:'none',background:'transparent',resize:'none',cursor:'text'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSelect
export function GlassSelect({options,value,defaultValue,onChange,ariaLabel='select'}:{
  options:string[]; value?:string; defaultValue?:string; onChange?:(v:string)=>void; ariaLabel?:string;
}){
  const cssW=220, cssH=48, itemH=36, pad=8;
  const listH=pad*2+options.length*itemH;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,cssH);
  const listRef=useRef<HTMLCanvasElement>(null);
  const listSurf=useRef<GlassSurface|null>(null);
  const listBase=useRef<HTMLCanvasElement|null>(null);
  const sel=value!==undefined?value:(defaultValue??options[0]);
  const [open,setOpen]=useState(false);
  const st=useRef({t:new Spring(0),hover:-1});
  const wrapRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{ st.current.t.set(open?1:0); if(open) st.current.hover=options.indexOf(sel); },[open]);
  useEffect(()=>{
    if(!open) return;
    const onDoc=(e:PointerEvent)=>{ if(wrapRef.current&&!wrapRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown',onDoc);
    return ()=>document.removeEventListener('pointerdown',onDoc);
  },[open]);
  const font=`500 ${12.5*DPR}px ${FONT}`;
  useEffect(()=>{
    const surf=surfRef.current!;
    bakeCapsule(surf,cssW*DPR,cssH*DPR,(cssH/2-4)*DPR);
    baseRef.current!.getContext('2d')!.drawImage(surf.sc,0,0);
    const lc=listRef.current!, LW=cssW*DPR, LH=listH*DPR;
    lc.width=LW; lc.height=LH;
    listSurf.current=new GlassSurface(LW,LH);
    bakeCapsule(listSurf.current,LW,LH,14*DPR);
    listBase.current=document.createElement('canvas'); listBase.current.width=LW; listBase.current.height=LH;
    listBase.current.getContext('2d')!.drawImage(listSurf.current.sc,0,0);
  },[cssW,cssH,listH]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,cssW*DPR,cssH*DPR); ctx.drawImage(base,0,0);
    ctx.font=font; ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.fillStyle=WHITE; ctx.fillText(sel,18*DPR,cssH*DPR/2);
    ctx.textAlign='right'; ctx.fillStyle='rgba(255,255,255,0.7)';
    ctx.fillText(open?'\u25B4':'\u25BE',cssW*DPR-16*DPR,cssH*DPR/2);
    // dropdown list
    const lc=listRef.current, ls=listSurf.current, lb=listBase.current;
    if(!lc||!ls||!lb) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const lctx=lc.getContext('2d')!, LW=cssW*DPR, LH=listH*DPR;
    lctx.clearRect(0,0,LW,LH);
    if(p<0.01) return;
    lctx.save(); lctx.globalAlpha=p;
    lctx.translate(LW/2,0); lctx.scale(0.97+0.03*p,0.97+0.03*p); lctx.translate(-LW/2,(1-p)*6*DPR);
    lctx.drawImage(lb,0,0);
    if(st.current.hover>=0){
      const y=(pad+itemH*st.current.hover+itemH/2)*DPR;
      const hw=(cssW/2-pad+2)*DPR, hh=(itemH/2-3)*DPR;
      ls.s.setTransform(1,0,0,1,0,0); ls.s.clearRect(0,0,LW,LH); ls.s.drawImage(lb,0,0);
      ls.glass4({sdf:sdfRR(LW/2,y,hw,hh,hh),x0:LW/2-hw-20,y0:y-hh-20,x1:LW/2+hw+20,y1:y+hh+20,
        et:8*DPR,refrRim:40,...CAP_SEL});
      lctx.drawImage(ls.sc,0,0);
    }
    lctx.font=`500 ${11.5*DPR}px ${FONT}`; lctx.textAlign='left';
    options.forEach((op,i)=>{
      const y=(pad+itemH*i+itemH/2)*DPR;
      lctx.fillStyle=op===sel?LIME:WHITE;
      lctx.fillText(op,16*DPR,y);
    });
    lctx.restore();
  });
  const itemFromY=(clientY:number)=>{
    const r=listRef.current!.getBoundingClientRect();
    return Math.floor(((clientY-r.top)/r.height*listH-pad)/itemH);
  };
  return <div ref={wrapRef} style={{position:'relative',display:'inline-block',width:cssW}}>
    <canvas ref={cvRef} role="combobox" aria-expanded={open} aria-label={ariaLabel} tabIndex={0}
      style={{width:cssW,height:cssH,cursor:'pointer',display:'block'}}
      onPointerDown={(e)=>{e.preventDefault();setOpen(o=>!o);}}
      onKeyDown={(e)=>{
        if(e.key==='Escape') setOpen(false);
        if(e.key==='Enter'||e.key===' '){ e.preventDefault();
          if(!open) setOpen(true);
          else if(st.current.hover>=0){ onChange?.(options[st.current.hover]); setOpen(false); } }
        if(open&&(e.key==='ArrowDown'||e.key==='ArrowUp')){ e.preventDefault();
          const d=e.key==='ArrowDown'?1:-1;
          st.current.hover=(st.current.hover+d+options.length)%options.length; }
      }}/>
    <canvas ref={listRef} role="listbox" aria-label={ariaLabel} aria-hidden={!open}
      style={{position:'absolute',left:0,top:'calc(100% + 6px)',width:cssW,height:listH,
        visibility:open?'visible':'hidden',zIndex:10,cursor:'pointer'}}
      onPointerMove={(e)=>{st.current.hover=itemFromY(e.clientY);}}
      onPointerLeave={()=>{st.current.hover=-1;}}
      onPointerDown={(e)=>{e.preventDefault();const i=itemFromY(e.clientY);
        if(i>=0&&i<options.length){ onChange?.(options[i]); setOpen(false); }}}/>
  </div>;
}
