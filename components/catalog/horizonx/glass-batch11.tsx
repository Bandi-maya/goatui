// @ts-nocheck
// GOAT UI glass batch 11 (own code) - data table, sidebar nav, toolbar, carousel, calendar, gauge, chat thread, color picker.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
import {chevron} from './glass-tabs';

const DPR=2;
const INK='#f5f7fa';
const MUT='rgba(232,238,246,0.72)';
const OLIVE='#7dd3fc';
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

// ---------------------------------------------------------------- GlassTable
export function GlassTable({columns=['Name','Status','Size'],rows,maxWidth=340,ariaLabel='data table'}:{
  columns?:string[]; rows?:string[][]; maxWidth?:number; ariaLabel?:string;
}){
  const data=rows||[
    ['Lakeside 01','Edited','184 MB'],
    ['Lakeside 02','Editing','212 MB'],
    ['Studio A','Queued','96 MB'],
    ['Studio B','Edited','141 MB'],
  ];
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const headH=30, rowH=30;
  const cssH=headH+data.length*rowH+16, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:new Spring(0)});
  const [hovRow,setHovRow]=useState(-1);
  useEffect(()=>{ st.current.hov.set(hovRow>=0?1:0); },[hovRow]);
  const colX=[16*DPR,W*0.55,W-16*DPR]; // name, status, size(right)
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,st.current.hov.x);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // header
    columns.forEach((c,i)=>label(ctx,c,colX[i],headH*DPR/2+4*DPR,`600 10px ${FONT}`,MUT,1,i===2?'right':'left'));
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.35)'; ctx.lineWidth=1*DPR;
    ctx.beginPath(); ctx.moveTo(12*DPR,(headH+4)*DPR); ctx.lineTo(W-12*DPR,(headH+4)*DPR); ctx.stroke(); ctx.restore();
    data.forEach((r,ri)=>{
      const ry=(headH+8)*DPR+ri*rowH*DPR+rowH*DPR/2;
      if(ri===hovRow){
        ctx.save(); ctx.globalAlpha=0.55; ctx.fillStyle='rgba(125,211,252,0.35)';
        roundRectPath(ctx,8*DPR,ry-rowH*DPR/2+2*DPR,W-16*DPR,rowH*DPR-4*DPR,7*DPR); ctx.fill(); ctx.restore();
      }
      r.forEach((cell,ci)=>label(ctx,cell,colX[ci],ry,`${ci===0?'500':'400'} 11.5px ${FONT}`,ci===0?INK:(cell==='Edited'?OLIVE:MUT),1,ci===2?'right':'left'));
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="table" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}
      onPointerMove={(e)=>{
        const r=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-r.top;
        const ri=Math.floor((y-(headH+8))/rowH);
        setHovRow(ri>=0&&ri<data.length?ri:-1);
      }}
      onPointerLeave={()=>setHovRow(-1)}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSidebar
export function GlassSidebar({brand='GOAT',items=['Galleries','Favorites','Shared','Archive'],active=0,maxWidth=200,onSelect,ariaLabel='sidebar navigation'}:{
  brand?:string; items?:string[]; active?:number; maxWidth?:number; onSelect?:(i:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,160);
  const itemH=36, cssH=56+items.length*itemH+14, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [sel,setSel]=useState(active);
  const [hovI,setHovI]=useState(-1);
  const st=useRef({hov:new Spring(0)});
  useEffect(()=>{ st.current.hov.set(hovI>=0?1:0); },[hovI]);
  const itemAt=(y:number)=>{ const i=Math.floor((y-56)/itemH); return i>=0&&i<items.length?i:-1; };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,brand,18*DPR,30*DPR,`700 14px ${FONT}`,INK,1);
    items.forEach((it,i)=>{
      const iy=(56+i*itemH)*DPR+itemH*DPR/2;
      if(i===sel){
        ctx.save(); ctx.fillStyle='rgba(125,211,252,0.6)';
        roundRectPath(ctx,10*DPR,iy-itemH*DPR/2+3*DPR,W-20*DPR,itemH*DPR-6*DPR,8*DPR); ctx.fill(); ctx.restore();
        ctx.save(); ctx.fillStyle=OLIVE;
        roundRectPath(ctx,10*DPR,iy-itemH*DPR/2+3*DPR,3*DPR,itemH*DPR-6*DPR,1.5*DPR); ctx.fill(); ctx.restore();
      } else if(i===hovI){
        ctx.save(); ctx.globalAlpha=0.5; ctx.fillStyle='rgba(246,247,248,0.7)';
        roundRectPath(ctx,10*DPR,iy-itemH*DPR/2+3*DPR,W-20*DPR,itemH*DPR-6*DPR,8*DPR); ctx.fill(); ctx.restore();
      }
      ctx.save(); ctx.fillStyle=i===sel?OLIVE:MUT; ctx.beginPath();
      ctx.arc(24*DPR,iy,3*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      label(ctx,it,36*DPR,iy,`${i===sel?'600':'400'} 12px ${FONT}`,i===sel?OLIVE:INK,1);
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); setHovI(itemAt(e.clientY-r.top)); }}
      onPointerLeave={()=>setHovI(-1)}
      onPointerDown={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); const i=itemAt(e.clientY-r.top);
        if(i>=0){ setSel(i); onSelect?.(i); Spring.version++; } }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassToolbar
export function GlassToolbar({tools=['grid','crop','tune','share'],maxWidth=280,onTool,ariaLabel='toolbar'}:{
  tools?:string[]; maxWidth?:number; onTool?:(t:string)=>void; ariaLabel?:string;
}){
  const btn=36, gap=8, pad=8;
  const cssW=Math.min(maxWidth,pad*2+tools.length*btn+(tools.length-1)*gap);
  const cssH=btn+pad*2, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hovI,setHovI]=useState(-1);
  const [pressI,setPressI]=useState(-1);
  const st=useRef({hov:new Spring(0),press:new Spring(0)});
  useEffect(()=>{ st.current.hov.set(hovI>=0?1:0); },[hovI]);
  useEffect(()=>{ st.current.press.set(pressI>=0?1:0); },[pressI]);
  const idxAt=(x:number)=>{ const i=Math.floor((x-pad)/(btn+gap)); const lx=(x-pad)-i*(btn+gap); return i>=0&&i<tools.length&&lx<=btn?i:-1; };
  const glyph=(ctx:CanvasRenderingContext2D,name:string,cx:number,cy:number,col:string)=>{
    ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    const u=6*DPR;
    if(name==='grid'){ for(const dx of[-1,1]) for(const dy of[-1,1]) ctx.strokeRect(cx+dx*u*0.62-u*0.5,cy+dy*u*0.62-u*0.5,u,u); }
    else if(name==='crop'){ ctx.beginPath(); ctx.moveTo(cx-u,cy+u*0.4); ctx.lineTo(cx-u,cy+u); ctx.lineTo(cx+u*0.4,cy+u);
      ctx.moveTo(cx+u,cy-u*0.4); ctx.lineTo(cx+u,cy-u); ctx.lineTo(cx-u*0.4,cy-u); ctx.stroke(); }
    else if(name==='tune'){ for(const dy of[-0.7,0,0.7]){ ctx.beginPath(); ctx.moveTo(cx-u,cy+dy*u); ctx.lineTo(cx+u,cy+dy*u); ctx.stroke(); }
      for(const [dy,dx] of[[-0.7,0.35],[0,-0.4],[0.7,0.15]] as const){ ctx.beginPath(); ctx.arc(cx+dx*u,cy+dy*u,1.6*DPR,0,Math.PI*2); ctx.stroke(); } }
    else if(name==='share'){ ctx.beginPath(); ctx.arc(cx-u*0.6,cy+u*0.7,2*DPR,0,Math.PI*2); ctx.moveTo(cx+u*0.75,cy-u*0.7); ctx.arc(cx+u*0.6,cy-u*0.7,2*DPR,0,Math.PI*2);
      ctx.moveTo(cx-u*0.15,cy-u*0.35); ctx.arc(cx-u*0.3,cy-u*0.2,2*DPR,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx-u*0.6+1.5*DPR,cy+u*0.7-1.5*DPR); ctx.lineTo(cx-u*0.3+1*DPR,cy-u*0.2+1.4*DPR);
      ctx.moveTo(cx-u*0.3+1.5*DPR,cy-u*0.2-1*DPR); ctx.lineTo(cx+u*0.6-1.5*DPR,cy-u*0.7+1*DPR); ctx.stroke(); }
    ctx.restore();
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,H/2-3*DPR),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.04*st.current.hov.x});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    tools.forEach((t,i)=>{
      const bx=(pad+i*(btn+gap))*DPR, by=pad*DPR;
      if(i===hovI||i===pressI){
        const p=i===pressI?st.current.press.x:0;
        ctx.save(); ctx.globalAlpha=0.85; ctx.fillStyle=p>0.4?'rgba(125,211,252,0.6)':'rgba(246,247,248,0.75)';
        roundRectPath(ctx,bx,by,btn*DPR,btn*DPR,9*DPR); ctx.fill(); ctx.restore();
      }
      glyph(ctx,t,bx+btn*DPR/2,by+btn*DPR/2,i===pressI?OLIVE:MUT);
    });
  });
  return <canvas ref={cvRef} role="toolbar" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); setHovI(idxAt(e.clientX-r.left)); }}
    onPointerLeave={()=>{ setHovI(-1); setPressI(-1); }}
    onPointerDown={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); const i=idxAt(e.clientX-r.left);
      setPressI(i); if(i>=0){ onTool?.(tools[i]); Spring.version++; } }}
    onPointerUp={()=>setPressI(-1)}/>;
}

