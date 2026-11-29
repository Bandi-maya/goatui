// @ts-nocheck
// GOAT UI glass batch 10b (own code) - file dropzone, kanban card, comment, search bar.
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
    const m=()=>setW(Math.max(minW,Math.min(maxWidth0(el),el.clientWidth||maxWidth0(el))));
    function maxWidth0(el:HTMLElement){ return maxW; }
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxW]);
  return [ref,w] as const;
}

// ---------------------------------------------------------------- GlassDropzone
export function GlassDropzone({hint='Drop photos here',sub='or click to browse',onFiles,maxWidth=320,ariaLabel='file dropzone'}:{
  hint?:string; sub?:string; onFiles?:(f:FileList)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth);
  const cssH=140, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({over:new Spring(0)});
  const inputRef=useRef<HTMLInputElement|null>(null);
  const [dropped,setDropped]=useState<string|null>(null);
  useEffect(()=>{ Spring.version++; },[dropped]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.over.step(dt); else { st.current.over.x=st.current.over.target; }
    const t=st.current.over.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tint:[128+(183-128)*t,132+(226-132)*t,140+(90-140)*t] as [number,number,number],tintMix:0.10+0.16*t});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // dashed inner boundary
    ctx.save(); ctx.setLineDash([5*DPR,5*DPR]); ctx.strokeStyle=`rgba(232,238,246,${0.5+0.3*t})`;
    ctx.lineWidth=1.4*DPR; roundRectPath(ctx,10*DPR,10*DPR,W-20*DPR,H-20*DPR,(R-4*DPR)); ctx.stroke(); ctx.restore();
    // upload glyph: tray + chevron up
    const ix=W/2, iy=H/2-16*DPR;
    ctx.save(); ctx.strokeStyle=t>0.5?OLIVE:MUT; ctx.lineWidth=1.8*DPR; ctx.lineJoin='round'; ctx.lineCap='round';
    ctx.strokeRect(ix-9*DPR,iy-2*DPR,18*DPR,11*DPR);
    chevron(ctx,ix,iy-6*DPR,5*DPR,-Math.PI/2,t>0.5?OLIVE:MUT,1);
    ctx.restore();
    label(ctx,dropped||hint,W/2,H/2+14*DPR,`500 12.5px ${FONT}`,INK,1,'center');
    if(!dropped) label(ctx,sub,W/2,H/2+32*DPR,`400 11px ${FONT}`,MUT,0.9,'center');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onDragOver={(e)=>{ e.preventDefault(); st.current.over.set(1); }}
      onDragLeave={()=>st.current.over.set(0)}
      onDrop={(e)=>{ e.preventDefault(); st.current.over.set(0);
        if(e.dataTransfer.files.length){ setDropped(e.dataTransfer.files[0].name); onFiles?.(e.dataTransfer.files); } }}
      onPointerDown={()=>inputRef.current?.click()}
      onKeyDown={(e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); inputRef.current?.click(); } }}/>
    <input ref={inputRef} type="file" multiple style={{display:'none'}} aria-hidden
      onChange={(e)=>{ if(e.target.files?.length){ setDropped(e.target.files[0].name); onFiles?.(e.target.files); } }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassKanbanCard
export function GlassKanbanCard({title,tag,tagTone='lime',members=[],comments=0,maxWidth=280,onOpen,ariaLabel}:{
  title:string; tag?:string; tagTone?:'lime'|'neutral'; members?:string[]; comments?:number; maxWidth?:number; onOpen?:()=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth);
  const cssH=tag?104:88, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:new Spring(0),press:new Spring(0)});
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.hov.step(dt); st.current.press.step(dt); }
    else { st.current.hov.x=st.current.hov.target; st.current.press.x=st.current.press.target; }
    const hov=st.current.hov.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.05*hov,rimT:12+26*hov});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    if(tag){
      ctx.font=`500 10px ${FONT}`;
      const tw=ctx.measureText(tag).width+16*DPR;
      ctx.save();
      roundRectPath(ctx,14*DPR,12*DPR,tw,18*DPR,9*DPR);
      ctx.fillStyle=tagTone==='lime'?'rgba(56,189,248,0.85)':'rgba(255,255,255,0.4)'; ctx.fill();
      ctx.restore();
      label(ctx,tag,14*DPR+tw/2,21*DPR,`500 10px ${FONT}`,tagTone==='lime'?LIME:INK,1,'center');
    }
    label(ctx,title,14*DPR,(tag?48:34)*DPR,`500 13px ${FONT}`,INK,1);
    // footer: member coins + comment count
    const fy=H-18*DPR;
    members.slice(0,3).forEach((m,i)=>{
      const cx=(14+8+i*18)*DPR;
      ctx.save(); ctx.beginPath(); ctx.arc(cx,fy,8*DPR,0,7); ctx.fillStyle='rgba(255,255,255,0.55)'; ctx.fill();
      ctx.strokeStyle=MUT; ctx.lineWidth=DPR; ctx.stroke(); ctx.restore();
      label(ctx,m,cx,fy+0.5*DPR,`500 7.5px ${FONT}`,INK,1,'center');
    });
    if(comments>0){
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.3*DPR;
      roundRectPath(ctx,W-46*DPR,fy-6*DPR,11*DPR,9*DPR,3*DPR); ctx.stroke(); ctx.restore();
      label(ctx,String(comments),W-30*DPR,fy,`500 10px ${FONT}`,MUT,1);
    }
    chevron(ctx,W-14*DPR,(tag?48:34)*DPR,4*DPR,0,MUT,0.6+0.4*hov);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel||title} tabIndex={0}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerEnter={()=>st.current.hov.set(1)} onPointerLeave={()=>{st.current.hov.set(0);st.current.press.set(0);}}
      onPointerDown={()=>st.current.press.set(1)}
      onPointerUp={()=>{ st.current.press.set(0); onOpen?.(); }}
      onKeyDown={(e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); onOpen?.(); } }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassComment
