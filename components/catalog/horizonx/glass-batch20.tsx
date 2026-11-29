// @ts-nocheck
// GOAT UI glass batch 20 (own code) - invoice row, contract signature card, availability strip, gift card, session chips, order totals, print size selector, watermark toggle.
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
function pill(c:CanvasRenderingContext2D,cx:number,cy:number,text:string,font:string,fg:string,bg:string,stroke?:string){
  c.save(); c.font=font;
  const tw=c.measureText(text).width, pw=tw+22*DPR, ph=24*DPR;
  roundRectPath(c,cx-pw/2,cy-ph/2,pw,ph,ph/2);
  c.fillStyle=bg; c.fill();
  if(stroke){ c.strokeStyle=stroke; c.lineWidth=1.2*DPR; c.stroke(); }
  c.fillStyle=fg; c.textAlign='center'; c.textBaseline='middle'; c.fillText(text,cx,cy+0.5*DPR);
  c.restore();
  return pw;
}
type Hit={id:string;x:number;y:number;w:number;h:number};
function hitAt(hits:Hit[],x:number,y:number){
  for(const h of hits) if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h) return h.id;
  return null;
}

// ---------------------------------------------------------------- GlassInvoiceRow
export function GlassInvoiceRow({inv='INV-0042',client='Elena & James - wedding',amount='$2,400',initial='due',maxWidth=340,ariaLabel='invoice row'}:{
  inv?:string; client?:string; amount?:string; initial?:'due'|'paid'; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [paid,setPaid]=useState(initial==='paid');
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({paid:new Spring(initial==='paid'?1:0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.paid.set(paid?1:0); Spring.version++; },[paid]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const p=st.current.paid.x;
    const hs:Hit[]=[];
    label(s,inv,16*DPR,24*DPR,`500 ${12*DPR}px ${FONT}`,INK,1);
    label(s,client,16*DPR,44*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    label(s,amount,W-16*DPR,22*DPR,`600 ${13*DPR}px ${FONT}`,INK,1,'right');
    const ptxt=p>0.5?'Paid':'Due';
    const pw=(s.measureText(ptxt).width/ DPR+22)*DPR;
    const pcx=W-16*DPR-pw/2, pcy=45*DPR;
    pill(s,pcx,pcy,ptxt,`600 ${10.5*DPR}px ${FONT}`,p>0.5?'#f2f5ea':'#fff',
      p>0.5?OLIVE:`rgba(138,90,30,${0.10+0.10*(1-p)})`,p>0.5?undefined:AMBER);
    hs.push({id:'pill',x:pcx-pw/2,y:pcy-13*DPR,w:pw,h:26*DPR});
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
          if(hitAt(hits.current,x,y)==='pill') setPaid(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassContractCard
export function GlassContractCard({title='Wedding contract',sub='Elena & James · Dec 12, 2026',maxWidth=300,ariaLabel='contract status'}:{
  title?:string; sub?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [studio,setStudio]=useState(false);
  const cssH=146, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({a:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.a.set(studio?1:0); Spring.version++; },[studio]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const a=st.current.a.x;
    const hs:Hit[]=[];
    label(s,title,16*DPR,22*DPR,`600 ${12.5*DPR}px ${FONT}`,INK,1);
    label(s,sub,16*DPR,40*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.95);
    label(s,studio?'1 of 2 signed':'0 of 2 signed',W-16*DPR,22*DPR,`600 ${10*DPR}px ${FONT}`,studio?OLIVE:MUT,1,'right');
    // signer rows
    const rows:[string,boolean,number][]=[['Studio',studio,a],['Client',false,0]];
    rows.forEach(([nm,done,pr],i)=>{
      const y=62*DPR+i*28*DPR;
      s.save();
      s.strokeStyle=done?OLIVE:MUT; s.lineWidth=1.4*DPR;
      roundRectPath(s,16*DPR,y-8*DPR,16*DPR,16*DPR,4*DPR); s.stroke();
      if(done||pr>0.02){ s.globalAlpha=Math.max(pr,done?1:0); check(s,24*DPR,y,9*DPR,OLIVE); }
      s.restore();
      label(s,nm,40*DPR,y,`500 ${11*DPR}px ${FONT}`,done?MUT:INK,1);
      label(s,done?'Signed':'Pending',W-16*DPR,y,`500 ${10*DPR}px ${FONT}`,done?OLIVE:MUT,0.95,'right');
    });
    if(!studio){
      const bw=120*DPR, bh=26*DPR, bx=W-16*DPR-bw, by=H-36*DPR;
      s.save();
      roundRectPath(s,bx,by,bw,bh,bh/2); s.fillStyle=LIME; s.fill();
      s.restore();
      label(s,'Sign as studio',bx+bw/2,by+bh/2+0.5*DPR,`600 ${10.5*DPR}px ${FONT}`,INK,1,'center');
      hs.push({id:'sign',x:bx,y:by,w:bw,h:bh});
    }else{
      label(s,'Awaiting client signature',W-16*DPR,H-23*DPR,`500 ${10*DPR}px ${FONT}`,MUT,0.9,'right');
    }
    hits.current=hs;
    const ctx=cv.getContext('2d')!;
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(surf.sc,0,0);
  });
  return (
    <div ref={wrapRef} role="button" aria-label={ariaLabel} style={{maxWidth}}>
      <canvas ref={cvRef}
        style={{width:cssW,height:cssH,display:'block',cursor:studio?'default':'pointer',touchAction:'manipulation'}}
        onPointerDown={(e)=>{
          const rc=cvRef.current!.getBoundingClientRect();
          const x=(e.clientX-rc.left)*DPR, y=(e.clientY-rc.top)*DPR;
          if(hitAt(hits.current,x,y)==='sign') setStudio(true);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassAvailabilityStrip
export function GlassAvailabilityStrip({week='Week of Dec 7',maxWidth=340,ariaLabel='availability picker'}:{
  week?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const booked=useRef(new Set(['0-0','1-1','2-0','3-2','4-1','5-0','5-1','5-2','6-0','6-1']));
  const [sel,setSel]=useState<string|null>(null);
  const cssH=136, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({s:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.s.set(sel?1:0); Spring.version++; },[sel]);
  const days=['M','T','W','T','F','S','S'], slots=['AM','PM','EVE'];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const hs:Hit[]=[];
    label(s,week,16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    const gx=44*DPR, gw=(W-gx-14*DPR)/7, gy=30*DPR, ch=20*DPR, gap=6*DPR;
    days.forEach((d,i)=>label(s,d,gx+i*gw+gw/2,gy,`600 ${9.5*DPR}px ${FONT}`,MUT,1,'center'));
    slots.forEach((sl,r)=>{
      label(s,sl,14*DPR,gy+14*DPR+r*(ch+gap)+ch/2,`500 ${8*DPR}px ${FONT}`,MUT,0.9);
      for(let i=0;i<7;i++){
        const key=i+'-'+r, bx=gx+i*gw+2*DPR, by=gy+14*DPR+r*(ch+gap), bw=gw-4*DPR;
        const isB=booked.current.has(key), isS=sel===key;
        s.save();
        roundRectPath(s,bx,by,bw,ch,5*DPR);
        if(isS){ s.fillStyle=LIME; s.fill(); s.strokeStyle=OLIVE; s.lineWidth=1.6*DPR; s.stroke(); }
        else if(isB){ s.fillStyle='rgba(56,189,248,0.55)'; s.fill(); }
        else{ s.fillStyle='rgba(255,255,255,0.35)'; s.fill(); s.strokeStyle='rgba(232,238,246,0.5)'; s.lineWidth=1*DPR; s.stroke(); }
        s.restore();
        if(!isB) hs.push({id:key,x:bx,y:by,w:bw,h:ch});
      }
    });
    label(s,sel?'Selected · '+sel.replace('-',', slot '):'Tap an open slot',16*DPR,H-12*DPR,`500 ${9.5*DPR}px ${FONT}`,sel?OLIVE:MUT,0.95);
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
          if(id) setSel(v=>v===id?null:id);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassGiftCard
export function GlassGiftCard({balance='$150.00',code='GIFT-7K2Q',maxWidth=300,ariaLabel='gift card'}:{
  balance?:string; code?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [applied,setApplied]=useState(false);
  const cssH=116, W=cssW*DPR, H=cssH*DPR;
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
    label(s,'Gift card',16*DPR,20*DPR,`500 ${10.5*DPR}px ${FONT}`,MUT,0.95);
    const bf=`600 ${20*DPR}px ${FONT}`;
    label(s,balance,16*DPR,46*DPR,bf,INK,1-0.7*a);
    if(a>0.02){
      s.save(); s.font=bf;
      const tw=s.measureText(balance).width; s.restore();
      s.save();
      s.globalAlpha=a; s.strokeStyle=OLIVE; s.lineWidth=1.6*DPR;
      s.beginPath(); s.moveTo(14*DPR,46*DPR); s.lineTo(18*DPR+tw,46*DPR); s.stroke();
      s.restore();
      label(s,'Applied to booking',26*DPR+tw,46*DPR,`600 ${12*DPR}px ${FONT}`,OLIVE,a);
    }
    // code plate
    s.save();
    s.setLineDash([5*DPR,4*DPR]); s.strokeStyle=MUT; s.lineWidth=1.2*DPR;
    roundRectPath(s,16*DPR,66*DPR,110*DPR,30*DPR,8*DPR); s.stroke();
    s.restore();
    label(s,code,71*DPR,81*DPR,`600 ${11*DPR}px ${FONT}`,INK,1,'center');
    const bw=86*DPR, bh=30*DPR, bx=W-16*DPR-bw, by=66*DPR;
    s.save();
    roundRectPath(s,bx,by,bw,bh,bh/2);
    s.fillStyle=a>0.5?OLIVE:LIME; s.fill();
    s.restore();
    label(s,a>0.5?'Applied':'Apply',bx+bw/2,by+bh/2+0.5*DPR,`600 ${11*DPR}px ${FONT}`,a>0.5?'#f2f5ea':INK,1,'center');
    hs.push({id:'apply',x:bx,y:by,w:bw,h:bh});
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

// ---------------------------------------------------------------- GlassSessionChips
export function GlassSessionChips({options=['Wedding','Portrait','Family','Editorial'],initial=1,onPick,maxWidth=320,ariaLabel='session type'}:{
  options?:string[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [sel,setSel]=useState(initial);
  const cssH=60, W=cssW*DPR, H=cssH*DPR;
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
    const f=`600 ${10.5*DPR}px ${FONT}`;
    s.font=f;
    let x=14*DPR; const cy=cssH/2*DPR, gap=8*DPR;
    options.forEach((op,i)=>{
      const tw=s.measureText(op).width, pw=tw+24*DPR, ph=26*DPR;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,x,cy-ph/2,pw,ph,ph/2);
      if(on>0.02){ s.globalAlpha=on; s.fillStyle=LIME; s.fill(); s.globalAlpha=1; }
      s.strokeStyle=on>0.5?OLIVE:'rgba(232,238,246,0.55)'; s.lineWidth=1.2*DPR; s.stroke();
      s.restore();
      label(s,op,x+pw/2,cy+0.5*DPR,f,INK,0.55+0.45*on,'center');
      hs.push({id:String(i),x,y:cy-ph/2,w:pw,h:ph});
      x+=pw+gap;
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

// ---------------------------------------------------------------- GlassOrderTotals
export function GlassOrderTotals({subtotal=450,taxRate=0.08,maxWidth=280,ariaLabel='order totals'}:{
  subtotal?:number; taxRate?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const [promo,setPromo]=useState(false);
  const cssH=150, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({p:new Spring(0)});
  const hits=useRef<Hit[]>([]);
  useEffect(()=>{ st.current.p.set(promo?1:0); Spring.version++; },[promo]);
  const fmt=(n:number)=>'$'+n.toFixed(2);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,10*DPR);
    const s=surf.s;
    const p=st.current.p.x;
    const hs:Hit[]=[];
    // promo checkbox
    const bx=16*DPR, by=24*DPR;
    s.save();
    s.strokeStyle=p>0.5?OLIVE:MUT; s.lineWidth=1.4*DPR;
    roundRectPath(s,bx,by-8*DPR,16*DPR,16*DPR,4*DPR); s.stroke();
    if(p>0.02){ s.globalAlpha=p; check(s,bx+8*DPR,by,9*DPR,OLIVE); }
    s.restore();
    label(s,'Apply 10% promo',40*DPR,by,`500 ${11*DPR}px ${FONT}`,INK,1);
    hs.push({id:'promo',x:bx-4*DPR,y:by-13*DPR,w:180*DPR,h:26*DPR});
    const disc=subtotal*0.10*p;
    const taxed=(subtotal-disc)*taxRate;
    const rows:[string,string,boolean][]=[
      ['Subtotal',fmt(subtotal),false],
      ['Promo 10%','-'+fmt(disc),true],
      ['Tax 8%',fmt(taxed),false],
    ];
    let y=52*DPR;
    rows.forEach(([k,v,isP])=>{
      const al=isP?p:1;
      if(al>0.02){
        label(s,k,16*DPR,y,`500 ${11*DPR}px ${FONT}`,isP?OLIVE:MUT,al);
        label(s,v,W-16*DPR,y,`500 ${11*DPR}px ${FONT}`,isP?OLIVE:INK,al,'right');
        y+=20*DPR;
      }
    });
    if(p<0.98) y+=(1-p)*0; // rows shift naturally
    s.save();
    s.strokeStyle='rgba(232,238,246,0.4)'; s.lineWidth=1*DPR;
    s.beginPath(); s.moveTo(16*DPR,y); s.lineTo(W-16*DPR,y); s.stroke();
    s.restore();
    label(s,'Total',16*DPR,y+18*DPR,`600 ${12.5*DPR}px ${FONT}`,INK,1);
    label(s,fmt(subtotal-disc+taxed),W-16*DPR,y+18*DPR,`600 ${14*DPR}px ${FONT}`,INK,1,'right');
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
          if(hitAt(hits.current,x,y)==='promo') setPromo(v=>!v);
        }}/>
    </div>
  );
}

// ---------------------------------------------------------------- GlassPrintSizeSelector
export function GlassPrintSizeSelector({sizes=['8 × 10','11 × 14','16 × 20','24 × 36'],ratios=[0.8,0.786,0.8,0.667],initial=2,onPick,maxWidth=320,ariaLabel='print size'}:{
  sizes?:string[]; ratios?:number[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(initial);
  const cssH=124, W=cssW*DPR, H=cssH*DPR;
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
    label(s,'Print size',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    const n=sizes.length, cw=(W-28*DPR)/n, top=32*DPR, maxH=52*DPR;
    sizes.forEach((sz,i)=>{
      const r=ratios[i]||0.75;
      const fh=maxH*(0.75+0.25*r), fw=fh*r;
      const cx=14*DPR+cw*i+cw/2, fx=cx-fw/2, fy=top+(maxH-fh)/2;
      const on=Math.max(0,Math.min(1,1-Math.abs(st.current.s.x-i)));
      s.save();
      roundRectPath(s,fx,fy,fw,fh,2*DPR);
      if(on>0.02){ s.globalAlpha=0.25*on; s.fillStyle=LIME; s.fill(); s.globalAlpha=1; }
      s.strokeStyle=on>0.5?OLIVE:MUT; s.lineWidth=(1.2+1.2*on)*DPR; s.stroke();
      s.restore();
      label(s,sz,cx,top+maxH+14*DPR,`${on>0.5?600:500} ${9.5*DPR}px ${FONT}`,on>0.5?OLIVE:MUT,1,'center');
      hs.push({id:String(i),x:14*DPR+cw*i,y:top-6*DPR,w:cw,h:maxH+26*DPR});
    });
    label(s,sizes[sel]+' in · ready to order',16*DPR,H-12*DPR,`500 ${9.5*DPR}px ${FONT}`,MUT,0.95);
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

// ---------------------------------------------------------------- GlassWatermarkToggle
export function GlassWatermarkToggle({options=['None','Text','Logo'],initial=1,onPick,maxWidth=300,ariaLabel='watermark style'}:{
  options?:string[]; initial?:number; onPick?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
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
    label(s,'Watermark',16*DPR,18*DPR,`600 ${11*DPR}px ${FONT}`,INK,1);
    // segmented control
    const n=options.length, sx=14*DPR, sw=(W-28*DPR)/n, sy=30*DPR, sh=26*DPR;
    const sxPos=sx+st.current.s.x*sw;
    s.save();
    roundRectPath(s,sxPos+2*DPR,sy+2*DPR,sw-4*DPR,sh-4*DPR,(sh-4*DPR)/2);
    s.fillStyle=LIME; s.fill();
    s.strokeStyle=OLIVE; s.lineWidth=1.2*DPR; s.stroke();
    s.restore();
    s.save();
    s.strokeStyle='rgba(232,238,246,0.4)'; s.lineWidth=1*DPR;
    roundRectPath(s,sx,sy,W-28*DPR,sh,sh/2); s.stroke();
    s.restore();
    options.forEach((op,i)=>{
      label(s,op,sx+i*sw+sw/2,sy+sh/2+0.5*DPR,`600 ${10*DPR}px ${FONT}`,INK,i===sel?1:0.6,'center');
      hs.push({id:String(i),x:sx+i*sw,y:sy,w:sw,h:sh});
    });
    // preview
    const py=74*DPR;
    if(sel===0) label(s,'No watermark on exports',16*DPR,py,`500 ${10*DPR}px ${FONT}`,MUT,0.9);
    else if(sel===1) label(s,'© Mara Studio',16*DPR,py,`600 ${13*DPR}px ${FONT}`,INK,0.4);
    else{
      s.save();
      s.beginPath(); s.arc(26*DPR,py,11*DPR,0,Math.PI*2);
      s.strokeStyle=INK; s.globalAlpha=0.4; s.lineWidth=1.6*DPR; s.stroke();
      s.restore();
      label(s,'MS',26*DPR,py+0.5*DPR,`600 ${9*DPR}px ${FONT}`,INK,0.4,'center');
      label(s,'Logo mark, bottom right',44*DPR,py,`500 ${10*DPR}px ${FONT}`,MUT,0.9);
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