// ---------------------------------------------------------------- GlassCarousel
export function GlassCarousel({slides=['Lakeside','Studio','Golden hour'],maxWidth=320,ariaLabel='carousel'}:{
  slides?:string[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=170, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [idx,setIdx]=useState(0);
  const st=useRef({slide:new Spring(0),hov:new Spring(0)});
  const grad=(ctx:CanvasRenderingContext2D,i:number,x:number,y:number,w:number,h:number)=>{
    const stops:[[number,number,number],[number,number,number]][]=[
      [[176,196,214],[222,208,186]],[[206,196,188],[168,178,190]],[[214,200,172],[188,170,150]]];
    const [a,b]=stops[i%stops.length];
    const g=ctx.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,`rgb(${a[0]},${a[1]},${a[2]})`); g.addColorStop(1,`rgb(${b[0]},${b[1]},${b[2]})`);
    ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
  };
  useEffect(()=>{ st.current.slide.set(idx); Spring.version++; },[idx]);
  const hitBtn=(x:number,y:number)=>{
    if(y<cssH/2-18||y>cssH/2+18) return 0;
    if(x<44) return -1; if(x>cssW-44) return 1; return 0;
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,st.current.hov.x);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    // glass frame first
    ctx.drawImage(surf.sc,0,0);
    // photo area over the glass (clipped, slides horizontally)
    ctx.save(); roundRectPath(ctx,6*DPR,6*DPR,W-12*DPR,H-40*DPR,(R-3*DPR)); ctx.clip();
    ctx.globalAlpha=0.55;
    const cur=st.current.slide.x, i0=Math.max(0,Math.floor(cur)), frac=cur-i0;
    grad(ctx,i0,-frac*W,6*DPR,W,H-40*DPR);
    if(frac>0&&i0+1<slides.length) grad(ctx,i0+1,(1-frac)*W,6*DPR,W,H-40*DPR);
    ctx.globalAlpha=1;
    // slide caption with spec depth shadow
    ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=3*DPR; ctx.shadowOffsetY=1*DPR;
    label(ctx,slides[Math.round(Math.min(cur,slides.length-1))],W/2,(H-40*DPR)/2,`600 15px ${FONT}`,WHITE,1,'center');
    ctx.restore();
    // chevron buttons
    for(const dir of[-1,1]){
      const cx=dir<0?26*DPR:W-26*DPR, cy=(H-40*DPR)/2+2*DPR;
      ctx.save(); ctx.globalAlpha=0.9; ctx.fillStyle='rgba(246,247,248,0.85)';
      ctx.beginPath(); ctx.arc(cx,cy,14*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      chevron(ctx,cx+(dir<0?1:-1)*DPR,cy,5*DPR,dir<0?Math.PI:0,MUT,1);
    }
    // dots
    slides.forEach((_,i)=>{
      ctx.save(); ctx.fillStyle=i===idx?OLIVE:'rgba(232,238,246,0.45)';
      ctx.beginPath(); ctx.arc(W/2+(i-(slides.length-1)/2)*14*DPR,H-18*DPR,(i===idx?3.4:2.6)*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="region" aria-roledescription="carousel" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>st.current.hov.set(1)} onPointerLeave={()=>st.current.hov.set(0)}
      onPointerDown={(e)=>{
        const r=cvRef.current!.getBoundingClientRect();
        const d=hitBtn(e.clientX-r.left,e.clientY-r.top);
        if(d) setIdx((i)=>(i+d+slides.length)%slides.length);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassCalendar
export function GlassCalendar({month='June 2026',firstWeekday=1,days=30,selected=14,today=28,maxWidth=300,onSelect,ariaLabel='calendar'}:{
  month?:string; firstWeekday?:number; days?:number; selected?:number; today?:number; maxWidth?:number; onSelect?:(d:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,250);
  const cssH=248, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [sel,setSel]=useState(selected);
  const [hovD,setHovD]=useState(-1);
  const cellW=(cssW-24)/7, cellH=26;
  const dayAt=(x:number,y:number)=>{
    const gx=x-12, gy=y-76;
    if(gx<0||gy<0) return -1;
    const c=Math.floor(gx/cellW), r=Math.floor(gy/cellH);
    const d=r*7+c-firstWeekday+1;
    return d>=1&&d<=days&&c>=0&&c<7?d:-1;
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st2.current,dt);
    baseCard(surf,W,H,R,st2.current.hov.x);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,month,16*DPR,24*DPR,`600 13px ${FONT}`,INK,1);
    chevron(ctx,W-58*DPR,24*DPR,4.5*DPR,Math.PI,MUT,1);
    chevron(ctx,W-30*DPR,24*DPR,4.5*DPR,0,MUT,1);
    ['M','T','W','T','F','S','S'].forEach((d,i)=>label(ctx,d,(12+cellW*(i+0.5))*DPR,50*DPR,`500 9.5px ${FONT}`,MUT,0.9,'center'));
    for(let d=1;d<=days;d++){
      const p=firstWeekday+d-1, cx=(12+cellW*(p%7+0.5))*DPR, cy=(76+cellH*Math.floor(p/7)+cellH/2)*DPR;
      if(d===sel){
        ctx.save(); ctx.fillStyle='rgba(125,211,252,0.9)';
        ctx.beginPath(); ctx.arc(cx,cy,11*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      } else if(d===hovD){
        ctx.save(); ctx.globalAlpha=0.6; ctx.fillStyle='rgba(246,247,248,0.8)';
        ctx.beginPath(); ctx.arc(cx,cy,11*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      if(d===today&&d!==sel){
        ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.2*DPR;
        ctx.beginPath(); ctx.arc(cx,cy,11*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      }
      label(ctx,String(d),cx,cy,`${d===sel?'600':'400'} 11px ${FONT}`,d===sel?OLIVE:INK,1,'center');
    }
  });
  const st2=useRef({hov:new Spring(0)});
  useEffect(()=>{ st2.current.hov.set(hovD>=0?1:0); },[hovD]);
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="grid" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); setHovD(dayAt(e.clientX-r.left,e.clientY-r.top)); }}
      onPointerLeave={()=>setHovD(-1)}
      onPointerDown={(e)=>{ const r=cvRef.current!.getBoundingClientRect(); const d=dayAt(e.clientX-r.left,e.clientY-r.top);
        if(d>0){ setSel(d); onSelect?.(d); Spring.version++; } }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassGauge
export function GlassGauge({value=72,label='Storage',maxWidth=170,ariaLabel}:{
  value?:number; label?:string; maxWidth?:number; ariaLabel?:string;
}){
  const cssW=maxWidth, cssH=maxWidth*0.78+34, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({v:new Spring(0)});
  useEffect(()=>{ st.current.v.set(value/100); Spring.version++; },[value]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,10*DPR),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const cx=W/2, cy=H*0.52, r=Math.min(W,H)*0.32, a0=Math.PI*0.85, a1=Math.PI*2.15;
    ctx.save(); ctx.lineCap='round'; ctx.lineWidth=9*DPR;
    ctx.strokeStyle='rgba(232,238,246,0.28)';
    ctx.beginPath(); ctx.arc(cx,cy,r,a0,a1); ctx.stroke();
    ctx.strokeStyle=OLIVE;
    ctx.beginPath(); ctx.arc(cx,cy,r,a0,a0+(a1-a0)*st.current.v.x); ctx.stroke();
    ctx.restore();
    label2(ctx,`${Math.round(st.current.v.x*100)}%`,cx,cy,`700 20px ${FONT}`,INK,'center');
    label2(ctx,label,cx,H-16*DPR,`500 11px ${FONT}`,MUT,'center');
  });
  function label2(c:CanvasRenderingContext2D,t:string,x:number,y:number,f:string,col:string,a:CanvasTextAlign){
    c.save(); c.font=f; c.textAlign=a; c.textBaseline='middle'; c.fillStyle=col; c.fillText(t,x,y); c.restore();
  }
  return <canvas ref={cvRef} role="meter" aria-valuenow={value} aria-label={ariaLabel||label}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}

// ---------------------------------------------------------------- GlassChatThread
export function GlassChatThread({messages,maxWidth=320,ariaLabel='chat thread'}:{
  messages?:{from:'me'|'them';text:string;time:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const msgs=messages||[
    {from:'them' as const,text:'Gallery link is live, take a look when you can.',time:'10:42'},
    {from:'me' as const,text:'Looks great. The warm grade really works.',time:'10:44'},
    {from:'them' as const,text:'Sending the full set tonight.',time:'10:45'},
  ];
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const pad=12, bubH=44, gapY=10;
  const cssH=pad*2+msgs.length*bubH+(msgs.length-1)*gapY, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    msgs.forEach((m,i)=>{
      const bw=(cssW*0.72)*DPR, bh=(bubH-6)*DPR;
      const bx=m.from==='me'?W-pad*DPR-bw:pad*DPR, by=pad*DPR+i*(bubH+gapY)*DPR;
      ctx.save();
      ctx.fillStyle=m.from==='me'?'rgba(125,211,252,0.75)':'rgba(246,247,248,0.8)';
      roundRectPath(ctx,bx,by,bw,bh,12*DPR); ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,0.65)'; ctx.lineWidth=1*DPR;
      roundRectPath(ctx,bx+0.5*DPR,by+0.5*DPR,bw-1*DPR,bh-1*DPR,11.5*DPR); ctx.stroke();
      ctx.restore();
      // wrap text to two lines max
      ctx.font=`400 11px ${FONT}`;
      const words=m.text.split(' '); let l1='',l2='';
      for(const w of words){ if(ctx.measureText(l1+' '+w).width<bw-20*DPR) l1=(l1?l1+' ':'')+w; else l2=(l2?l2+' ':'')+w; }
      label(ctx,l1,bx+10*DPR,by+bh/2-(l2?7:0)*DPR,`400 11px ${FONT}`,m.from==='me'?OLIVE:INK,1);
      if(l2) label(ctx,l2,bx+10*DPR,by+bh/2+7*DPR,`400 11px ${FONT}`,m.from==='me'?OLIVE:INK,0.95);
      label(ctx,m.time,m.from==='me'?bx-6*DPR:bx+bw+6*DPR,by+bh/2,`400 9px ${FONT}`,MUT,0.85,m.from==='me'?'right':'left');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="log" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassColorPicker
export function GlassColorPicker({swatches=['#7dd3fc','rgba(232,238,246,0.72)','#b7cee0','#dbddc9','#8a7a5e','#f5f7fa'],defaultColor='#7dd3fc',maxWidth=280,onPick,ariaLabel='color picker'}:{
  swatches?:string[]; defaultColor?:string; maxWidth?:number; onPick?:(c:string)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cssH=104, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [sel,setSel]=useState(defaultColor);
  const stripY=16, stripH=18, swY=58, swR=11, swGap=(cssW-28-swatches.length*swR*2)/Math.max(1,swatches.length-1);
  const swX=(i:number)=>14+swR+i*(swR*2+swGap);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // hue strip
    ctx.save();
    roundRectPath(ctx,14*DPR,stripY*DPR,(cssW-28)*DPR,stripH*DPR,9*DPR); ctx.clip();
    const g=ctx.createLinearGradient(14*DPR,0,(cssW-14)*DPR,0);
    ['#d05a5a','#d0a55a','#a5c05a','#5aa578','#5a90b0','#4a6a9a'].forEach((c,i,arr)=>g.addColorStop(i/(arr.length-1),c));
    ctx.fillStyle=g; ctx.fillRect(14*DPR,stripY*DPR,(cssW-28)*DPR,stripH*DPR);
    ctx.restore();
    ctx.save(); ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=1*DPR;
    roundRectPath(ctx,14.5*DPR,(stripY+0.5)*DPR,(cssW-29)*DPR,(stripH-1)*DPR,8.5*DPR); ctx.stroke(); ctx.restore();
    // swatches
    swatches.forEach((c,i)=>{
      const cx=swX(i)*DPR, cy=(swY+swR)*DPR;
      ctx.save(); ctx.fillStyle=c;
      ctx.beginPath(); ctx.arc(cx,cy,swR*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle='rgba(255,255,255,0.75)'; ctx.lineWidth=1.4*DPR;
      ctx.beginPath(); ctx.arc(cx,cy,(swR-0.7)*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      if(c===sel){
        ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=2*DPR;
        ctx.beginPath(); ctx.arc(cx,cy,(swR+3.5)*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      }
    });
    label(ctx,sel,14*DPR,(swY+swR*2+14)*DPR,`500 10px ${FONT}`,MUT,0.95);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="listbox" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const r=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-r.left, y=e.clientY-r.top;
        swatches.forEach((c,i)=>{
          if(Math.hypot(x-swX(i),y-(swY+swR))<=swR+6){ setSel(c); onPick?.(c); Spring.version++; }
        });
      }}/>
  </div>;
}