export function GlassComment({author,time,text,actions=true,maxWidth=340,ariaLabel}:{
  author:string; time:string; text:string; actions?:boolean; maxWidth?:number; ariaLabel?:string;
}){
  const BODYF=`400 12px ${FONT}`;
  const [wrapRef,cssW]=useFit(maxWidth);
  const [lines,setLines]=useState<string[]>([]);
  useEffect(()=>{
    const wrap=()=>{
      const c=document.createElement('canvas').getContext('2d')!; c.font=BODYF;
      const maxW=cssW-28-40;
      const words=text.split(/\s+/); const out:string[]=[]; let cur='';
      for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width>maxW&&cur){ out.push(cur); cur=w; } else cur=t; }
      if(cur) out.push(cur); setLines(out);
    };
    if((document as any).fonts?.load) (document as any).fonts.load(BODYF).then(wrap); else wrap();
  },[text,cssW]);
  const cssH=20+16+8+lines.length*16+(actions?24:8)+12;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-2*DPR,H/2-2*DPR,12*DPR),x0:0,y0:0,x1:W,y1:H,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.08});
    // author coin
    const ax=(14+12)*DPR, ay=(20+8)*DPR;
    surf.glass4({sdf:sdfCirc(ax,ay,12*DPR),x0:ax-26,y0:ay-26,x1:ax+26,y1:ay+26,et:8*DPR,refrRim:30,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    ctx.save(); ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=3*DPR; ctx.shadowOffsetY=1*DPR;
    label(ctx,author.split(/\s+/).map(w=>w[0]||'').slice(0,2).join('').toUpperCase(),ax,ay+0.5*DPR,`500 9px ${FONT}`,WHITE,1,'center');
    ctx.restore();
    label(ctx,author,(14+40)*DPR,(20+8)*DPR,`500 12px ${FONT}`,INK,1);
    label(ctx,time,W-14*DPR,(20+8)*DPR,`400 10px ${FONT}`,MUT,0.9,'right');
    lines.forEach((ln,i)=>label(ctx,ln,(14+40)*DPR,(20+16+8+8+i*16)*DPR,BODYF,INK,0.92));
    if(actions){
      const ay=H-18*DPR;
      label(ctx,'Reply',(14+40)*DPR,ay,`500 10.5px ${FONT}`,OLIVE,1);
      label(ctx,'Share',(14+40+44)*DPR,ay,`500 10.5px ${FONT}`,MUT,0.9);
    }
  });
  useEffect(()=>{ Spring.version++; },[lines,cssW]);
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="article" aria-label={ariaLabel||`comment by ${author}`} style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSearchBar
export function GlassSearchBar({placeholder='Search galleries...',onSearch,maxWidth=320,ariaLabel='search'}:{
  placeholder?:string; onSearch?:(q:string)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth);
  const cssH=48, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({focus:new Spring(0)});
  const inputRef=useRef<HTMLInputElement|null>(null);
  const [q,setQ]=useState('');
  useEffect(()=>{ Spring.version++; },[q]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.focus.step(dt); else { st.current.focus.x=st.current.focus.target; }
    const f=st.current.focus.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-2*DPR,H/2-2*DPR,H/2),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.09,rimT:12+30*f,rimW:0.9+0.6*f});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // magnifier (circle + handle)
    const mx=26*DPR, my=H/2;
    ctx.save(); ctx.strokeStyle=INK; ctx.globalAlpha=0.85; ctx.lineWidth=1.8*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(mx,my,6.5*DPR,0,7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx+4.8*DPR,my+4.8*DPR); ctx.lineTo(mx+9*DPR,my+9*DPR); ctx.stroke(); ctx.restore();
    if(q) label(ctx,'×',W-24*DPR,H/2,`400 16px ${FONT}`,MUT,0.9,'center');
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} style={{width:cssW,height:cssH,display:'block'}}
      onPointerDown={(e)=>{
        const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
        if(q&&e.clientX-r.left>cssW-40){ setQ(''); onSearch?.(''); return; }
        inputRef.current?.focus();
      }}/>
    <input ref={inputRef} value={q} role="searchbox" aria-label={ariaLabel} placeholder={placeholder}
      onChange={(e)=>setQ(e.target.value)}
      onFocus={()=>st.current.focus.set(1)} onBlur={()=>st.current.focus.set(0)}
      onKeyDown={(e)=>{ if(e.key==='Enter') onSearch?.(q); }}
      style={{position:'absolute',left:44,top:0,width:cssW-44-40,height:cssH,background:'transparent',border:'none',outline:'none',
        font:`500 13px ${FONT}`,color:INK,padding:0}}/>
  </div>;
}
