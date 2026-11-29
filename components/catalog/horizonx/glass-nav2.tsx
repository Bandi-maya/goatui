// @ts-nocheck
// GOAT UI glass navigation 2 (own code) - breadcrumb + pagination on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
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
const meas=(t:string,f:string)=>{ const c=document.createElement('canvas').getContext('2d')!; c.font=f; return c.measureText(t).width; };

// ---------------------------------------------------------------- GlassBreadcrumb
export function GlassBreadcrumb({items,onNavigate,ariaLabel='breadcrumb'}:{
  items:string[]; onNavigate?:(i:number)=>void; ariaLabel?:string;
}){
  const F=`500 12.5px ${FONT}`;
  const [widths,setWidths]=useState<number[]>(()=>items.map(t=>t.length*7));
  useEffect(()=>{
    const run=()=>setWidths(items.map(t=>Math.ceil(meas(t,F))+2));
    if((document as any).fonts?.load) (document as any).fonts.load(F).then(run); else run();
  },[items.join('|')]);
  const GAP=8, CHEV=10, PADX=14, cssH=40;
  const innerW=widths.reduce((a,b)=>a+b,0)+(items.length-1)*(GAP+CHEV+GAP);
  const cssW=innerW+PADX*2;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:-1,hovA:new Spring(0)});
  const xOf=(i:number)=>{ let x=PADX; for(let k=0;k<i;k++) x+=widths[k]+GAP+CHEV+GAP; return x; };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED) st.current.hovA.step(dt); else { st.current.hovA.x=st.current.hovA.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-2*DPR,H/2-2*DPR,H/2),x0:0,y0:0,x1:W,y1:H,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.09});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    items.forEach((t,i)=>{
      const x=xOf(i)*DPR, last=i===items.length-1;
      if(i===st.current.hov&&!last){ ctx.save(); ctx.globalAlpha=0.10*st.current.hovA.x; ctx.fillStyle='#fff';
        roundRectPath(ctx,x-5*DPR,H/2-11*DPR,widths[i]*DPR+10*DPR,22*DPR,11*DPR); ctx.fill(); ctx.restore(); }
      label(ctx,t,x,H/2,F,last?OLIVE:MUT,1);
      if(!last) chevron(ctx,(xOf(i)+widths[i]+GAP+CHEV/2)*DPR,H/2,3.6*DPR,0,MUT,0.7);
    });
  });
  const hit=(e:React.PointerEvent):number=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left;
    for(let i=0;i<items.length-1;i++){ if(px>=xOf(i)-5&&px<=xOf(i)+widths[i]+5) return i; }
    return -1;
  };
  return <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ const i=hit(e); if(i!==st.current.hov){ st.current.hov=i; st.current.hovA.set(i>=0?1:0); } }}
    onPointerLeave={()=>{ st.current.hov=-1; st.current.hovA.set(0); }}
    onPointerDown={(e)=>{ const i=hit(e); if(i>=0) onNavigate?.(i); }}/>;
}

