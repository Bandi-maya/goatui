// @ts-nocheck
// GOAT UI glass navigation (own code) - tabs + accordion on the Drive liquid glass material.
import React, {useEffect, useRef, useCallback, useState} from 'react';
import {GlassSurface, sdfRR, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#f5f7fa';
const MUT='rgba(232,238,246,0.72)';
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
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const artRef=useRef<HTMLCanvasElement|null>(null);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=cssW*DPR; cv.height=cssH*DPR;
    surfRef.current=new GlassSurface(cssW*DPR,cssH*DPR);
    baseRef.current=document.createElement('canvas'); baseRef.current.width=cssW*DPR; baseRef.current.height=cssH*DPR;
    Spring.version++; // canvas was cleared by the resize: wake painters
  },[cssW,cssH]);
  return {cvRef,surfRef,baseRef,artRef};
}
function label(c:CanvasRenderingContext2D,text:string,x:number,y:number,font:string,col:string,alpha:number,align:CanvasTextAlign='center'){
  c.save(); c.globalAlpha=Math.min(1,Math.max(0,alpha)); c.font=font; c.textAlign=align; c.textBaseline='middle'; c.shadowColor='rgba(0,0,0,0.85)'; c.shadowBlur=6*DPR; c.fillStyle=col; c.fillText(text,x,y); c.restore();
}
// chevron (never an arrow): a two-segment ">" stroke, rot in radians
export function chevron(c:CanvasRenderingContext2D,x:number,y:number,s:number,rot:number,col:string,a:number){
  c.save(); c.translate(x,y); c.rotate(rot); c.globalAlpha=Math.min(1,Math.max(0,a));
  c.strokeStyle=col; c.lineWidth=1.6*DPR; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-s*0.32,-s*0.5); c.lineTo(s*0.32,0); c.lineTo(-s*0.32,s*0.5); c.stroke(); c.restore();
}
function measure(text:string,font:string):number{
  const c=document.createElement('canvas').getContext('2d')!; c.font=font; return c.measureText(text).width;
}

