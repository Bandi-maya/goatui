// @ts-nocheck
// GOAT UI glass batch 16 (own code) - accordion, tabbed panels, tooltip+popover, stat card, timeline, kanban column, tag input, banner carousel.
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
function chevronPath(ctx:CanvasRenderingContext2D,x:number,y:number,s:number,dir:1|-1,rot=0){
  ctx.beginPath();
  if(rot===0){ ctx.moveTo(x-dir*s*0.35,y-s*0.7); ctx.lineTo(x+dir*s*0.45,y); ctx.lineTo(x-dir*s*0.35,y+s*0.7); }
  else { ctx.moveTo(x-s*0.7,y-dir*s*0.35); ctx.lineTo(x,y+dir*s*0.45); ctx.lineTo(x+s*0.7,y-dir*s*0.35); }
  ctx.stroke();
}

// ---------------------------------------------------------------- GlassAccordion
export function GlassAccordion({sections=[
  {title:'What is included in a session?',body:'Two hours on location, 40+ edited frames, and a private online gallery for selects and downloads.'},
  {title:'How long does editing take?',body:'Galleries are delivered within 5 business days. Rush delivery is available at checkout.'},
  {title:'Can clients download RAW files?',body:'RAW files stay in the studio archive. Clients receive high-resolution JPEG exports.'},
],maxWidth=340,ariaLabel='accordion'}:{
  sections?:{title:string;body:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [open,setOpen]=useState(0);
  const headH=44, bodyH=64;
  const cssH=12+sections.length*headH+bodyH+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef<{[k:string]:Spring}>({});
  sections.forEach((_,i)=>{ if(!st.current['s'+i]) st.current['s'+i]=new Spring(i===open?1:0); });
  useEffect(()=>{ sections.forEach((_,i)=>st.current['s'+i].set(i===open?1:0)); Spring.version++; },[open,sections]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    let y=8*DPR;
    sections.forEach((sec,i)=>{
      const k=st.current['s'+i].x;
      const hy=y+headH/2*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,y); ctx.lineTo(W-14*DPR,y); ctx.stroke(); ctx.restore(); }
      label(ctx,sec.title,16*DPR,hy,`${k>0.5?'600':'500'} 12px ${FONT}`,INK,1);
      // chevron rotates down when open
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.translate(W-24*DPR,hy); ctx.rotate(k*Math.PI/2);
      chevronPath(ctx,0,0,4.5*DPR,1); ctx.restore();
      y+=headH*DPR;
      const bh=bodyH*k*DPR;
      if(bh>4){
        ctx.save(); ctx.beginPath(); ctx.rect(0,y,W,bh); ctx.clip();
        ctx.font=`400 11px ${FONT}`;
        // wrap body into up to 3 lines
        const words=sec.body.split(' '); const lines:string[]=[]; let cur='';
        for(const w of words){ if(ctx.measureText(cur+' '+w).width<(cssW-32)*DPR) cur=(cur?cur+' ':'')+w; else { lines.push(cur); cur=w; } }
        lines.push(cur);
        lines.slice(0,3).forEach((ln,li)=>label(ctx,ln,16*DPR,y+16*DPR+li*15*DPR,`400 11px ${FONT}`,MUT,Math.min(1,k*1.6)));
        ctx.restore();
      }
      y+=bh;
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="region" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        let acc=8;
        for(let i=0;i<sections.length;i++){
          const k=st.current['s'+i].x;
          if(y>=acc&&y<acc+headH){ setOpen(open===i?-1:i); return; }
          acc+=headH+bodyH*k;
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTabPanels
export function GlassTabPanels({tabs=[{t:'Details',body:'Lakeside golden hour session. 128 frames kept, 34 edited, delivered in a private gallery.'},{t:'Deliverables',body:'40 high-resolution JPEG exports, print release, and one 8x10 linen print.'},{t:'Contract',body:'Signed agreement on file. Second shooter and overtime clauses apply.'}],maxWidth=340,ariaLabel='tab panels'}:{
  tabs?:{t:string;body:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [cur,setCur]=useState(0);
  const cssH=40+88, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({pill:new Spring(0)});
  useEffect(()=>{ st.current.pill.set(cur); Spring.version++; },[cur]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const seg=(cssW-16)/tabs.length;
    // sliding pill
    const px=(8+st.current.pill.x*seg)*DPR;
    ctx.save(); ctx.fillStyle=LIME;
    roundRectPath(ctx,px,6*DPR,seg*DPR,28*DPR,9*DPR); ctx.fill(); ctx.restore();
    tabs.forEach((tb,i)=>{
      label(ctx,tb.t,(8+i*seg+seg/2)*DPR,20*DPR,`${i===cur?'600':'500'} 11.5px ${FONT}`,i===cur?OLIVE:MUT,1,'center');
    });
    // body panel
    ctx.font=`400 11.5px ${FONT}`;
    const words=tabs[cur].body.split(' '); const lines:string[]=[]; let curL='';
    for(const w of words){ if(ctx.measureText(curL+' '+w).width<(cssW-36)*DPR) curL=(curL?curL+' ':'')+w; else { lines.push(curL); curL=w; } }
    lines.push(curL);
    lines.slice(0,4).forEach((ln,li)=>label(ctx,ln,18*DPR,(52+li*17)*DPR,`400 11.5px ${FONT}`,INK,0.92));
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="tablist" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y<40){
          const seg=(cssW-16)/tabs.length;
          const i=Math.max(0,Math.min(tabs.length-1,Math.floor((x-8)/seg)));
          if(i!==cur) setCur(i);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassInfoTip (hover tooltip + click popover on one info dot)
export function GlassInfoTip({tip='Turnaround is 5 business days.',title='Delivery window',body='Rush delivery (48h) can be added at checkout for a flat fee.',maxWidth=300,ariaLabel='info tip'}:{
  tip?:string; title?:string; body?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=150, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(false);
  const [pop,setPop]=useState(false);
  const st=useRef({tip:new Spring(0),pop:new Spring(0)});
  useEffect(()=>{ st.current.tip.set(hov&&!pop?1:0); st.current.pop.set(pop?1:0); Spring.version++; },[hov,pop]);
  const dotX=26, dotY=34;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    // anchor row
    surf.glass4({sdf:sdfRR((cssW/2)*DPR,34*DPR,(cssW/2-3)*DPR,20*DPR,10*DPR),x0:0,y0:14*DPR,x1:W,y1:54*DPR,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    const tk=st.current.tip.x;
    if(tk>0.02){
      const tw2=(ctx0=>ctx0.measureText(tip).width/DPR+24)(cv.getContext('2d')!);
      surf.glass4({sdf:sdfRR((dotX+10+tw2/2)*DPR,10*DPR,tw2/2*DPR,(14*tk)*DPR,7*DPR),
        x0:(dotX+10)*DPR,y0:(10-14*tk)*DPR,x1:(dotX+10+tw2)*DPR,y1:(10+14*tk)*DPR,
        et:8*DPR,...CAP,...CAP_STRIP,tintMix:0.14});
    }
    const pk=st.current.pop.x;
    if(pk>0.02){
      const pw=cssW-40, ph2=78;
      surf.glass4({sdf:sdfRR((20+pw/2)*DPR,(66+ph2/2)*DPR,pw/2*DPR,(ph2/2*pk)*DPR,10*DPR),
        x0:20*DPR,y0:66*DPR,x1:(20+pw)*DPR,y1:(66+ph2)*DPR,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.13});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Delivery',52*DPR,34*DPR,`500 12px ${FONT}`,INK,1);
    // info dot
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR;
    ctx.beginPath(); ctx.arc(dotX*DPR,dotY*DPR,9*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
    label(ctx,'i',dotX*DPR,dotY*DPR+0.5*DPR,`600 11px ${FONT}`,MUT,1,'center');
    if(tk>0.4){
      label(ctx,tip,(dotX+22)*DPR,10*DPR,`500 10px ${FONT}`,INK,tk,'center');
    }
    if(pk>0.5){
      label(ctx,title,32*DPR,84*DPR,`600 11.5px ${FONT}`,INK,1);
      ctx.font=`400 10.5px ${FONT}`;
      const words=body.split(' '); let l1='',l2='';
      for(const w of words){ if(ctx.measureText(l1+' '+w).width<(cssW-84)*DPR) l1=(l1?l1+' ':'')+w; else l2=(l2?l2+' ':'')+w; }
      label(ctx,l1,32*DPR,102*DPR,`400 10.5px ${FONT}`,MUT,1);
      if(l2) label(ctx,l2,32*DPR,116*DPR,`400 10.5px ${FONT}`,MUT,1);
      label(ctx,'Dismiss',32*DPR,132*DPR,`600 10px ${FONT}`,OLIVE,1);
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const nh=Math.hypot(x-dotX,y-dotY)<16;
        if(nh!==hov) setHov(nh);
      }}
      onPointerLeave={()=>setHov(false)}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(Math.hypot(x-dotX,y-dotY)<16){ setPop(v=>!v); return; }
        if(pop&&y>120&&y<142&&x<100){ setPop(false); return; }
        if(pop) setPop(false);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassStatCard
export function GlassStatCard({label:fl='Gallery views',value='1,248',delta='+12.4%',up=true,spark=[22,30,26,38,34,46,44,58],maxWidth=240,ariaLabel='stat'}:{
  label?:string; value?:string; delta?:string; up?:boolean; spark?:number[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,200);
  const cssH=118, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({rise:new Spring(0)});
  useEffect(()=>{ st.current.rise.set(1); Spring.version++; },[]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,16*DPR,22*DPR,`500 10.5px ${FONT}`,MUT,0.95);
    label(ctx,value,16*DPR,46*DPR,`600 22px ${FONT}`,INK,1);
    // delta chip
    ctx.font=`600 9.5px ${FONT}`;
    const dw=ctx.measureText(delta).width/DPR+18;
    ctx.save(); ctx.fillStyle=up?'rgba(56,189,248,0.14)':'rgba(138,90,30,0.14)';
    roundRectPath(ctx,16*DPR,62*DPR,dw*DPR,17*DPR,8.5*DPR); ctx.fill(); ctx.restore();
    label(ctx,delta,16*DPR+dw/2*DPR,70.5*DPR,`600 9.5px ${FONT}`,up?OLIVE:AMBER,1,'center');
    // sparkline
    const sx0=16*DPR, sx1=W-16*DPR, sy0=108*DPR, sy1=86*DPR;
    const mx=Math.max(...spark), mn=Math.min(...spark);
    const rise=st.current.rise.x;
    ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.8*DPR; ctx.lineJoin='round'; ctx.lineCap='round';
    ctx.beginPath();
    spark.forEach((v,i)=>{
      const x=sx0+(sx1-sx0)*i/(spark.length-1);
      const y=sy0-(sy0-sy1)*((v-mn)/(mx-mn||1))*rise;
      i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
    });
    ctx.stroke(); ctx.restore();
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="img" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTimeline
export function GlassTimeline({steps=[{t:'Booked',d:'Sep 12',done:true},{t:'Session',d:'Oct 03',done:true},{t:'Editing',d:'In progress',done:false},{t:'Delivery',d:'Nov 30',done:false}],maxWidth=340,ariaLabel='timeline'}:{
  steps?:{t:string;d:string;done:boolean}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const rowH=46, cssH=16+steps.length*rowH, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const lx=30*DPR;
    // connector
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.35)'; ctx.lineWidth=1.6*DPR;
    ctx.beginPath(); ctx.moveTo(lx,24*DPR); ctx.lineTo(lx,(8+steps.length*rowH-14)*DPR); ctx.stroke(); ctx.restore();
    steps.forEach((sp,i)=>{
      const cy=(16+i*rowH+rowH/2)*DPR;
      if(sp.done){
        ctx.save(); ctx.fillStyle=OLIVE;
        ctx.beginPath(); ctx.arc(lx,cy,7*DPR,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle=WHITE; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
        ctx.beginPath(); ctx.moveTo(lx-3*DPR,cy); ctx.lineTo(lx-0.8*DPR,cy+2.6*DPR); ctx.lineTo(lx+3.4*DPR,cy-2.4*DPR); ctx.stroke(); ctx.restore();
      } else {
        ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR;
        ctx.beginPath(); ctx.arc(lx,cy,6*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      }
      label(ctx,sp.t,(lx+18*DPR),cy-7*DPR,`${sp.done?'600':'500'} 11.5px ${FONT}`,sp.done?INK:MUT,1);
      label(ctx,sp.d,(lx+18*DPR),cy+8*DPR,`400 9.5px ${FONT}`,MUT,0.9);
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassKanbanColumn
export function GlassKanbanColumn({title='Editing',cards=[{t:'Lakeside selects',tag:'Due Fri'},{t:'Studio batch 12',tag:'Retouch'},{t:'Engagement mini',tag:'Cull'}],maxWidth=260,onOpen,ariaLabel='kanban column'}:{
  title?:string; cards?:{t:string;tag:string}[]; maxWidth?:number; onOpen?:(i:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cardH=56, cssH=46+cards.length*(cardH+10)+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(-1);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,title,16*DPR,24*DPR,`600 12px ${FONT}`,INK,1);
    // count chip
    ctx.font=`600 9.5px ${FONT}`;
    const ct=String(cards.length), cw=ctx.measureText(ct).width/DPR+12;
    ctx.save(); ctx.fillStyle='rgba(232,238,246,0.22)';
    roundRectPath(ctx,W-16*DPR-cw*DPR,15*DPR,cw*DPR,17*DPR,8.5*DPR); ctx.fill(); ctx.restore();
    label(ctx,ct,W-16*DPR-cw/2*DPR,23.5*DPR,`600 9.5px ${FONT}`,MUT,1,'center');
    cards.forEach((c,i)=>{
      const y=(46+i*(cardH+10))*DPR;
      ctx.save(); ctx.fillStyle=i===hov?'rgba(246,247,248,0.85)':'rgba(246,247,248,0.6)';
      roundRectPath(ctx,10*DPR,y,(cssW-20)*DPR,cardH*DPR,8*DPR); ctx.fill();
      ctx.strokeStyle='rgba(60,60,60,0.10)'; ctx.lineWidth=1*DPR;
      roundRectPath(ctx,10.5*DPR,y+0.5*DPR,(cssW-21)*DPR,(cardH-1)*DPR,7.5*DPR); ctx.stroke(); ctx.restore();
      label(ctx,c.t,22*DPR,y+20*DPR,`600 11px ${FONT}`,INK,1);
      // tag chip
      ctx.font=`500 9px ${FONT}`;
      const tw=ctx.measureText(c.tag).width/DPR+14;
      ctx.save(); ctx.fillStyle='rgba(56,189,248,0.12)';
      roundRectPath(ctx,22*DPR,y+32*DPR,tw*DPR,15*DPR,7.5*DPR); ctx.fill(); ctx.restore();
      label(ctx,c.tag,22*DPR+tw/2*DPR,y+39.5*DPR,`500 9px ${FONT}`,OLIVE,1,'center');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        const i=Math.floor((y-46)/(cardH+10));
        const ni=i>=0&&i<cards.length&&(y-46-i*(cardH+10))<=cardH?i:-1;
        if(ni!==hov){ setHov(ni); Spring.version++; }
      }}
      onPointerLeave={()=>{ setHov(-1); Spring.version++; }}
      onPointerDown={()=>{ if(hov>=0) onOpen?.(hov); }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTagInput
export function GlassTagInput({label:fl='Tags',initial=['lakeside','golden hour'],suggestions=['portrait','editorial','film'],maxWidth=320,onChange,ariaLabel='tag input'}:{
  label?:string; initial?:string[]; suggestions?:string[]; maxWidth?:number; onChange?:(tags:string[])=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [tags,setTags]=useState(initial);
  const [q,setQ]=useState('');
  const cssH=82, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  const sug=q?suggestions.filter(s2=>s2.toLowerCase().includes(q.toLowerCase())&&!tags.includes(s2)):[];
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,12*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,14*DPR,18*DPR,`500 10px ${FONT}`,MUT,0.9);
    let x=14*DPR; const y=32*DPR;
    ctx.font=`500 10.5px ${FONT}`;
    tags.forEach((t,i)=>{
      const tw=ctx.measureText(t).width+26*DPR;
      ctx.save(); ctx.fillStyle='rgba(56,189,248,0.12)';
      roundRectPath(ctx,x,y,tw,22*DPR,11*DPR); ctx.fill(); ctx.restore();
      label(ctx,t,x+11*DPR,y+11*DPR,`500 10.5px ${FONT}`,OLIVE,1);
      // remove x
      ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.2*DPR; ctx.lineCap='round'; ctx.globalAlpha=0.8;
      const xx=x+tw-11*DPR;
      ctx.beginPath(); ctx.moveTo(xx-2.6*DPR,y+8.4*DPR); ctx.lineTo(xx+2.6*DPR,y+13.6*DPR);
      ctx.moveTo(xx+2.6*DPR,y+8.4*DPR); ctx.lineTo(xx-2.6*DPR,y+13.6*DPR); ctx.stroke(); ctx.restore();
      x+=tw+8*DPR;
    });
    label(ctx,q|| (tags.length?'':'Add tags…'),x+2*DPR,y+11*DPR,`400 11px ${FONT}`,q?INK:MUT,1);
    if(sug.length){
      label(ctx,'Suggestions: '+sug.join('  ·  '),14*DPR,68*DPR,`400 9.5px ${FONT}`,MUT,0.9);
    } else {
      label(ctx,'Enter adds a tag, x removes',14*DPR,68*DPR,`400 9.5px ${FONT}`,MUT,0.75);
    }
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        e.preventDefault();
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y>=32&&y<=54){
          // hit-test a tag's x
          const ctx=cvRef.current!.getContext('2d')!;
          ctx.font=`500 10.5px ${FONT}`;
          let tx=14;
          for(let i=0;i<tags.length;i++){
            const tw=ctx.measureText(tags[i]).width/DPR+26;
            if(x>=tx+tw-16&&x<=tx+tw){ const nt=tags.filter((_,k)=>k!==i); setTags(nt); onChange?.(nt); Spring.version++; return; }
            tx+=tw+8;
          }
        }
        hiddenRef.current?.focus();
      }}/>
    <input ref={hiddenRef} type="text" aria-label={ariaLabel} value={q}
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onChange={(e)=>{ setQ(e.target.value); Spring.version++; }}
      onKeyDown={(e)=>{
        if(e.key==='Enter'&&q.trim()){ const nt=[...tags,q.trim()]; setTags(nt); setQ(''); onChange?.(nt); Spring.version++; }
        if(e.key==='Backspace'&&!q&&tags.length){ const nt=tags.slice(0,-1); setTags(nt); onChange?.(nt); Spring.version++; }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassBannerCarousel
export function GlassBannerCarousel({banners=[{t:'Weekend slots open',s:'Two golden-hour sessions left in December'},{t:'Print sale',s:'20% off linen albums through Sunday'},{t:'Referral credit',s:'Earn $50 for every booked referral'}],interval=0,onOpen,maxWidth=340,ariaLabel='announcements'}:{
  banners?:{t:string;s:string}[]; interval?:number; onOpen?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [cur,setCur]=useState(0);
  const cssH=76, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({slide:new Spring(0)});
  useEffect(()=>{ st.current.slide.set(cur); Spring.version++; },[cur]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // sliding text: current settles from right
    const k=st.current.slide.x;
    const off=(cur-k)*40*DPR;
    ctx.save(); ctx.beginPath(); ctx.rect(14*DPR,0,W-90*DPR,H); ctx.clip();
    label(ctx,banners[cur].t,16*DPR+off,26*DPR,`600 12.5px ${FONT}`,INK,1);
    label(ctx,banners[cur].s,16*DPR+off,46*DPR,`400 10.5px ${FONT}`,MUT,1);
    ctx.restore();
    // dots
    banners.forEach((_,i)=>{
      ctx.save(); ctx.fillStyle=i===cur?OLIVE:'rgba(232,238,246,0.35)';
      ctx.beginPath(); ctx.arc((cssW-20-(banners.length-1-i)*14)*DPR,62*DPR,(i===cur?3.4:2.6)*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    });
    // prev/next chevrons
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.5*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    chevronPath(ctx,(cssW-30)*DPR,26*DPR,4*DPR,-1);
    chevronPath(ctx,(cssW-14)*DPR,26*DPR,4*DPR,1); ctx.restore();
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="region" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y<44&&x>cssW-40){ setCur((cur+1)%banners.length); return; }
        if(y<44&&x>cssW-56){ setCur((cur-1+banners.length)%banners.length); return; }
        onOpen?.(cur);
      }}/>
  </div>;
}