// ---------------------------------------------------------------- GlassPagination
export function GlassPagination({page,defaultPage=1,total=9,siblings=1,onChange,ariaLabel='pagination'}:{
  page?:number; defaultPage?:number; total?:number; siblings?:number; onChange?:(p:number)=>void; ariaLabel?:string;
}){
  const [inner,setInner]=useState(defaultPage);
  const cur=page!==undefined?page:inner;
  const st=useRef({x:new Spring(0),w:new Spring(0),hov:-1,hovA:new Spring(0),init:false});
  const pages:(number|'…')[]=(()=>{
    const out:(number|'…')[]=[];
    const lo=Math.max(2,cur-siblings), hi=Math.min(total-1,cur+siblings);
    out.push(1);
    if(lo>2) out.push('…'); else if(lo===2) out.push(2);
    for(let p=lo;p<=hi;p++) if(p!==1&&p!==total) out.push(p);
    if(hi<total-1) out.push('…'); else if(hi===total-1&&total>1) out.push(total-1);
    if(total>1) out.push(total);
    return [...new Set(out)];
  })();
  const CELL=34, NAVW=34, GAP=4, PAD=4, cssH=44;
  const slots=['prev',...pages.map(String),'next'];
  const cssW=PAD*2+NAVW+GAP+pages.length*(CELL+GAP)+NAVW;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const slotX=(i:number)=>PAD+NAVW+GAP+ i*(CELL+GAP);
  const curIdx=pages.indexOf(cur);
  useEffect(()=>{
    if(curIdx<0) return;
    const x=slotX(curIdx)*DPR, w=CELL*DPR;
    if(!st.current.init){ st.current.x.x=x; st.current.x.target=x; st.current.w.x=w; st.current.w.target=w; st.current.init=true; }
    else { st.current.x.set(x); st.current.w.set(w); }
  },[cur,cssW]);
  const go=(p:number)=>{ const c=Math.min(total,Math.max(1,p)); if(page===undefined) setInner(c); onChange?.(c);
    const i=pages.indexOf(c); if(i>=0){ st.current.x.set(slotX(i)*DPR); st.current.w.set(CELL*DPR); } };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.x.step(dt); st.current.w.step(dt); st.current.hovA.step(dt); }
    else { st.current.x.x=st.current.x.target; st.current.w.x=st.current.w.target; st.current.hovA.x=st.current.hovA.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-PAD*DPR,H/2-PAD*DPR,H/2),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.09});
    // selected capsule
    const ix=st.current.x.x, iw=st.current.w.x;
    if(st.current.init) surf.glass4({sdf:sdfRR(ix+iw/2,H/2,iw/2,(H-PAD*2*DPR)/2,(H-PAD*2*DPR)/2),
      x0:ix-16,y0:PAD*DPR-16,x1:ix+iw+16,y1:H-PAD*DPR+16,et:9*DPR,...CAP_SEL});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const cy=H/2;
    chevron(ctx,PAD*DPR+NAVW*DPR/2,cy,4.5*DPR,Math.PI,cur>1?INK:MUT,cur>1?0.9:0.45);
    pages.forEach((p,i)=>{
      const cx=slotX(i)*DPR+CELL*DPR/2;
      if(p==='…'){ label(ctx,'…',cx,cy,`500 12px ${FONT}`,MUT,0.8,'center'); return; }
      if(i===st.current.hov&&p!==cur){ ctx.save(); ctx.globalAlpha=0.10*st.current.hovA.x; ctx.fillStyle='#fff';
        roundRectPath(ctx,slotX(i)*DPR,PAD*DPR,CELL*DPR,H-PAD*2*DPR,(H-PAD*2*DPR)/2); ctx.fill(); ctx.restore(); }
      label(ctx,String(p),cx,cy,`500 ${p===cur?13:12}px ${FONT}`,p===cur?OLIVE:INK,1,'center');
    });
    chevron(ctx,W-PAD*DPR-NAVW*DPR/2,cy,4.5*DPR,0,cur<total?INK:MUT,cur<total?0.9:0.45);
  });
  const hit=(e:React.PointerEvent):{k:string;i:number}=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left;
    if(px<PAD+NAVW) return {k:'prev',i:-1};
    if(px>cssW-PAD-NAVW) return {k:'next',i:-1};
    for(let i=0;i<pages.length;i++) if(px>=slotX(i)&&px<slotX(i)+CELL) return {k:'page',i};
    return {k:'',i:-1};
  };
  return <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ const h=hit(e); const i=h.k==='page'?h.i:-1; if(i!==st.current.hov){ st.current.hov=i; st.current.hovA.set(i>=0?1:0); } }}
    onPointerLeave={()=>{ st.current.hov=-1; st.current.hovA.set(0); }}
    onPointerDown={(e)=>{ const h=hit(e);
      if(h.k==='prev') go(cur-1); else if(h.k==='next') go(cur+1);
      else if(h.k==='page'){ const p=pages[h.i]; if(p!=='…') go(p); } }}/>;
}