// ---------------------------------------------------------------- GlassTabs
export function GlassTabs({tabs,active,defaultActive=0,onChange,ariaLabel='tabs'}:{
  tabs:string[]; active?:number; defaultActive?:number; onChange?:(i:number)=>void; ariaLabel?:string;
}){
  const cssH=48;
  const [metrics,setMetrics]=useState<number[]>(()=>tabs.map(t=>t.length*7.2));
  useEffect(()=>{
    const f=`500 13px ${FONT}`;
    const run=()=>setMetrics(tabs.map(t=>measure(t,f)/1)); // css px
    if((document as any).fonts?.load) (document as any).fonts.load(f).then(run); else run();
  },[tabs.join('|')]);
  const HPAD=16, GAP=2, PAD=4; // css px
  const tabW=metrics.map(w=>Math.ceil(w)+HPAD*2);
  const cssW=tabW.reduce((a,b)=>a+b+GAP,-GAP)+PAD*2;
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef,baseRef,artRef}=useSurface(cssW,cssH);
  const [cur,setCur]=useState(defaultActive);
  const act=active!==undefined?active:cur;
  const st=useRef({x:new Spring(0),w:new Spring(0),hov:-1,hovA:new Spring(0),prs:new Spring(0),drag:false,init:false});
  const posOf=(i:number)=>{ let x=PAD; for(let k=0;k<i;k++) x+=tabW[k]+GAP; return x; };
  useEffect(()=>{
    const x=posOf(act)*DPR, w=tabW[act]*DPR;
    if(!st.current.init){ st.current.x.x=x; st.current.x.target=x; st.current.w.x=w; st.current.w.target=w; st.current.init=true; }
    else { st.current.x.set(x); st.current.w.set(w); }
  },[act,cssW]);
  const buildBase=useCallback(()=>{
    const surf=surfRef.current!, base=baseRef.current!.getContext('2d')!;
    const s=surf.s; s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    if(!artRef.current){ artRef.current=document.createElement('canvas'); } artRef.current.width=W; artRef.current.height=H; artRef.current.getContext('2d')!.drawImage(surf.sc,0,0);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-PAD,H/2-PAD,(H/2-PAD)),x0:0,y0:0,x1:W,y1:H,et:12*DPR,...CAP,...CAP_STRIP});
    base.drawImage(surf.sc,0,0);
  },[W,H]);
  useEffect(()=>{ buildBase(); },[buildBase]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const s=surf.s, ctx=cv.getContext('2d')!;
    if(!REDUCED){ st.current.x.step(dt); st.current.w.step(dt); st.current.hovA.step(dt); st.current.prs.step(dt); }
    else { st.current.x.x=st.current.x.target; st.current.w.x=st.current.w.target; st.current.hovA.x=st.current.hovA.target; }
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H); s.drawImage(base,0,0);
    const pr=st.current.prs.x; const iw0=st.current.w.x, ih0=H-PAD*2*DPR; const iw=iw0*(1+0.10*pr), ih=ih0*(1+0.04*pr); const ix=st.current.x.x-(iw-iw0)/2;
    if(artRef.current){ s.save(); roundRectPath(s,ix,H/2-ih/2,iw,ih,ih/2); s.clip(); s.drawImage(artRef.current,0,0); s.restore(); }
    surf.glass4({sdf:sdfRR(ix+iw/2,H/2,iw/2,ih/2,ih/2),x0:ix-20,y0:0,x1:ix+iw+20,y1:H,et:10*DPR,...CAP_SEL,refrRim:CAP_SEL.refrRim*(1+0.35*pr)});
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // labels
    let x=PAD*DPR;
    tabs.forEach((t,i)=>{
      const tw=tabW[i]*DPR;
      if(i===st.current.hov&&i!==act){ ctx.save(); ctx.globalAlpha=0.10*st.current.hovA.x; ctx.fillStyle='#ffffff';
        roundRectPath(ctx,x,H/2-ih/2,tw,ih,ih/2); ctx.fill(); ctx.restore(); }
      const selA=Math.max(0,Math.min(1,1-Math.abs((x+tw/2)-(ix+iw/2))/(tw)));
      label(ctx,t,x+tw/2,H/2,`500 13px ${FONT}`,i===act?'#ffffff':INK,1);
      x+=tw+GAP*DPR;
    });
  });
  const tabAt=(px:number)=>{ let x=PAD; for(let i=0;i<tabs.length;i++){ if(px>=x&&px<x+tabW[i]+GAP) return i; x+=tabW[i]+GAP; } return tabs.length-1; };
  const commit=(i:number)=>{ setCur(i); st.current.x.set(posOf(i)*DPR); st.current.w.set(tabW[i]*DPR); if(onChange) onChange(i); };
  const pick=(e:React.PointerEvent)=>{
    const cv=e.currentTarget as HTMLCanvasElement; cv.setPointerCapture?.(e.pointerId);
    const px=e.clientX-cv.getBoundingClientRect().left;
    st.current.drag=true; st.current.prs.set(1); (st.current as any).cur=tabAt(px); commit(tabAt(px));
  };
  const move=(e:React.PointerEvent)=>{
    hover(e);
    if(!st.current.drag) return;
    const px=e.clientX-(e.currentTarget as HTMLCanvasElement).getBoundingClientRect().left;
    const i=tabAt(Math.max(PAD,Math.min(cssW-PAD,px)));
    const w=tabW[i]; const x=Math.max(PAD,Math.min(cssW-PAD-w,px-w/2));
    st.current.x.set(x*DPR); st.current.w.set(w*DPR); (st.current as any).cur=i;
  };
  const release=(e:React.PointerEvent)=>{
    if(!st.current.drag) return; st.current.drag=false; st.current.prs.set(0);
    const i=(st.current as any).cur; commit(typeof i==='number'?i:act);
  };
  const hover=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left; let x=PAD, idx=-1;
    for(let i=0;i<tabs.length;i++){ if(px>=x&&px<x+tabW[i]){ idx=i; break; } x+=tabW[i]+GAP; }
    if(idx!==st.current.hov){ st.current.hov=idx; st.current.hovA.set(idx>=0?1:0); }
  };
  return <canvas ref={cvRef} role="tablist" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={move} onPointerUp={release} onPointerCancel={release} onPointerLeave={()=>{st.current.hov=-1; st.current.hovA.set(0);}} onPointerDown={pick}/>;
}

