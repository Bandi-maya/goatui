// @ts-nocheck
// GOAT UI glass batch 22 (own code) - team invite row, brand-color hex field, session note card, minisession slot grid, tax-rate chips, backup status row, archive row, timezone row.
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

// ---------------------------------------------------------------- GlassInviteRow
export function GlassInviteRow({email='editor@studio.com',roles=['Editor','Viewer'],maxWidth=340,ariaLabel='team invite'}:{
  email?:string; roles?:string[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [role,setRole]=useState(0);
  const [sent,setSent]=useState(false);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({r:new Spring(0),s:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.r.set(role); Spring.version++; },[role]);
  useEffect(()=>{ st.current.s.set(sent?1:0); Spring.version++; },[sent]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.s.x;
    const hs:Hit[]=[];
    const sw=66*DPR, sh=26*DPR, sx=W-14*DPR-sw, sy=(cssH/2)*DPR-sh/2;
    const rw=78*DPR, rx=sx-8*DPR-rw;
    fieldPlate(s,14*DPR,sy,rx-14*DPR-8*DPR,sh);
    label(s,sent?email:email,24*DPR,cssH/2*DPR,`500 ${10.5*DPR}px ${FONT}`,a>0.5?MUT:INK,0.95);
    // role chip (tap toggles)
    s.save();
    roundRectPath(s,rx,sy,rw,sh,sh/2);
    s.fillStyle='rgba(255,255,255,0.35)'; s.fill();
    s.strokeStyle='rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke();
    s.restore();
    label(s,roles[role]+' ▸',rx+rw/2,cssH/2*DPR+0.5*DPR,`600 ${10*DPR}px ${FONT}`,INK,0.85,'center');
    hs.push({id:'role',x:rx,y:sy,w:rw,h:sh});
    s.save();
    roundRectPath(s,sx,sy,sw,sh,sh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Invited':'Send',sx+sw/2,cssH/2*DPR+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'send',x:sx,y:sy,w:sw,h:sh});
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
          if(id==='role') setRole(r=>(r+1)%roles.length);
          if(id==='send') setSent(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassBrandColorField
export function GlassBrandColorField({label:fl='Brand color',colors=['#d8e24a','#9fb6cc','#8a97a0','#5a5e63'],maxWidth=300,ariaLabel='brand color'}:{
  label?:string; colors?:string[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [idx,setIdx]=useState(0);
  const [saved,setSaved]=useState(false);
  const cssH=96, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(saved?1:0); Spring.version++; },[saved]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,fl,16*DPR,18*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    // swatch (tap cycles)
    s.save();
    roundRectPath(s,16*DPR,32*DPR,44*DPR,44*DPR,10*DPR);
    s.fillStyle=colors[idx]; s.fill();
    s.strokeStyle='rgba(51,54,59,0.35)'; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    // gloss on swatch
    s.save();
    roundRectPath(s,16*DPR,32*DPR,44*DPR,22*DPR,{tl:10*DPR,tr:10*DPR,br:0,bl:0});
    s.fillStyle='rgba(255,255,255,0.28)'; s.fill();
    s.restore();
    hs.push({id:'sw',x:16*DPR,y:32*DPR,w:44*DPR,h:44*DPR});
    fieldPlate(s,70*DPR,38*DPR,100*DPR,30*DPR);
    label(s,colors[idx],82*DPR,53*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    const bw=64*DPR, bh=30*DPR, bx=W-16*DPR-bw, by=38*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Saved':'Save',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'save',x:bx,y:by,w:bw,h:bh});
    if(a>0.02) label(s,'Tap the swatch to cycle',70*DPR,80*DPR,`500 ${9*DPR}px ${FONT}`,OLIVE,a);
    else label(s,'Tap the swatch to cycle',70*DPR,80*DPR,`500 ${9*DPR}px ${FONT}`,MUT,0.85);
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
          if(id==='sw'){ setIdx(i=>(i+1)%colors.length); setSaved(false); }
          if(id==='save') setSaved(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassSessionNote
export function GlassSessionNote({note='Elena wants more candid shots at the reception; golden-hour portraits are a priority.',ts='Nov 26 · 4:12 PM',tag='Elena & James',maxWidth=320,ariaLabel='session note'}:{
  note?:string; ts?:string; tag?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [pinned,setPinned]=useState(false);
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({p:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.p.set(pinned?1:0); Spring.version++; },[pinned]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const p=st.current.p.x;
    const hs:Hit[]=[];
    label(s,ts,16*DPR,18*DPR,`500 ${9.5*DPR}px ${FONT}`,MUT,0.95);
    // tag chip right
    s.save(); s.font=`600 ${9.5*DPR}px ${FONT}`;
    const tw=s.measureText(tag).width+18*DPR;
    roundRectPath(s,W-16*DPR-tw,9*DPR,tw,18*DPR,9*DPR);
    s.fillStyle='rgba(56,189,248,0.12)'; s.fill();
    s.strokeStyle='rgba(56,189,248,0.4)'; s.lineWidth=1*DPR; s.stroke();
    s.restore();
    label(s,tag,W-16*DPR-tw/2,18*DPR,`600 ${9.5*DPR}px ${FONT}`,OLIVE,1,'center');
    // wrapped note (manual 2 lines)
    const words=note.split(' ');
    const lines:string[]=[]; let cur='';
    s.save(); s.font=`500 ${11*DPR}px ${FONT}`;
    for(const w2 of words){
      if(s.measureText(cur+' '+w2).width>(cssW-32)*DPR){ lines.push(cur); cur=w2; }
      else cur=cur?cur+' '+w2:w2;
    }
    lines.push(cur); s.restore();
    lines.slice(0,3).forEach((ln,i)=>label(s,ln,16*DPR,40*DPR+i*16*DPR,`500 ${11*DPR}px ${FONT}`,INK,0.95));
    // pin toggle
    const px=W-26*DPR, py=H-18*DPR;
    s.save();
    s.translate(px,py); s.rotate(p>0.5?0:Math.PI/4);
    s.strokeStyle=p>0.5?OLIVE:MUT; s.lineWidth=1.6*DPR; s.lineCap='round';
    s.beginPath(); s.moveTo(0,-7*DPR); s.lineTo(0,4*DPR); s.stroke();
    s.beginPath(); s.arc(0,-7*DPR,3.5*DPR,0,Math.PI*2);
    if(p>0.5){ s.fillStyle=LIME; s.fill(); }
    s.stroke(); s.restore();
    hs.push({id:'pin',x:px-12*DPR,y:py-12*DPR,w:24*DPR,h:24*DPR});
    if(p>0.02) label(s,'Pinned',16*DPR,H-16*DPR,`600 ${9.5*DPR}px ${FONT}`,OLIVE,p);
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
          if(hitAt(hits.current,x,y)==='pin') setPinned(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassMiniSlotGrid
export function GlassMiniSlotGrid({day='Sat Dec 13',slots=['9:00','9:30','10:00','10:30','11:00','11:30'],booked=[1,4],maxWidth=320,ariaLabel='minisession slots'}:{
  day?:string; slots?:string[]; booked?:number[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState<number|null>(null);
  const cssH=128, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(-1)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel==null?-1:sel); Spring.version++; },[sel]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,day+' · minis',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    const cols=3, bw=(W-32*DPR-(cols-1)*8*DPR)/cols, bh=24*DPR;
    slots.forEach((sl,i)=>{
      const cx=16*DPR+(i%cols)*(bw+8*DPR), cy=30*DPR+Math.floor(i/cols)*(bh+8*DPR);
      const isB=booked.includes(i), isS=sel===i;
      s.save();
      roundRectPath(s,cx,cy,bw,bh,bh/2);
      if(isS){ s.fillStyle=LIME; s.fill(); s.strokeStyle=OLIVE; s.lineWidth=1.4*DPR; s.stroke(); }
      else if(isB){ s.fillStyle='rgba(232,238,246,0.22)'; s.fill(); }
      else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); s.strokeStyle='rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke(); }
      s.restore();
      label(s,sl,cx+bw/2,cy+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,isB?MUT:INK,isB?0.55:1,'center');
      if(isB){
        s.save(); s.strokeStyle=MUT; s.lineWidth=1*DPR; s.globalAlpha=0.6;
        s.beginPath(); s.moveTo(cx+10*DPR,cy+bh/2); s.lineTo(cx+bw-10*DPR,cy+bh/2); s.stroke(); s.restore();
      }
      if(!isB) hs.push({id:String(i),x:cx,y:cy,w:bw,h:bh});
    });
    label(s,sel==null?'Tap an open time':'Held: '+day+' '+slots[sel],16*DPR,H-14*DPR,`500 ${9.5*DPR}px ${FONT}`,sel==null?MUT:OLIVE,0.95);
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

// ---------------------------------------------------------------- GlassTaxRateRow
export function GlassTaxRateRow({regions=[{n:'California',r:'8.00%'},{n:'New York',r:'8.875%'},{n:'Texas',r:'6.25%'}],initial=0,onPick,maxWidth=320,ariaLabel='tax region'}:{
  regions?:{n:string;r:string}[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(initial);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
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
    label(s,'Sales tax',16*DPR,20*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    label(s,regions[sel].r,16*DPR,42*DPR,`600 ${15*DPR}px ${FONT}`,INK,1);
    const f=`600 ${9.5*DPR}px ${FONT}`;
    s.save(); s.font=f;
    const ws=regions.map(r2=>s.measureText(r2.n).width+18*DPR);
    s.restore();
    let x=W-16*DPR;
    for(let i=regions.length-1;i>=0;i--){
      x-=ws[i];
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,x,36*DPR,ws[i],20*DPR,10*DPR);
      if(on>0.02){ s.globalAlpha=on; s.fillStyle=LIME; s.fill(); s.globalAlpha=1; }
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke();
      s.restore();
      label(s,regions[i].n,x+ws[i]/2,46*DPR+0.5*DPR,f,INK,0.55+0.45*on,'center');
      hs.push({id:String(i),x,y:36*DPR,w:ws[i],h:20*DPR});
      x-=6*DPR;
    }
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="listbox" aria-label={ariaLabel} style={{maxWidth}}>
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

// ---------------------------------------------------------------- GlassBackupStatus
export function GlassBackupStatus({last='Today 3:04 AM',size='38.2 GB',maxWidth=320,ariaLabel='backup status'}:{
  last?:string; size?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [phase,setPhase]=useState(0); // 0 idle, 1 done
  const cssH=72, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(phase?1:0); Spring.version++; },[phase]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // cloud glyph
    s.save();
    s.strokeStyle=a>0.5?OLIVE:MUT; s.lineWidth=1.6*DPR; s.lineCap='round';
    s.beginPath(); s.arc(26*DPR,38*DPR,7*DPR,Math.PI*0.5,Math.PI*1.5);
    s.arc(36*DPR,31*DPR,8*DPR,Math.PI,Math.PI*1.9);
    s.arc(45*DPR,38*DPR,6*DPR,Math.PI*1.3,Math.PI*0.5);
    s.closePath(); s.stroke();
    if(a>0.02){ s.globalAlpha=a; check(s,35*DPR,40*DPR,7*DPR,OLIVE); }
    s.restore();
    label(s,phase?'Backup complete':'Last backup '+last,58*DPR,30*DPR,`600 ${11*DPR}px ${FONT}`,phase?OLIVE:INK,1);
    label(s,size+' in cloud',58*DPR,48*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bw=96*DPR, bh=26*DPR, bx=W-14*DPR-bw, by=(cssH/2)*DPR-bh/2;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?'rgba(56,189,248,0.15)':LIME; s.fill();
    if(a>0.5){ s.strokeStyle=OLIVE; s.lineWidth=1.2*DPR; s.stroke(); }
    s.restore();
    label(s,a>0.5?'Up to date':'Back up now',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,a>0.5?OLIVE:INK,1,'center');
    hs.push({id:'go',x:bx,y:by,w:bw,h:bh});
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
          if(hitAt(hits.current,x,y)==='go') setPhase(v=>v?0:1);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassArchiveRow
export function GlassArchiveRow({project='Sharma engagement',meta='214 photos · edited',maxWidth=320,ariaLabel='archive project'}:{
  project?:string; meta?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [arch,setArch]=useState(false);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(arch?1:0); Spring.version++; },[arch]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // thumb
    s.save();
    roundRectPath(s,14*DPR,14*DPR,36*DPR,36*DPR,8*DPR);
    s.fillStyle=a>0.5?'rgba(232,238,246,0.3)':'#9fb6cc'; s.fill();
    s.restore();
    label(s,project,60*DPR,24*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1-0.5*a);
    label(s,arch?'Archived':meta,60*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,arch?AMBER:MUT,0.95);
    const bw=76*DPR, bh=26*DPR, bx=W-14*DPR-bw, by=(cssH/2)*DPR-bh/2;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    if(a>0.5){ s.fillStyle='rgba(255,255,255,0.4)'; s.fill(); s.strokeStyle=MUT; }
    else{ s.fillStyle='rgba(51,54,59,0.06)'; s.fill(); s.strokeStyle=INK; }
    s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,a>0.5?'Restore':'Archive',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,a>0.5?MUT:INK,1,'center');
    hs.push({id:'go',x:bx,y:by,w:bw,h:bh});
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
          if(hitAt(hits.current,x,y)==='go') setArch(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassTimezoneRow
export function GlassTimezoneRow({zones=[{c:'New York',o:'EST · 10:30 AM'},{c:'Los Angeles',o:'PST · 7:30 AM'},{c:'London',o:'GMT · 3:30 PM'}],initial=0,onPick,maxWidth=320,ariaLabel='timezone'}:{
  zones?:{c:string;o:string}[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(initial);
  const cssH=88, W=cssW*DPR, H=cssH*DPR;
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
    label(s,'Client timezone',16*DPR,18*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    const bw=(W-32*DPR-2*8*DPR)/3, bh=40*DPR;
    zones.forEach((z,i)=>{
      const bx=16*DPR+i*(bw+8*DPR), by=32*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,bx,by,bw,bh,10*DPR);
      if(on>0.02){ s.globalAlpha=0.35+0.65*on; s.fillStyle=LIME; s.globalAlpha=on; s.fill(); s.globalAlpha=1; }
      else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); }
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke();
      s.restore();
      label(s,z.c,bx+bw/2,by+14*DPR,`600 ${10*DPR}px ${FONT}`,INK,0.55+0.45*on,'center');
      label(s,z.o,bx+bw/2,by+29*DPR,`500 ${8.5*DPR}px ${FONT}`,on>0.5?OLIVE:MUT,0.95,'center');
      hs.push({id:String(i),x:bx,y:by,w:bw,h:bh});
    });
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="listbox" aria-label={ariaLabel} style={{maxWidth}}>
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
