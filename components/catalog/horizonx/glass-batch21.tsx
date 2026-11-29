// @ts-nocheck
// GOAT UI glass batch 21 (own code) - portal login card, download quality radios, payout card, session weather chip, calendar sync, coupon input, add-on quantity row, invoice aging bars.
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
function check(ctx:CanvasRenderingContext2D,x:number,y:number,s:number,col:string){
  ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.beginPath(); ctx.moveTo(x-s*0.5,y); ctx.lineTo(x-s*0.12,y+s*0.4); ctx.lineTo(x+s*0.55,y-s*0.4); ctx.stroke(); ctx.restore();
}
type Hit={id:string;x:number;y:number;w:number;h:number};
function hitAt(hits:Hit[],x:number,y:number){
  for(const h of hits) if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h) return h.id;
  return null;
}
function fieldPlate(s:CanvasRenderingContext2D,x:number,y:number,w:number,h:number){
  s.save();
  roundRectPath(s,x,y,w,h,8*DPR);
  s.fillStyle='rgba(255,255,255,0.4)'; s.fill();
  s.strokeStyle='rgba(232,238,246,0.45)'; s.lineWidth=1*DPR; s.stroke();
  s.restore();
}

// ---------------------------------------------------------------- GlassPortalLogin
export function GlassPortalLogin({title='Client portal',email='elena@example.com',maxWidth=300,ariaLabel='portal sign in'}:{
  title?:string; email?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [in_,setIn]=useState(false);
  const cssH=150, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(in_?1:0); Spring.version++; },[in_]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,title,16*DPR,20*DPR,`600 ${12.5*DPR}px ${FONT}`,INK,1);
    const fw=W-32*DPR;
    fieldPlate(s,16*DPR,34*DPR,fw,26*DPR);
    label(s,email,26*DPR,47*DPR,`500 ${10.5*DPR}px ${FONT}`,a>0.5?MUT:INK,0.95);
    fieldPlate(s,16*DPR,66*DPR,fw,26*DPR);
    label(s,'••••••••••',26*DPR,79*DPR,`500 ${10.5*DPR}px ${FONT}`,a>0.5?MUT:INK,0.95);
    const bw=90*DPR, bh=28*DPR, bx=W-16*DPR-bw, by=104*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Signed in':'Sign in',bx+bw/2,by+bh/2+0.5*DPR,`600 ${11*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'go',x:bx,y:by,w:bw,h:bh});
    if(a>0.02) check(s,24*DPR,118*DPR,9*DPR,OLIVE), label(s,'Welcome back, Elena',38*DPR,118*DPR,`500 ${10.5*DPR}px ${FONT}`,OLIVE,a);
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          if(hitAt(hits.current,x,y)==='go') setIn(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassQualityRadios
export function GlassQualityRadios({options=[{n:'Web',d:'2048 px · ~2 MB'},{n:'High-res',d:'6000 px · ~12 MB'},{n:'Original',d:'RAW · ~45 MB'}],initial=1,onPick,maxWidth=300,ariaLabel='download quality'}:{
  options?:{n:string;d:string}[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [sel,setSel]=useState(initial);
  const cssH=128, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(initial)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel); Spring.version++; onPick?.(sel); },[sel]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Download quality',16*DPR,20*DPR,`600 ${12*DPR}px ${FONT}`,INK,1);
    options.forEach((op,i)=>{
      const y=44*DPR+i*28*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      s.beginPath(); s.arc(26*DPR,y,8*DPR,0,Math.PI*2);
      s.strokeStyle=on>0.5?OLIVE:MUT; s.lineWidth=1.4*DPR; s.stroke();
      if(on>0.02){ s.globalAlpha=on; s.beginPath(); s.arc(26*DPR,y,4.5*DPR,0,Math.PI*2); s.fillStyle=OLIVE; s.fill(); }
      s.restore();
      label(s,op.n,42*DPR,y,`600 ${11*DPR}px ${FONT}`,INK,0.55+0.45*on);
      label(s,op.d,W-16*DPR,y,`500 ${10*DPR}px ${FONT}`,MUT,0.55+0.45*on,'right');
      hs.push({id:String(i),x:10*DPR,y:y-13*DPR,w:W-20*DPR,h:26*DPR});
    });
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="radiogroup" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          const id=hitAt(hits.current,x,y);
          if(id!=null) setSel(parseInt(id,10));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassPayoutCard
export function GlassPayoutCard({balance='$1,240.00',dest='Chase ····6789',next='Dec 5',maxWidth=300,ariaLabel='payout card'}:{
  balance?:string; dest?:string; next?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [done,setDone]=useState(false);
  const cssH=124, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(done?1:0); Spring.version++; },[done]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,'Available balance',16*DPR,20*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    label(s,done?'$0.00':balance,16*DPR,48*DPR,`600 ${20*DPR}px ${FONT}`,a>0.5?MUT:INK,1);
    label(s,'Next payout '+next+' · '+dest,16*DPR,74*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bw=104*DPR, bh=28*DPR, bx=W-16*DPR-bw, by=H-40*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Paid out':'Pay out now',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'pay',x:bx,y:by,w:bw,h:bh});
    if(a>0.02) label(s,'Arrives in 1-2 business days',16*DPR,H-26*DPR,`500 ${10*DPR}px ${FONT}`,OLIVE,a);
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          if(hitAt(hits.current,x,y)==='pay') setDone(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassWeatherChip
export function GlassWeatherChip({days=[{d:'Fri',t:'72°F',c:'Clear',g:'Golden hour 6:42 PM'},{d:'Sat',t:'64°F',c:'Overcast',g:'Golden hour 6:40 PM'}],maxWidth=320,ariaLabel='session weather'}:{
  days?:{d:string;t:string;c:string;g:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(0);
  const cssH=68, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel); Spring.version++; },[sel]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    const cur=days[sel];
    // sun glyph
    s.save();
    s.beginPath(); s.arc(30*DPR,34*DPR,10*DPR,0,Math.PI*2);
    s.fillStyle=sel===0?LIME:'rgba(138,150,160,0.55)'; s.fill();
    s.strokeStyle=OLIVE; s.lineWidth=1.4*DPR; s.stroke();
    if(sel===1){ s.beginPath(); s.arc(36*DPR,30*DPR,8*DPR,0,Math.PI*2); s.fillStyle='rgba(138,150,160,0.8)'; s.fill(); }
    s.restore();
    label(s,cur.t,50*DPR,26*DPR,`600 ${14*DPR}px ${FONT}`,INK,1);
    label(s,cur.c,50*DPR,44*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    label(s,cur.g,W-16*DPR,44*DPR,`500 ${10*DPR}px ${FONT}`,AMBER,1,'right');
    // day tabs
    days.forEach((d,i)=>{
      const bw2=34*DPR, bx=W-16*DPR-(days.length-i)*bw2-(days.length-1-i)*6*DPR, by=12*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,bx,by,bw2,18*DPR,9*DPR);
      if(on>0.02){ s.globalAlpha=on; s.fillStyle=LIME; s.fill(); s.globalAlpha=1; }
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke();
      s.restore();
      label(s,d.d,bx+bw2/2,by+9*DPR,`600 ${9.5*DPR}px ${FONT}`,INK,0.55+0.45*on,'center');
      hs.push({id:String(i),x:bx,y:by,w:bw2,h:18*DPR});
    });
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          const id=hitAt(hits.current,x,y);
          if(id!=null) setSel(parseInt(id,10));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassCalendarSync
export function GlassCalendarSync({title='Add this session to your calendar',maxWidth=300,ariaLabel='calendar sync'}:{
  title?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [added,setAdded]=useState<string|null>(null);
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(added?1:0); Spring.version++; },[added]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,title,16*DPR,22*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    const opts=['Google','Apple'];
    const bw=(W-32*DPR-10*DPR)/2;
    opts.forEach((op,i)=>{
      const bx=16*DPR+i*(bw+10*DPR), by=40*DPR, bh=30*DPR;
      const on=added===op;
      s.save();
      roundRectPath(s,bx,by,bw,bh,10*DPR);
      if(on){ s.fillStyle=LIME; s.fill(); s.strokeStyle=OLIVE; }
      else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); s.strokeStyle='rgba(232,238,246,0.5)'; }
      s.lineWidth=1.2*DPR; s.stroke();
      s.restore();
      label(s,op+' Calendar',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,INK,on?1:0.75,'center');
      hs.push({id:op,x:bx,y:by,w:bw,h:bh});
    });
    if(added){
      const a=st.current.a.x;
      check(s,24*DPR,88*DPR,9*DPR,OLIVE);
      label(s,'Added to '+added+' Calendar',38*DPR,88*DPR,`500 ${10.5*DPR}px ${FONT}`,OLIVE,a);
    }
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          const id=hitAt(hits.current,x,y);
          if(id) setAdded(v=>v===id?null:id);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassCouponInput
export function GlassCouponInput({placeholder='Promo code',code='SAVE10',note='10% off applied',maxWidth=300,ariaLabel='promo code'}:{
  placeholder?:string; code?:string; note?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [applied,setApplied]=useState(false);
  const cssH=96, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(applied?1:0); Spring.version++; },[applied]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    const bw=76*DPR, bh=30*DPR, bx=W-16*DPR-bw, by=16*DPR;
    fieldPlate(s,16*DPR,16*DPR,W-32*DPR-bw-8*DPR,30*DPR);
    label(s,applied?code:placeholder,26*DPR,31*DPR,`500 ${11*DPR}px ${FONT}`,applied?INK:MUT,applied?1:0.85);
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Applied':'Apply',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'apply',x:bx,y:by,w:bw,h:bh});
    if(a>0.02){
      check(s,24*DPR,66*DPR,9*DPR,OLIVE);
      label(s,note,38*DPR,66*DPR,`500 ${10.5*DPR}px ${FONT}`,OLIVE,a);
    }
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          if(hitAt(hits.current,x,y)==='apply') setApplied(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassAddonQtyRow
export function GlassAddonQtyRow({name='Extra retouching',unit=25,unitLabel='/image',initial=2,onChange,maxWidth=320,ariaLabel='add-on quantity'}:{
  name?:string; unit?:number; unitLabel?:string; initial?:number; onChange?:(n:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [qty,setQty]=useState(initial);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({q:new Spring(initial)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.q.set(qty); Spring.version++; onChange?.(qty); },[qty]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,name,16*DPR,22*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,'$'+unit+unitLabel,16*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bs=22*DPR, cy=32*DPR;
    const mx=W-16*DPR-150*DPR;
    // minus
    s.save();
    roundRectPath(s,mx,cy-bs/2,bs,bs,7*DPR);
    s.fillStyle='rgba(255,255,255,0.4)'; s.fill();
    s.strokeStyle=qty>1?INK:'rgba(232,238,246,0.4)'; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,'−',mx+bs/2,cy+0.5*DPR,`600 ${13*DPR}px ${FONT}`,qty>1?INK:MUT,1,'center');
    hs.push({id:'minus',x:mx,y:cy-bs/2,w:bs,h:bs});
    label(s,String(qty),mx+bs+16*DPR,cy,`600 ${13*DPR}px ${FONT}`,INK,1,'center');
    const px=mx+bs+32*DPR;
    s.save();
    roundRectPath(s,px,cy-bs/2,bs,bs,7*DPR);
    s.fillStyle=LIME; s.fill();
    s.strokeStyle=OLIVE; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,'+',px+bs/2,cy+0.5*DPR,`600 ${13*DPR}px ${FONT}`,INK,1,'center');
    hs.push({id:'plus',x:px,y:cy-bs/2,w:bs,h:bs});
    label(s,'$'+(unit*qty),W-16*DPR,cy,`600 ${13*DPR}px ${FONT}`,INK,1,'right');
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="group" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          const id=hitAt(hits.current,x,y);
          if(id==='plus') setQty(q=>Math.min(9,q+1));
          if(id==='minus') setQty(q=>Math.max(1,q-1));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassInvoiceAging
export function GlassInvoiceAging({buckets=[{n:'Current',v:800},{n:'30d',v:450},{n:'60d',v:0},{n:'90+',v:200}],maxWidth=320,ariaLabel='invoice aging'}:{
  buckets?:{n:string;v:number}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState<number|null>(null);
  const cssH=118, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(-1)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel==null?-1:sel); Spring.version++; },[sel]);
  const total=buckets.reduce((a,b)=>a+b.v,0);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Outstanding',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    label(s,'$'+total.toLocaleString(),W-16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1,'right');
    const maxV=Math.max(...buckets.map(b=>b.v),1);
    const n=buckets.length, cw=(W-32*DPR)/n, top=30*DPR, maxH=48*DPR;
    buckets.forEach((bkt,i)=>{
      const bh=Math.max(3*DPR,(bkt.v/maxV)*maxH);
      const bx=16*DPR+cw*i+6*DPR, by=top+maxH-bh, bw=cw-12*DPR;
      const on=sel===i?1:Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,bx,by,bw,bh,4*DPR);
      if(sel===i){ s.fillStyle=LIME; s.fill(); s.strokeStyle=OLIVE; s.lineWidth=1.4*DPR; s.stroke(); }
      else s.fillStyle=bkt.v===0?'rgba(232,238,246,0.25)':i>=2?'rgba(138,90,30,0.6)':'rgba(56,189,248,0.55)', s.fill();
      s.restore();
      label(s,bkt.n,bx+bw/2,top+maxH+12*DPR,`500 ${9.5*DPR}px ${FONT}`,sel===i?OLIVE:MUT,1,'center');
      hs.push({id:String(i),x:16*DPR+cw*i,y:top-4*DPR,w:cw,h:maxH+22*DPR});
    });
    const cap=sel==null?'Tap a bucket':buckets[sel].n+': $'+buckets[sel].v.toLocaleString()+' across '+(sel+2)+' invoices';
    label(s,cap,16*DPR,H-12*DPR,`500 ${9.5*DPR}px ${FONT}`,sel==null?MUT:OLIVE,0.95);
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          const id=hitAt(hits.current,x,y);
          if(id!=null) setSel(v=>v===parseInt(id,10)?null:parseInt(id,10));
        }}/>
    </div>
  );
}