// ---------------------------------------------------------------- GlassAccordion
export interface AccordionItem{ title:string; content:string; }
export function GlassAccordion({items,defaultOpen=0,maxWidth=340}:{
  items:AccordionItem[]; defaultOpen?:number|null; maxWidth?:number;
}){
  const [open,setOpen]=useState<number|null>(defaultOpen);
  const [cssW,setCssW]=useState(maxWidth);
  const wrapRef=useRef<HTMLDivElement|null>(null);
  useEffect(()=>{
    const el=wrapRef.current; if(!el) return;
    const m=()=>setCssW(Math.max(200,Math.min(maxWidth,el.clientWidth||maxWidth)));
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxWidth]);
  const HEAD=46, R=10; // css px; 10px radius for card-family surfaces
  const BODYF=`400 12px ${FONT}`, TITLEF=`500 13px ${FONT}`;
  // wrap content text to width
  const [layout,setLayout]=useState<{lines:string[][],bodyH:number[]}>({lines:items.map(()=>[]),bodyH:items.map(()=>0)});
  useEffect(()=>{
    const doWrap=()=>{
      const c=document.createElement('canvas').getContext('2d')!; c.font=BODYF;
      const maxW=(cssW-28)*1; // css px, 14px side insets
      const lines=items.map(it=>{
        const words=it.content.split(/\s+/); const out:string[]=[]; let cur='';
        for(const w of words){ const t=cur?cur+' '+w:w; if(c.measureText(t).width>maxW&&cur){ out.push(cur); cur=w; } else cur=t; }
        if(cur) out.push(cur); return out;
      });
      setLayout({lines,bodyH:lines.map(ls=>ls.length*17+20)});
    };
    if((document as any).fonts?.load) (document as any).fonts.load(BODYF).then(doWrap); else doWrap();
  },[items,cssW]);
  const cssH=items.length*HEAD+(items.length-1)*10+Math.max(...items.map((_,i)=>i===open?layout.bodyH[i]||0:0),0);
  const W=cssW*DPR, H=Math.max(cssH,HEAD)*DPR;
  const {cvRef,surfRef,baseRef}=useSurface(cssW,Math.max(cssH,HEAD));
  const st=useRef({openT:items.map((_,i)=>new Spring(i===defaultOpen?1:0)), hov:-1, hovA:new Spring(0)});
  useEffect(()=>{ items.forEach((_,i)=>st.current.openT[i].set(i===open?1:0)); },[open]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    st.current.openT.forEach(sp=>{ if(!REDUCED) sp.step(dt); else { sp.x=sp.target; sp.v=0; } });
    if(!REDUCED) st.current.hovA.step(dt); else { st.current.hovA.x=st.current.hovA.target; }
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    let y=0;
    items.forEach((it,i)=>{
      const t=st.current.openT[i].x;
      const bodyH=(layout.bodyH[i]||0)*t;
      const itemH=(HEAD)*DPR+bodyH*DPR;
      // container
      surf.glass4({sdf:sdfRR(W/2,y+itemH/2,W/2-2*DPR,itemH/2,R*DPR),x0:0,y0:y,x1:W,y1:y+itemH,
        et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
      // header
      const hy=y+HEAD*DPR/2;
      label(s,it.title,16*DPR,hy,TITLEF,INK,1,'left');
      chevron(s,W-22*DPR,hy,5*DPR,Math.PI/2*t,INK,0.85);
      if(i===st.current.hov){ s.save(); s.globalAlpha=0.08*st.current.hovA.x; s.fillStyle='#fff';
        roundRectPath(s,2*DPR,y+2*DPR,W-4*DPR,HEAD*DPR-4*DPR,R*DPR); s.fill(); s.restore(); }
      // body text (clipped to expanding region)
      if(bodyH>2*DPR){
        s.save(); s.beginPath(); s.rect(0,y+HEAD*DPR,W,bodyH*DPR); s.clip();
        s.font=BODYF; s.textAlign='left'; s.textBaseline='top'; s.fillStyle=MUT; s.globalAlpha=Math.min(1,t*1.4);
        (layout.lines[i]||[]).forEach((ln,li)=>s.fillText(ln,14*DPR,y+HEAD*DPR+10*DPR+li*17*DPR));
        s.restore();
      }
      y+=itemH+10*DPR;
    });
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
  });
  const click=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const py=e.clientY-r.top; let y=0;
    for(let i=0;i<items.length;i++){
      const bodyH=(layout.bodyH[i]||0)*st.current.openT[i].x;
      const itemH=HEAD+bodyH;
      if(py>=y&&py<y+HEAD){ setOpen(open===i?null:i); break; }
      y+=itemH+10;
    }
  };
  const hover=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const py=e.clientY-r.top; let y=0, idx=-1;
    for(let i=0;i<items.length;i++){
      const bodyH=(layout.bodyH[i]||0)*st.current.openT[i].x;
      const itemH=HEAD+bodyH;
      if(py>=y&&py<y+HEAD){ idx=i; break; }
      y+=itemH+10;
    }
    if(idx!==st.current.hov){ st.current.hov=idx; st.current.hovA.set(idx>=0?1:0); }
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="region" aria-label="accordion" style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation',transition:'height 0.18s ease'}}
      onPointerMove={hover} onPointerLeave={()=>{st.current.hov=-1; st.current.hovA.set(0);}} onPointerDown={click}/>
  </div>;
}
