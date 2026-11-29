// @ts-nocheck
// GOAT UI glass batch 15 (own code) - toggle group, slider + range slider, stepper, avatar stack, empty state, filter chips, progress ring, search with suggestions.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#f5f7fa';
const MUT='rgba(232,238,246,0.72)';
const OLIVE='#7dd3fc';
const AMBER='#fcd34d';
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

// ---------------------------------------------------------------- GlassToggleGroup
export function GlassToggleGroup({items=[{label:'Watermarks',on:true},{label:'Auto backup',on:false},{label:'RAW keep',on:true}],onToggle,maxWidth=300,ariaLabel='settings toggles'}:{
  items?:{label:string;on:boolean}[]; onToggle?:(i:number,on:boolean)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [list,setList]=useState(items);
  const rowH=44, cssH=12+list.length*rowH+4, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef<{[k:string]:Spring}>({});
  list.forEach((_,i)=>{ if(!st.current['t'+i]) st.current['t'+i]=new Spring(list[i].on?1:0); });
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    list.forEach((it,i)=>{
      const y=(12+i*rowH)*DPR, cy=y+rowH/2*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,y); ctx.lineTo(W-14*DPR,y); ctx.stroke(); ctx.restore(); }
      label(ctx,it.label,16*DPR,cy,`500 12px ${FONT}`,INK,1);
      // track
      const tw=42*DPR, th=24*DPR, tx=W-16*DPR-tw, ty=cy-th/2;
      const k=st.current['t'+i].x;
      ctx.save(); ctx.fillStyle=k>0.5?OLIVE:'rgba(232,238,246,0.30)';
      roundRectPath(ctx,tx,ty,tw,th,th/2); ctx.fill(); ctx.restore();
      // knob
      const kx=tx+th/2+k*(tw-th), kr=th/2-3*DPR;
      ctx.save(); ctx.fillStyle='#f6f7f8';
      ctx.beginPath(); ctx.arc(kx,cy,kr,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(60,60,60,0.18)'; ctx.lineWidth=1*DPR;
      ctx.beginPath(); ctx.arc(kx,cy,kr,0,Math.PI*2); ctx.stroke(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        const i=Math.floor((y-12)/rowH);
        if(i>=0&&i<list.length){
          const nl=list.map((it,k)=>k===i?{...it,on:!it.on}:it);
          setList(nl); st.current['t'+i].set(nl[i].on?1:0); Spring.version++;
          onToggle?.(i,nl[i].on);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSlider
export function GlassSlider({label:fl='Delivery price',min=0,max=500,initial=240,unit='$',onChange,maxWidth=320,ariaLabel='slider'}:{
  label?:string; min?:number; max?:number; initial?:number; unit?:string; onChange?:(v:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [val,setVal]=useState(initial);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const drag=useRef(false);
  const st=useRef({v:new Spring((initial-min)/(max-min))});
  useEffect(()=>{ st.current.v.set((val-min)/(max-min)); Spring.version++; },[val,min,max]);
  const pad=20;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,14*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,pad*DPR,20*DPR,`500 10.5px ${FONT}`,MUT,0.9);
    label(ctx,unit+val,(cssW-pad)*DPR,20*DPR,`600 11.5px ${FONT}`,INK,1,'right');
    const ty=42*DPR, x0=pad*DPR, x1=(cssW-pad)*DPR;
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.30)'; ctx.lineWidth=4*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x0,ty); ctx.lineTo(x1,ty); ctx.stroke();
    const kx=x0+st.current.v.x*(x1-x0);
    ctx.strokeStyle=OLIVE; ctx.beginPath(); ctx.moveTo(x0,ty); ctx.lineTo(kx,ty); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle='#f6f7f8';
    ctx.beginPath(); ctx.arc(kx,ty,8*DPR,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(60,60,60,0.22)'; ctx.lineWidth=1*DPR;
    ctx.beginPath(); ctx.arc(kx,ty,8*DPR,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle=OLIVE; ctx.beginPath(); ctx.arc(kx,ty,2.6*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
  });
  const setFromX=(cx:number,rc:DOMRect)=>{
    const t=Math.max(0,Math.min(1,(cx-rc.left-pad)/(cssW-2*pad)));
    const v=Math.round(min+t*(max-min));
    setVal(v); onChange?.(v);
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="slider" aria-label={ariaLabel} aria-valuenow={val}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'none'}}
      onPointerDown={(e)=>{ drag.current=true; (e.target as HTMLElement).setPointerCapture(e.pointerId); setFromX(e.clientX,cvRef.current!.getBoundingClientRect()); }}
      onPointerMove={(e)=>{ if(drag.current) setFromX(e.clientX,cvRef.current!.getBoundingClientRect()); }}
      onPointerUp={()=>{ drag.current=false; }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassRangeSlider
export function GlassRangeSlider({label:fl='Budget range',min=0,max=1000,lo=200,hi=650,unit='$',onChange,maxWidth=320,ariaLabel='range slider'}:{
  label?:string; min?:number; max?:number; lo?:number; hi?:number; unit?:string; onChange?:(a:number,b:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [a,setA]=useState(lo); const [b,setB]=useState(hi);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const drag=useRef<-1|0|1>(-1);
  const st=useRef({a:new Spring((lo-min)/(max-min)), b:new Spring((hi-min)/(max-min))});
  useEffect(()=>{ st.current.a.set((a-min)/(max-min)); st.current.b.set((b-min)/(max-min)); Spring.version++; },[a,b,min,max]);
  const pad=20;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,14*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,pad*DPR,20*DPR,`500 10.5px ${FONT}`,MUT,0.9);
    label(ctx,`${unit}${a} – ${unit}${b}`,(cssW-pad)*DPR,20*DPR,`600 11.5px ${FONT}`,INK,1,'right');
    const ty=42*DPR, x0=pad*DPR, x1=(cssW-pad)*DPR;
    const ax=x0+st.current.a.x*(x1-x0), bx=x0+st.current.b.x*(x1-x0);
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.30)'; ctx.lineWidth=4*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x0,ty); ctx.lineTo(x1,ty); ctx.stroke();
    ctx.strokeStyle=OLIVE; ctx.beginPath(); ctx.moveTo(ax,ty); ctx.lineTo(bx,ty); ctx.stroke(); ctx.restore();
    for(const kx of [ax,bx]){
      ctx.save(); ctx.fillStyle='#f6f7f8';
      ctx.beginPath(); ctx.arc(kx,ty,8*DPR,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(60,60,60,0.22)'; ctx.lineWidth=1*DPR;
      ctx.beginPath(); ctx.arc(kx,ty,8*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
    }
  });
  const setFromX=(cx:number,rc:DOMRect)=>{
    const t=Math.max(0,Math.min(1,(cx-rc.left-pad)/(cssW-2*pad)));
    const v=Math.round(min+t*(max-min));
    if(drag.current===0){ const nv=Math.min(v,b-10); setA(nv); onChange?.(nv,b); }
    else if(drag.current===1){ const nv=Math.max(v,a+10); setB(nv); onChange?.(a,nv); }
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="slider" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'none'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const t=(e.clientX-rc.left-pad)/(cssW-2*pad);
        const ta=(a-min)/(max-min), tb=(b-min)/(max-min);
        drag.current=Math.abs(t-ta)<=Math.abs(t-tb)?0:1;
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
        setFromX(e.clientX,rc);
      }}
      onPointerMove={(e)=>{ if(drag.current>=0) setFromX(e.clientX,cvRef.current!.getBoundingClientRect()); }}
      onPointerUp={()=>{ drag.current=-1; }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassStepper
export function GlassStepper({label:fl='Guests',min=1,max=12,initial=2,onChange,ariaLabel='stepper'}:{
  label?:string; min?:number; max?:number; initial?:number; onChange?:(v:number)=>void; ariaLabel?:string;
}){
  const [val,setVal]=useState(initial);
  const cssW=220, cssH=44, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({pop:new Spring(1)});
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,16*DPR,H/2,`500 11.5px ${FONT}`,MUT,1);
    // minus
    ctx.save(); ctx.strokeStyle=val>min?INK:MUT; ctx.lineWidth=1.8*DPR; ctx.lineCap='round';
    ctx.globalAlpha=val>min?1:0.4;
    ctx.beginPath(); ctx.moveTo((cssW-96)*DPR,H/2-0*DPR); ctx.lineTo((cssW-84)*DPR,H/2); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate((cssW-58)*DPR,H/2); ctx.scale(st.current.pop.x,st.current.pop.y||st.current.pop.x); ctx.restore();
    label(ctx,String(val),(cssW-58)*DPR,H/2,`600 14px ${FONT}`,INK,1,'center');
    // plus
    ctx.save(); ctx.strokeStyle=val<max?INK:MUT; ctx.lineWidth=1.8*DPR; ctx.lineCap='round';
    ctx.globalAlpha=val<max?1:0.4;
    const px=(cssW-26)*DPR;
    ctx.beginPath(); ctx.moveTo(px-6*DPR,H/2); ctx.lineTo(px+6*DPR,H/2);
    ctx.moveTo(px,H/2-6*DPR); ctx.lineTo(px,H/2+6*DPR); ctx.stroke(); ctx.restore();
  });
  return <canvas ref={cvRef} role="spinbutton" aria-label={ariaLabel} aria-valuenow={val}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      if(x>cssW-40&&val<max){ setVal(val+1); onChange?.(val+1); st.current.pop.set(1); Spring.version++; }
      else if(x>cssW-108&&x<cssW-70&&val>min){ setVal(val-1); onChange?.(val-1); st.current.pop.set(1); Spring.version++; }
    }}/>;
}

// ---------------------------------------------------------------- GlassAvatarStack
export function GlassAvatarStack({names=['Priya Shah','Arjun Mehta','Lena Vogt','Chris Osei','Mara Ilic','Dev Nair'],max=4,onOpen,ariaLabel='client avatars'}:{
  names?:string[]; max?:number; onOpen?:(i:number)=>void; ariaLabel?:string;
}){
  const r=17, overlap=12;
  const shown=names.slice(0,max);
  const extra=names.length-shown.length;
  const cssW=16+shown.length*(r*2-overlap)+(extra>0?(r*2-overlap):0)+16;
  const cssH=r*2+16, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(-1);
  const st=useRef<{[k:string]:Spring}>({});
  names.forEach((_,i)=>{ if(!st.current['a'+i]) st.current['a'+i]=new Spring(0); });
  useEffect(()=>{ names.forEach((_,i)=>st.current['a'+i].set(hov===i?1:0)); Spring.version++; },[hov,names]);
  const initials=(n:string)=>n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
  const tones=['#7a6a53','#5b6b4a','#6a5b52','#4f5d63','#6e6350','#596052'];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const cy=H/2;
    shown.forEach((n,i)=>{
      const cx=(8+r+i*(r*2-overlap))*DPR;
      const lift=st.current['a'+i].x;
      // disclosed drawn placeholder: tonal disc + initials monogram
      ctx.save();
      ctx.fillStyle=tones[i%tones.length];
      ctx.beginPath(); ctx.arc(cx,cy-lift*3*DPR,(r-1)*DPR,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(246,247,248,0.9)'; ctx.lineWidth=1.6*DPR;
      ctx.beginPath(); ctx.arc(cx,cy-lift*3*DPR,(r-1)*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      label(ctx,initials(n),cx,cy-lift*3*DPR,`600 ${10+lift}px ${FONT}`,WHITE,1,'center');
    });
    if(extra>0){
      const cx=(8+r+shown.length*(r*2-overlap))*DPR;
      ctx.save(); ctx.fillStyle='rgba(232,238,246,0.35)';
      ctx.beginPath(); ctx.arc(cx,cy,(r-1)*DPR,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(246,247,248,0.9)'; ctx.lineWidth=1.6*DPR;
      ctx.beginPath(); ctx.arc(cx,cy,(r-1)*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      label(ctx,'+'+extra,cx,cy,`600 10px ${FONT}`,INK,1,'center');
    }
  });
  return <canvas ref={cvRef} role="group" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=Math.floor((x-8-r)/(r*2-overlap)+0.5);
      const ni=i>=0&&i<shown.length?i:-1;
      if(ni!==hov) setHov(ni);
    }}
    onPointerLeave={()=>setHov(-1)}
    onPointerDown={()=>{ if(hov>=0) onOpen?.(hov); }}/>;
}

// ---------------------------------------------------------------- GlassEmptyState
export function GlassEmptyState({title='No galleries yet',body='Create your first gallery to share selects with a client.',actionLabel='New gallery',onAction,maxWidth=300,ariaLabel='empty state'}:{
  title?:string; body?:string; actionLabel?:string; onAction?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=180, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(false);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // framed-photo glyph
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.globalAlpha=0.8;
    const gx=W/2-17*DPR, gy=22*DPR;
    roundRectPath(ctx,gx,gy,34*DPR,28*DPR,5*DPR); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx+11*DPR,gy+10*DPR,3.4*DPR,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx+4*DPR,gy+24*DPR); ctx.lineTo(gx+14*DPR,gy+15*DPR); ctx.lineTo(gx+20*DPR,gy+20*DPR); ctx.lineTo(gx+26*DPR,gy+14*DPR); ctx.lineTo(gx+30*DPR,gy+24*DPR); ctx.stroke(); ctx.restore();
    label(ctx,title,W/2,68*DPR,`600 13px ${FONT}`,INK,1,'center');
    // wrap body to two lines
    ctx.font=`400 10.5px ${FONT}`;
    let l1='',l2='';
    for(const w of body.split(' ')){ if(ctx.measureText(l1+' '+w).width<(cssW-60)*DPR) l1=(l1?l1+' ':'')+w; else l2=(l2?l2+' ':'')+w; }
    label(ctx,l1,W/2,90*DPR,`400 10.5px ${FONT}`,MUT,1,'center');
    if(l2) label(ctx,l2,W/2,104*DPR,`400 10.5px ${FONT}`,MUT,1,'center');
    // action button
    ctx.font=`600 11px ${FONT}`;
    const bw=ctx.measureText(actionLabel).width/DPR+28;
    const bx=W/2-bw/2*DPR, by=128*DPR;
    ctx.save(); ctx.fillStyle=hov?'#c9ec4e':LIME;
    roundRectPath(ctx,bx,by,bw*DPR,30*DPR,15*DPR); ctx.fill(); ctx.restore();
    label(ctx,actionLabel,W/2,by+15*DPR,`600 11px ${FONT}`,OLIVE,1,'center');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        const nh=y>=128&&y<=158;
        if(nh!==hov){ setHov(nh); Spring.version++; }
      }}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        if(y>=128&&y<=158) onAction?.();
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassFilterChips
export function GlassFilterChips({chips=['All','Approved','Pending','Archived'],initial=0,multi=false,onChange,maxWidth=340,ariaLabel='filters'}:{
  chips?:string[]; initial?:number; multi?:boolean; onChange?:(sel:number[])=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [sel,setSel]=useState<number[]>([initial]);
  const cssH=44, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const pos=useRef<{x:number,w:number}[]>([]);
  const st=useRef<{[k:string]:Spring}>({});
  chips.forEach((_,i)=>{ if(!st.current['c'+i]) st.current['c'+i]=new Spring(sel.includes(i)?1:0); });
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    let x=10*DPR; pos.current=[];
    chips.forEach((c,i)=>{
      ctx.font=`500 11px ${FONT}`;
      const tw=ctx.measureText(c).width;
      const cw=tw+22*DPR;
      const k=st.current['c'+i].x;
      pos.current.push({x:x/DPR,w:cw/DPR});
      if(k>0.03){
        ctx.save(); ctx.globalAlpha=k; ctx.fillStyle=LIME;
        roundRectPath(ctx,x,9*DPR,cw,26*DPR,13*DPR); ctx.fill(); ctx.restore();
      } else {
        ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.4)'; ctx.lineWidth=1*DPR;
        roundRectPath(ctx,x+0.5*DPR,9.5*DPR,cw-1*DPR,25*DPR,12.5*DPR); ctx.stroke(); ctx.restore();
      }
      label(ctx,c,x+cw/2,22*DPR,`${k>0.5?'600':'500'} 11px ${FONT}`,k>0.5?OLIVE:MUT,1,'center');
      x+=cw+8*DPR;
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="toolbar" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left;
        const i=pos.current.findIndex(p=>x>=p.x&&x<=p.x+p.w);
        if(i<0) return;
        let ns:number[];
        if(multi) ns=sel.includes(i)?sel.filter(k=>k!==i):[...sel,i];
        else ns=[i];
        setSel(ns);
        chips.forEach((_,k)=>st.current['c'+k].set(ns.includes(k)?1:0));
        Spring.version++; onChange?.(ns);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassProgressRing
export function GlassProgressRing({label:fl='Export',pct=68,size=96,onDone,ariaLabel='progress'}:{
  label?:string; pct?:number; size?:number; onDone?:()=>void; ariaLabel?:string;
}){
  const cssW=size+110, cssH=size+16, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({p:new Spring(pct/100)});
  useEffect(()=>{ st.current.p.set(pct/100); Spring.version++; if(pct>=100) onDone?.(); },[pct]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,14*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const cx=(size/2+8)*DPR, cy=H/2, r=(size/2-10)*DPR;
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.25)'; ctx.lineWidth=6*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke();
    const p=st.current.p.x;
    ctx.strokeStyle=OLIVE;
    ctx.beginPath(); ctx.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+p*Math.PI*2); ctx.stroke(); ctx.restore();
    label(ctx,Math.round(p*100)+'%',cx,cy,`600 13px ${FONT}`,INK,1,'center');
    label(ctx,fl,(size+20)*DPR,cy-8*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,p>=1?'Done':'Working…',(size+20)*DPR,cy+10*DPR,`400 10px ${FONT}`,p>=1?OLIVE:MUT,1);
  });
  return <canvas ref={cvRef} role="progressbar" aria-label={ariaLabel} aria-valuenow={pct}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassSearchField
export function GlassSearchField({placeholder='Search galleries…',pool=['Lakeside elopement','Studio portraits','Lake Como weekend','Product flat-lays','Engagement mini'],maxWidth=320,onPick,ariaLabel='search'}:{
  placeholder?:string; pool?:string[]; maxWidth?:number; onPick?:(s:string)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [q,setQ]=useState('');
  const [focus,setFocus]=useState(false);
  const matches=q?pool.filter(p=>p.toLowerCase().includes(q.toLowerCase())).slice(0,4):[];
  const rowH=30;
  const cssH=52+ (focus&&matches.length? matches.length*rowH+14:0);
  const W=cssW*DPR, H=cssH*DPR, R=14*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  const st=useRef({focus:new Spring(0)});
  useEffect(()=>{ st.current.focus.set(focus?1:0); Spring.version++; },[focus]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,26*DPR,W/2-3*DPR,23*DPR,23*DPR),x0:0,y0:3*DPR,x1:W,y1:49*DPR,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.06*st.current.focus.x});
    if(focus&&matches.length){
      const mh=matches.length*rowH+8;
      surf.glass4({sdf:sdfRR(W/2,(56+mh/2)*DPR,W/2-3*DPR,mh/2*DPR,10*DPR),x0:0,y0:56*DPR,x1:W,y1:(56+mh)*DPR,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // magnifier
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(24*DPR,26*DPR,6*DPR,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28.4*DPR,30.4*DPR); ctx.lineTo(33*DPR,35*DPR); ctx.stroke(); ctx.restore();
    label(ctx,q||placeholder,42*DPR,26*DPR,`${q?'500':'400'} 12px ${FONT}`,q?INK:MUT,1);
    if(focus&&q){
      ctx.save(); ctx.fillStyle=INK;
      const tw=ctx.measureText(q).width;
      ctx.fillRect(42*DPR+tw+2*DPR,18*DPR,1.2*DPR,16*DPR); ctx.restore();
    }
    if(focus&&matches.length){
      matches.forEach((m,i)=>{
        const y=(60+i*rowH+rowH/2)*DPR;
        label(ctx,m,16*DPR,y,`500 11.5px ${FONT}`,INK,1);
        if(i<matches.length-1){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
          ctx.beginPath(); ctx.moveTo(16*DPR,(60+(i+1)*rowH)*DPR); ctx.lineTo(W-16*DPR,(60+(i+1)*rowH)*DPR); ctx.stroke(); ctx.restore(); }
      });
    }
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="search" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        e.preventDefault();
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        if(focus&&matches.length&&y>56){
          const i=Math.floor((y-60)/rowH);
          if(i>=0&&i<matches.length){ onPick?.(matches[i]); setQ(matches[i]); hiddenRef.current?.blur(); return; }
        }
        hiddenRef.current?.focus();
      }}/>
    <input ref={hiddenRef} type="search" aria-label={ariaLabel} value={q}
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
      onChange={(e)=>{ setQ(e.target.value); Spring.version++; }}/>
  </div>;
}
