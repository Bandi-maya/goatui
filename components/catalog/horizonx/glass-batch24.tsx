// @ts-nocheck
// GOAT UI glass batch 24 (own code) - RSVP summary, print product row, album spread approval, studio card, referral rank, gallery switcher, proofing status, social links row.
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

// ---------------------------------------------------------------- GlassRsvpSummary
export function GlassRsvpSummary({event='Mehta sangeet',groups=[{n:'Accepted',v:42,c:OLIVE},{n:'Declined',v:3,c:MUT},{n:'Pending',v:8,c:AMBER}],maxWidth=320,ariaLabel='RSVP summary'}:{
  event?:string; groups?:{n:string;v:number;c:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState<number|null>(null);
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(-1)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel==null?-1:sel); Spring.version++; },[sel]);
  const total=groups.reduce((a,g)=>a+g.v,0);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,event,16*DPR,18*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,total+' guests',W-16*DPR,18*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95,'right');
    // stacked bar
    let x=16*DPR; const bw=W-32*DPR, by=30*DPR, bh=10*DPR;
    groups.forEach((g,i)=>{
      const gw=bw*(g.v/total);
      s.save();
      s.fillStyle=g.c; s.globalAlpha=sel==null||sel===i?(sel===i?1:0.75):0.3;
      s.fillRect(x,by,Math.max(2*DPR,gw),bh);
      s.restore();
      x+=gw;
    });
    s.save();
    roundRectPath(s,16*DPR,by,bw,bh,5*DPR);
    s.strokeStyle='rgba(232,238,246,0.4)'; s.lineWidth=1*DPR; s.stroke();
    s.restore();
    groups.forEach((g,i)=>{
      const y=58*DPR+i*16*DPR;
      s.save();
      s.beginPath(); s.arc(22*DPR,y,4*DPR,0,Math.PI*2);
      s.fillStyle=g.c; s.globalAlpha=sel==null||sel===i?1:0.35; s.fill();
      s.restore();
      label(s,g.n,32*DPR,y,`500 ${10*DPR}px ${FONT}`,sel==null||sel===i?INK:MUT,0.95);
      label(s,String(g.v),W-16*DPR,y,`600 ${10.5*DPR}px ${FONT}`,sel===i?OLIVE:INK,1,'right');
      hs.push({id:String(i),x:14*DPR,y:y-8*DPR,w:W-28*DPR,h:16*DPR});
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
          if(id!=null) setSel(v=>v===parseInt(id,10)?null:parseInt(id,10));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassPrintProductRow
export function GlassPrintProductRow({name='Fine art print',size='16 × 20',price=68,maxWidth=340,ariaLabel='print product'}:{
  name?:string; size?:string; price?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,280);
  const [added,setAdded]=useState(false);
  const cssH=72, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(added?1:0); Spring.version++; },[added]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // drawn frame thumb
    s.save();
    roundRectPath(s,14*DPR,12*DPR,44*DPR,48*DPR,4*DPR);
    s.fillStyle='#c9c2b4'; s.fill();
    roundRectPath(s,19*DPR,17*DPR,34*DPR,38*DPR,2*DPR);
    s.fillStyle='#8a97a0'; s.fill();
    // tiny landscape lines
    s.strokeStyle='rgba(255,255,255,0.6)'; s.lineWidth=1.2*DPR;
    s.beginPath(); s.moveTo(21*DPR,42*DPR); s.lineTo(30*DPR,32*DPR); s.lineTo(38*DPR,40*DPR); s.lineTo(46*DPR,30*DPR); s.lineTo(51*DPR,36*DPR); s.stroke();
    s.restore();
    label(s,name,68*DPR,24*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,size+' · $'+price,68*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    label(s,'$'+price,W-16*DPR,24*DPR,`600 ${12*DPR}px ${FONT}`,INK,0,'right');
    const bw=72*DPR, bh=26*DPR, bx=W-14*DPR-bw, by=(cssH/2)*DPR+8*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Added':'Add',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'add',x:bx,y:by,w:bw,h:bh});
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
          if(hitAt(hits.current,x,y)==='add') setAdded(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassSpreadApproval
export function GlassSpreadApproval({album=' heirloom album',spread=12,total=24,maxWidth=300,ariaLabel='spread approval'}:{
  album?:string; spread?:number; total?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [ok,setOk]=useState(false);
  const cssH=120, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(ok?1:0); Spring.version++; },[ok]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,'Spread '+spread+' of '+total,16*DPR,18*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,album.trim(),W-16*DPR,18*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95,'right');
    // two-page spread thumbs
    const pw=(W-32*DPR-10*DPR)/2, ph=48*DPR;
    for(let i=0;i<2;i++){
      const px=16*DPR+i*(pw+10*DPR);
      s.save();
      roundRectPath(s,px,28*DPR,pw,ph,6*DPR);
      s.fillStyle=i===0?'#9fb6cc':'#8a97a0'; s.fill();
      s.strokeStyle='rgba(51,54,59,0.25)'; s.lineWidth=1*DPR; s.stroke();
      // photo block hints
      s.fillStyle='rgba(255,255,255,0.35)';
      roundRectPath(s,px+8*DPR,36*DPR,pw-16*DPR,(ph-16*DPR)*(i===0?1:0.55),3*DPR); s.fill();
      if(i===1){ roundRectPath(s,px+8*DPR,36*DPR+(ph-16*DPR)*0.62,(pw-22*DPR)/2,(ph-16*DPR)*0.3,3*DPR); s.fill(); roundRectPath(s,px+14*DPR+(pw-22*DPR)/2,36*DPR+(ph-16*DPR)*0.62,(pw-22*DPR)/2,(ph-16*DPR)*0.3,3*DPR); s.fill(); }
      s.restore();
    }
    const bw=150*DPR, bh=28*DPR, bx=(W-bw)/2, by=H-38*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Spread approved':'Approve spread '+spread,bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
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
          if(hitAt(hits.current,x,y)==='go') setOk(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassStudioCard
export function GlassStudioCard({name='Mara Studio',addr='412 Palm Canyon Dr, Scottsdale',hours='Mon-Fri · 9 AM - 6 PM',maxWidth=320,ariaLabel='studio card'}:{
  name?:string; addr?:string; hours?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [copied,setCopied]=useState(false);
  const cssH=88, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(copied?1:0); Spring.version++; },[copied]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // monogram tile (disclosed placeholder)
    s.save();
    roundRectPath(s,16*DPR,20*DPR,48*DPR,48*DPR,12*DPR);
    s.fillStyle='#5a5e63'; s.fill();
    s.restore();
    label(s,'MS',40*DPR,45*DPR,`600 ${15*DPR}px ${FONT}`,'#e9e5df',1,'center');
    label(s,name,76*DPR,26*DPR,`600 ${12.5*DPR}px ${FONT}`,INK,1);
    label(s,addr,76*DPR,44*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    label(s,hours,76*DPR,60*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bw=104*DPR, bh=26*DPR, bx=W-16*DPR-bw, by=H-40*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Address copied':'Copy address',bx+bw/2,by+bh/2+0.5*DPR,`600 ${9.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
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
          if(hitAt(hits.current,x,y)==='go') setCopied(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassReferralRank
export function GlassReferralRank({rank=2,name='You',count=9,nextAt=12,maxWidth=320,ariaLabel='referral rank'}:{
  rank?:number; name?:string; count?:number; nextAt?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [n,setN]=useState(count);
  const cssH=72, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({q:new Spring(count)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.q.set(n); Spring.version++; },[n]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    // rank medal
    s.save();
    s.beginPath(); s.arc(30*DPR,36*DPR,17*DPR,0,Math.PI*2);
    s.fillStyle=LIME; s.fill();
    s.strokeStyle=OLIVE; s.lineWidth=1.4*DPR; s.stroke();
    s.restore();
    label(s,'#'+rank,30*DPR,37*DPR,`600 ${12*DPR}px ${FONT}`,INK,1,'center');
    label(s,'Referral leaderboard',56*DPR,26*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,n+' referrals · '+(nextAt-n)+' to #'+(rank-1),56*DPR,44*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    // progress to next rank
    const pw=90*DPR, px=W-16*DPR-pw, py=52*DPR;
    s.save();
    roundRectPath(s,px,py,pw,6*DPR,3*DPR);
    s.fillStyle='rgba(232,238,246,0.25)'; s.fill();
    roundRectPath(s,px,py,pw*Math.min(1,n/nextAt),6*DPR,3*DPR);
    s.fillStyle=OLIVE; s.fill();
    s.restore();
    const bw=64*DPR, bh=24*DPR, bx=W-16*DPR-bw, by=16*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2); s.fillStyle=LIME; s.fill();
    s.restore();
    label(s,'+ Log',bx+bw/2,by+bh/2+0.5*DPR,`600 ${9.5*DPR}px ${FONT}`,INK,1,'center');
    hs.push({id:'log',x:bx,y:by,w:bw,h:bh});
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
          if(hitAt(hits.current,x,y)==='log') setN(v=>v+1);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassGallerySwitcher
export function GlassGallerySwitcher({galleries=['Wedding','Rehearsal','Portraits'],initial=0,onPick,maxWidth=320,ariaLabel='gallery switcher'}:{
  galleries?:string[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(initial);
  const cssH=84, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(initial)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel); Spring.version++; onPick?.(sel); },[sel]);
  const cols=['#9fb6cc','#8a97a0','#c0a488'];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Galleries',16*DPR,18*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    const bw=(W-32*DPR-16*DPR)/3, bh=44*DPR;
    galleries.forEach((g,i)=>{
      const bx=16*DPR+i*(bw+8*DPR), by=28*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,bx,by,bw,bh,10*DPR);
      s.fillStyle=cols[i%cols.length]; s.globalAlpha=0.4+0.5*on; s.fill(); s.globalAlpha=1;
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.4)'; s.lineWidth=(1+on)*DPR; s.stroke();
      // thumb hint
      s.fillStyle='rgba(255,255,255,0.4)';
      roundRectPath(s,bx+6*DPR,by+6*DPR,bw-12*DPR,16*DPR,4*DPR); s.fill();
      s.restore();
      label(s,g,bx+bw/2,by+33*DPR,`600 ${9.5*DPR}px ${FONT}`,on>0.5?OLIVE:INK,0.6+0.4*on,'center');
      hs.push({id:String(i),x:bx,y:by,w:bw,h:bh});
    });
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="tablist" aria-label={ariaLabel} style={{maxWidth}}>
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

// ---------------------------------------------------------------- GlassProofingRow
export function GlassProofingRow({done=127,total=300,maxWidth=320,ariaLabel='proofing status'}:{
  done?:number; total?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sent,setSent]=useState(false);
  const cssH=72, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(sent?1:0); Spring.version++; },[sent]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,'Client proofing',16*DPR,20*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,done+' of '+total+' photos',16*DPR,38*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    // segmented bar
    const segs=12, sw=(200*DPR)/segs;
    for(let i=0;i<segs;i++){
      s.save();
      roundRectPath(s,16*DPR+i*sw+1*DPR,50*DPR,sw-2*DPR,8*DPR,2*DPR);
      s.fillStyle=i<Math.round(segs*done/total)?OLIVE:'rgba(232,238,246,0.22)'; s.fill();
      s.restore();
    }
    const bw=104*DPR, bh=26*DPR, bx=W-14*DPR-bw, by=(cssH/2)*DPR-bh/2;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Client nudged':'Nudge client',bx+bw/2,by+bh/2+0.5*DPR,`600 ${9.5*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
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
          if(hitAt(hits.current,x,y)==='go') setSent(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassSocialRow
export function GlassSocialRow({links=[{n:'Instagram',h:'@mara.studio'},{n:'Website',h:'marastudio.com'},{n:'Email',h:'hi@marastudio.com'}],maxWidth=320,ariaLabel='social links'}:{
  links?:{n:string;h:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [copied,setCopied]=useState<number|null>(null);
  const cssH=64+0, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(-1)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(copied==null?-1:copied); Spring.version++; },[copied]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Find us',16*DPR,18*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    const bw=(W-32*DPR-16*DPR)/3, bh=28*DPR;
    links.forEach((l,i)=>{
      const bx=16*DPR+i*(bw+8*DPR), by=28*DPR;
      const on=copied===i;
      s.save();
      roundRectPath(s,bx,by,bw,bh,bh/2);
      if(on){ s.fillStyle=OLIVE; s.fill(); }
      else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); s.strokeStyle='rgba(232,238,246,0.5)'; s.lineWidth=1.1*DPR; s.stroke(); }
      s.restore();
      label(s,on?'Copied':l.n,bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,on?'#f2f5ea':INK,1,'center');
      hs.push({id:String(i),x:bx,y:by,w:bw,h:bh});
    });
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
          if(id!=null) setCopied(v=>v===parseInt(id,10)?null:parseInt(id,10));
        }}/>
    </div>
  );
}
