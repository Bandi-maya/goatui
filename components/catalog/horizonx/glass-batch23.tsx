// @ts-nocheck
// GOAT UI glass batch 23 (own code) - second-shooter row, moodboard tags, delivery window picker, permit status card, travel fee row, gallery password hint, gear row, location card.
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

// ---------------------------------------------------------------- GlassShooterRow
export function GlassShooterRow({name='Priya Nair',role='Second shooter',initial=false,maxWidth=340,ariaLabel='second shooter'}:{
  name?:string; role?:string; initial?:boolean; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [conf,setConf]=useState(initial);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(initial?1:0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(conf?1:0); Spring.version++; },[conf]);
  const initials=name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // drawn placeholder avatar (initials monogram)
    s.save();
    s.beginPath(); s.arc(32*DPR,32*DPR,18*DPR,0,Math.PI*2);
    s.fillStyle='#9fb6cc'; s.fill();
    s.strokeStyle='rgba(56,189,248,0.4)'; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,initials,32*DPR,33*DPR,`600 ${12*DPR}px ${FONT}`,OLIVE,1,'center');
    label(s,name,60*DPR,24*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,role,60*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const ptxt=conf?'Confirmed':'Pending';
    s.save(); s.font=`600 ${10*DPR}px ${FONT}`;
    const pw=s.measureText(ptxt).width+22*DPR; s.restore();
    const px=W-14*DPR-pw, py=(cssH/2)*DPR-13*DPR;
    s.save();
    roundRectPath(s,px,py,pw,26*DPR,13*DPR);
    if(a>0.5){ s.fillStyle=OLIVE; s.fill(); }
    else{ s.fillStyle='rgba(138,90,30,0.10)'; s.fill(); s.strokeStyle=AMBER; s.lineWidth=1.2*DPR; s.stroke(); }
    s.restore();
    label(s,ptxt,px+pw/2,cssH/2*DPR+0.5*DPR,`600 ${10*DPR}px ${FONT}`,a>0.5?'#f2f5ea':AMBER,1,'center');
    hs.push({id:'pill',x:px,y:py,w:pw,h:26*DPR});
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
          if(hitAt(hits.current,x,y)==='pill') setConf(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassMoodTags
export function GlassMoodTags({tags=['Airy','Moody','Editorial','Film','Candid'],initial=[0,3],onPick,maxWidth=320,ariaLabel='moodboard tags'}:{
  tags?:string[]; initial?:number[]; onPick?:(i:number[])=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [sel,setSel]=useState<number[]>(initial);
  const cssH=96, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({v:new Spring(initial.length)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.v.set(sel.length); Spring.version++; onPick?.(sel); },[sel]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Moodboard',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    label(s,sel.length+' selected',W-16*DPR,18*DPR,`500 ${9.5*DPR}px ${FONT}`,MUT,0.95,'right');
    const f=`600 ${10.5*DPR}px ${FONT}`;
    s.save(); s.font=f;
    let x=16*DPR, y=32*DPR; const gap=8*DPR, ph=26*DPR;
    tags.forEach((t,i)=>{
      const pw=s.measureText(t).width+24*DPR;
      if(x+pw>W-16*DPR){ x=16*DPR; y+=ph+gap; }
      const on=sel.includes(i)?1:0;
      s.save();
      roundRectPath(s,x,y,pw,ph,ph/2);
      if(on){ s.fillStyle=LIME; s.fill(); s.strokeStyle=OLIVE; }
      else{ s.fillStyle='rgba(255,255,255,0.3)'; s.fill(); s.strokeStyle='rgba(232,238,246,0.5)'; }
      s.lineWidth=1.2*DPR; s.stroke();
      s.restore();
      label(s,t,x+pw/2,y+ph/2+0.5*DPR,f,INK,on?1:0.7,'center');
      hs.push({id:String(i),x,y,w:pw,h:ph});
      x+=pw+gap;
    });
    s.restore();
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
          if(id!=null){ const i=parseInt(id,10); setSel(v=>v.includes(i)?v.filter(n=>n!==i):[...v,i]); }
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassDeliveryPicker
export function GlassDeliveryPicker({options=[{n:'Standard',d:'4 weeks',p:'Included'},{n:'Rush',d:'2 weeks',p:'+$150'},{n:'Priority',d:'1 week',p:'+$300'}],initial=0,onPick,maxWidth=320,ariaLabel='delivery window'}:{
  options?:{n:string;d:string;p:string}[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(initial);
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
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
    label(s,'Delivery window',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    const bw=(W-32*DPR-16*DPR)/3, bh=58*DPR;
    options.forEach((op,i)=>{
      const bx=16*DPR+i*(bw+8*DPR), by=30*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,bx,by,bw,bh,10*DPR);
      if(on>0.02){ s.globalAlpha=on; s.fillStyle=LIME; s.fill(); s.globalAlpha=1; }
      else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); }
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.5)'; s.lineWidth=(1.1+0.5*on)*DPR; s.stroke();
      s.restore();
      label(s,op.n,bx+bw/2,by+15*DPR,`600 ${10.5*DPR}px ${FONT}`,INK,0.6+0.4*on,'center');
      label(s,op.d,bx+bw/2,by+31*DPR,`500 ${9.5*DPR}px ${FONT}`,on>0.5?OLIVE:MUT,1,'center');
      label(s,op.p,bx+bw/2,by+46*DPR,`600 ${9*DPR}px ${FONT}`,on>0.5?OLIVE:MUT,0.95,'center');
      hs.push({id:String(i),x:bx,y:by,w:bw,h:bh});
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

// ---------------------------------------------------------------- GlassPermitCard
export function GlassPermitCard({venue='Rancho Bernardo Park',maxWidth=300,ariaLabel='shoot permit'}:{
  venue?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [st_,setSt]=useState(0); // 0 required, 1 applied, 2 approved
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(st_); Spring.version++; },[st_]);
  const names=['Permit required','Applied','Approved'];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Shoot permit',16*DPR,20*DPR,`600 ${12*DPR}px ${FONT}`,INK,1);
    label(s,venue,16*DPR,38*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    // status dots
    for(let i=0;i<3;i++){
      const cx=26*DPR+i*26*DPR, cy=60*DPR;
      s.save();
      s.beginPath(); s.arc(cx,cy,6*DPR,0,Math.PI*2);
      if(i<st_){ s.fillStyle=OLIVE; s.fill(); }
      else if(i===st_){ s.fillStyle=i===0?AMBER:LIME; s.fill(); s.strokeStyle=i===0?AMBER:OLIVE; s.lineWidth=1.2*DPR; s.stroke(); }
      else{ s.fillStyle='rgba(232,238,246,0.25)'; s.fill(); }
      s.restore();
    }
    label(s,names[st_],92*DPR,60*DPR,`600 ${10.5*DPR}px ${FONT}`,st_===0?AMBER:OLIVE,1);
    if(st_<2){
      const bw=110*DPR, bh=26*DPR, bx=W-16*DPR-bw, by=H-38*DPR;
      s.save();
      roundRectPath(s,bx,by,bw,bh,bh/2); s.fillStyle=LIME; s.fill();
      s.restore();
      label(s,st_===0?'Apply online':'Mark approved',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,INK,1,'center');
      hs.push({id:'go',x:bx,y:by,w:bw,h:bh});
    }else{
      check(s,24*DPR,H-25*DPR,9*DPR,OLIVE);
      label(s,'Permit on file',38*DPR,H-25*DPR,`500 ${10.5*DPR}px ${FONT}`,OLIVE,1);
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
          if(hitAt(hits.current,x,y)==='go') setSt(v=>Math.min(2,v+1));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassTravelFeeRow
export function GlassTravelFeeRow({rate=0.67,initial=24,onChange,maxWidth=320,ariaLabel='travel fee'}:{
  rate?:number; initial?:number; onChange?:(n:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [mi,setMi]=useState(initial);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({q:new Spring(initial)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.q.set(mi); Spring.version++; onChange?.(mi); },[mi]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,'Travel fee',16*DPR,22*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,'$'+rate.toFixed(2)+'/mi · '+mi+' mi',16*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bs=22*DPR, cy=32*DPR;
    const mx=W-16*DPR-150*DPR;
    s.save();
    roundRectPath(s,mx,cy-bs/2,bs,bs,7*DPR);
    s.fillStyle='rgba(255,255,255,0.4)'; s.fill();
    s.strokeStyle=mi>0?INK:'rgba(232,238,246,0.4)'; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,'−',mx+bs/2,cy+0.5*DPR,`600 ${13*DPR}px ${FONT}`,mi>0?INK:MUT,1,'center');
    hs.push({id:'minus',x:mx,y:cy-bs/2,w:bs,h:bs});
    label(s,String(mi),mx+bs+16*DPR,cy,`600 ${13*DPR}px ${FONT}`,INK,1,'center');
    const px=mx+bs+32*DPR;
    s.save();
    roundRectPath(s,px,cy-bs/2,bs,bs,7*DPR);
    s.fillStyle=LIME; s.fill();
    s.strokeStyle=OLIVE; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,'+',px+bs/2,cy+0.5*DPR,`600 ${13*DPR}px ${FONT}`,INK,1,'center');
    hs.push({id:'plus',x:px,y:cy-bs/2,w:bs,h:bs});
    label(s,'$'+(rate*mi).toFixed(2),W-16*DPR,cy,`600 ${13*DPR}px ${FONT}`,INK,1,'right');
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
          if(id==='plus') setMi(q=>q+1);
          if(id==='minus') setMi(q=>Math.max(0,q-1));
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassGalleryHint
export function GlassGalleryHint({hint='Their first dance song',password='maverick',maxWidth=300,ariaLabel='gallery password'}:{
  hint?:string; password?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [shown,setShown]=useState(false);
  const cssH=104, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(shown?1:0); Spring.version++; },[shown]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // lock glyph
    s.save();
    s.strokeStyle=INK; s.lineWidth=1.6*DPR;
    roundRectPath(s,17*DPR,26*DPR,20*DPR,16*DPR,4*DPR); s.stroke();
    s.beginPath(); s.arc(27*DPR,26*DPR,6*DPR,Math.PI,0); s.stroke();
    s.restore();
    label(s,'Gallery password',48*DPR,26*DPR,`600 ${12*DPR}px ${FONT}`,INK,1);
    label(s,'Hint: '+hint,48*DPR,44*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    // password plate
    s.save();
    roundRectPath(s,16*DPR,58*DPR,140*DPR,28*DPR,8*DPR);
    s.fillStyle='rgba(255,255,255,0.4)'; s.fill();
    s.strokeStyle='rgba(232,238,246,0.45)'; s.lineWidth=1*DPR; s.stroke();
    s.restore();
    label(s,shown?password:'•'.repeat(password.length),86*DPR,72*DPR+0.5*DPR,`600 ${11*DPR}px ${FONT}`,INK,1,'center');
    const bw=104*DPR, bh=28*DPR, bx=W-16*DPR-bw, by=58*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?'rgba(255,255,255,0.4)':LIME; s.fill();
    s.strokeStyle=a>0.5?MUT:OLIVE; s.lineWidth=1.1*DPR; s.stroke();
    s.restore();
    label(s,a>0.5?'Hide':'Reveal',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,INK,1,'center');
    hs.push({id:'rev',x:bx,y:by,w:bw,h:bh});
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
          if(hitAt(hits.current,x,y)==='rev') setShown(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassGearRow
export function GlassGearRow({kit=['R6 Mk II','RF 35 1.4','RF 85 1.2','Flash'],maxWidth=340,ariaLabel='gear kit'}:{
  kit?:string[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,280);
  const [packed,setPacked]=useState(false);
  const cssH=88, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(packed?1:0); Spring.version++; },[packed]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,'Kit',16*DPR,18*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    const f=`600 ${9.5*DPR}px ${FONT}`;
    s.save(); s.font=f;
    let x=16*DPR;
    kit.forEach((k)=>{
      const pw=s.measureText(k).width+16*DPR;
      s.save();
      roundRectPath(s,x,30*DPR,pw,22*DPR,11*DPR);
      s.fillStyle='rgba(255,255,255,0.35)'; s.fill();
      s.strokeStyle='rgba(232,238,246,0.5)'; s.lineWidth=1*DPR; s.stroke();
      s.restore();
      label(s,k,x+pw/2,41*DPR+0.5*DPR,f,INK,0.9,'center');
      x+=pw+6*DPR;
    });
    s.restore();
    const bw=104*DPR, bh=26*DPR, bx=W-16*DPR-bw, by=H-38*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Packed':'Mark packed',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'go',x:bx,y:by,w:bw,h:bh});
    if(a>0.02){ check(s,24*DPR,H-25*DPR,9*DPR,OLIVE); label(s,'All '+kit.length+' items checked',38*DPR,H-25*DPR,`500 ${10*DPR}px ${FONT}`,OLIVE,a); }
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
          if(hitAt(hits.current,x,y)==='go') setPacked(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassLocationCard
export function GlassLocationCard({name='Saguaro Lake Overlook',addr='Mesa, AZ · 45 min away',maxWidth=320,ariaLabel='shoot location'}:{
  name?:string; addr?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [star,setStar]=useState(false);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(star?1:0); Spring.version++; },[star]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    // pin glyph doubles as the favorite toggle
    s.save();
    s.strokeStyle=a>0.5?OLIVE:MUT; s.lineWidth=1.6*DPR;
    s.beginPath(); s.arc(28*DPR,28*DPR,8*DPR,0,Math.PI*2); s.stroke();
    s.beginPath(); s.moveTo(28*DPR,36*DPR); s.lineTo(28*DPR,46*DPR); s.stroke();
    s.beginPath(); s.arc(28*DPR,28*DPR,3*DPR,0,Math.PI*2);
    if(a>0.5){ s.fillStyle=LIME; s.fill(); }
    s.stroke();
    if(a>0.02){ s.globalAlpha=a; check(s,28*DPR,28*DPR,7*DPR,OLIVE); }
    s.restore();
    hs.push({id:'star',x:14*DPR,y:14*DPR,w:38*DPR,h:40*DPR});
    label(s,name,48*DPR,24*DPR,`600 ${11.5*DPR}px ${FONT}`,INK,1);
    label(s,addr,48*DPR,42*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    const bw=110*DPR, bh=26*DPR, bx=W-14*DPR-bw, by=(cssH/2)*DPR-bh/2;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle='rgba(255,255,255,0.35)'; s.fill();
    s.strokeStyle=INK; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    label(s,'Open in Maps',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,INK,1,'center');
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
          if(hitAt(hits.current,x,y)==='star') setStar(v=>!v);
        }}/>
    </div>
  );
}
