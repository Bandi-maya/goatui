// @ts-nocheck
// GOAT UI glass shell (own code) - modal/dialog, navbar, stepper on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

const DPR=2;
const INK='#33363b';
const FONT='"Mont", "Montserrat", sans-serif';
const sstep=(x:number)=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};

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
function bake(surf:GlassSurface,W:number,H:number,radius:number){
  const s=surf.s;
  s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
  paintProBackdrop(s,W,H);
  const hw=W/2-4*DPR, hh=H/2-4*DPR;
  surf.glass4({sdf:sdfRR(W/2,H/2,hw,hh,radius),x0:W/2-hw-30,y0:H/2-hh-30,x1:W/2+hw+30,y1:H/2+hh+30,
    et:11*DPR,...CAP,...CAP_STRIP});
}
function measure(text:string,font:string){
  const c=document.createElement('canvas').getContext('2d')!;
  c.font=font; return c.measureText(text).width;
}

// ---------------------------------------------------------------- GlassModal
// Natural width (width prop), centered; shrinks only below 92vw. Never stretches.
export function GlassModal({open,title,lines,primaryLabel='Done',onClose,onPrimary,width=320}:{
  open:boolean; title:string; lines:string[]; primaryLabel?:string; onClose?:()=>void; onPrimary?:()=>void; width?:number;
}){
  const pad=20, lineH=20, cssH=pad+22+10+lines.length*lineH+16+40+pad;
  const [cssW,setCssW]=useState(width);
  useEffect(()=>{
    const fit=()=>setCssW(Math.min(width,Math.floor(window.innerWidth*0.92)));
    fit(); window.addEventListener('resize',fit); return ()=>window.removeEventListener('resize',fit);
  },[width]);
  const W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const st=useRef({t:new Spring(0)});
  useEffect(()=>{ st.current.t.set(open?1:0); },[open]);
  useEffect(()=>{
    if(!open) return;
    const onKey=(e:KeyboardEvent)=>{ if(e.key==='Escape') onClose?.(); };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[open]);
  useEffect(()=>{
    const cv=cvRef.current; if(!cv) return; cv.width=W; cv.height=H;
    surfRef.current=new GlassSurface(W,H);
    bake(surfRef.current,W,H,18*DPR);
    baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
    baseRef.current.getContext('2d')!.drawImage(surfRef.current.sc,0,0);
  },[W,H,open]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const t=st.current.t; if(!REDUCED) t.step(dt); else { t.x=t.target; t.v=0; }
    const p=sstep(Math.min(1,Math.max(0,t.x)));
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    if(p<0.01) return;
    ctx.save(); ctx.globalAlpha=p;
    const sc=0.95+0.05*p;
    ctx.translate(W/2,H/2); ctx.scale(sc,sc); ctx.translate(-W/2,-H/2);
    // primary action: lime-tinted glass pill composited first, text last
    const bw=(measure(primaryLabel,`500 ${12*DPR}px ${FONT}`)+40*DPR), bh=36*DPR;
    const bx=W-pad*DPR-bw, by=H-pad*DPR-bh;
    surf.s.setTransform(1,0,0,1,0,0); surf.s.clearRect(0,0,W,H); surf.s.drawImage(base,0,0);
    surf.glass4({sdf:sdfRR(bx+bw/2,by+bh/2,bw/2,bh/2,bh/2),x0:bx-16,y0:by-16,x1:bx+bw+16,y1:by+bh+16,
      et:8*DPR,...CAP,...CAP_STRIP,tint:[183,226,90],tintMix:0.28});
    ctx.drawImage(surf.sc,0,0);
    ctx.textBaseline='middle'; ctx.textAlign='left';
    ctx.font=`500 ${13.5*DPR}px ${FONT}`; ctx.fillStyle=WHITE;
    ctx.fillText(title,pad*DPR,(pad+11)*DPR);
    ctx.font=`500 ${11.5*DPR}px ${FONT}`; ctx.fillStyle='rgba(255,255,255,0.82)';
    lines.forEach((ln,i)=>ctx.fillText(ln,pad*DPR,(pad+22+10+lineH*(i+0.5))*DPR));
    ctx.font=`500 ${12*DPR}px ${FONT}`; ctx.fillStyle=LIME; ctx.textAlign='center';
    ctx.fillText(primaryLabel,bx+bw/2,by+bh/2);
    ctx.restore();
  });
  if(!open) return null;
  return <div role="presentation" onPointerDown={(e)=>{if(e.target===e.currentTarget) onClose?.();}}
    style={{position:'fixed',inset:0,background:'rgba(40,40,45,0.30)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:50}}>
    <canvas ref={cvRef} role="dialog" aria-modal="true" aria-label={title}
      style={{width:cssW,height:cssH,display:'block'}}
      onPointerDown={(e)=>{
        const r=cvRef.current!.getBoundingClientRect();
        const px=e.clientX-r.left, py=e.clientY-r.top;
        if(py>cssH-pad-40&&px>cssW-pad-140){ onPrimary?.(); onClose?.(); }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassNavbar
// Natural horizontal layout (brand left, links right); same layout at every width unless it truly overflows.
export function GlassNavbar({brand='GOAT',links,active,onSelect}:{
  brand?:string; links:string[]; active?:string; onSelect?:(v:string)=>void;
}){
  const [act,setAct]=useState(active??links[0]);
  useEffect(()=>{ if(active) setAct(active); },[active]);
  const font=`500 ${12.5*DPR}px ${FONT}`;
  const brandFont=`500 ${14*DPR}px ${FONT}`;
  const padX=20*DPR, gap=26*DPR, cssH=56;
  // natural content width: brand + gaps + link texts
  const [natW,setNatW]=useState(360);
  useEffect(()=>{
    const w=(measure(brand,brandFont)+links.reduce((a,l)=>a+measure(l,font),0)+padX*2+gap*links.length+8*DPR)/DPR;
    setNatW(Math.ceil(w)+8);
  },[brand,links]);
  const [cssW,setCssW]=useState(natW);
  useEffect(()=>{
    const fit=()=>setCssW(Math.min(natW,window.innerWidth-24)); // shrink only when truly needed
    fit(); window.addEventListener('resize',fit); return ()=>window.removeEventListener('resize',fit);
  },[natW]);
  const W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const st=useRef({x:new Spring(0),hover:-1});
  useEffect(()=>{ st.current.x.set(Math.max(0,links.indexOf(act))); },[act,links]);
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    surfRef.current=new GlassSurface(W,H);
    bake(surfRef.current,W,H,(H/2-4*DPR));
    baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
    baseRef.current.getContext('2d')!.drawImage(surfRef.current.sc,0,0);
  },[W,H]);
  // link x positions, right-aligned group; compress gaps if shrunk
  const layout=()=>{
    const widths=links.map(l=>measure(l,font));
    const brandW=measure(brand,brandFont);
    const linksW=widths.reduce((a,b)=>a+b,0)+gap*(links.length-1);
    let gx=(linksW+padX*2+brandW+8*DPR>W)?(W-padX*2-brandW-8*DPR-widths.reduce((a,b)=>a+b,0))/(links.length-1):gap;
    let x=W-padX;
    const pos=widths.map((w,i)=>{ const cx=x-w/2; x-=w+(i<widths.length-1?gx:0); return cx; }).reverse();
    return pos;
  };
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const sp=st.current.x; if(!REDUCED) sp.step(dt); else { sp.x=sp.target; sp.v=0; }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(base,0,0);
    const pos=layout();
    const widths=links.map(l=>measure(l,font));
    const i=Math.min(links.length-1,Math.max(0,sp.x));
    // active pill interpolates between positions
    const i0=Math.floor(i), i1=Math.min(links.length-1,i0+1), fr=i-i0;
    const px=pos[i0]+(pos[i1]-pos[i0])*fr;
    const pw=(widths[i0]+(widths[i1]-widths[i0])*fr)+20*DPR;
    surf.s.setTransform(1,0,0,1,0,0); surf.s.clearRect(0,0,W,H); surf.s.drawImage(base,0,0);
    surf.glass4({sdf:sdfRR(px,H/2,pw/2,15*DPR,15*DPR),x0:px-pw/2-18,y0:H/2-15*DPR-18,x1:px+pw/2+18,y1:H/2+15*DPR+18,
      et:8*DPR,refrRim:40,...CAP_SEL});
    ctx.drawImage(surf.sc,0,0);
    ctx.textBaseline='middle';
    ctx.font=brandFont; ctx.textAlign='left'; ctx.fillStyle=WHITE;
    ctx.fillText(brand,padX,H/2);
    ctx.font=font; ctx.textAlign='center';
    links.forEach((l,k)=>{
      ctx.fillStyle=WHITE; ctx.fillText(l,pos[k],H/2);
      const w=sstep(1-Math.abs(k-i));
      if(w>0.01){ ctx.save(); ctx.globalAlpha=w; ctx.fillStyle=LIME; ctx.fillText(l,pos[k],H/2); ctx.restore(); }
    });
  });
  return <canvas ref={cvRef} role="navigation" aria-label="main" tabIndex={0}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer'}}
    onPointerDown={(e)=>{
      const r=cvRef.current!.getBoundingClientRect();
      const px=(e.clientX-r.left)*DPR;
      const pos=layout();
      let best=0,bd=1e9; pos.forEach((p,k)=>{const d=Math.abs(px-p); if(d<bd){bd=d;best=k;}});
      if(bd<60*DPR){ setAct(links[best]); onSelect?.(links[best]); }
    }}
    onKeyDown={(e)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(d){e.preventDefault();
      const k=Math.min(links.length-1,Math.max(0,links.indexOf(act)+d)); setAct(links[k]); onSelect?.(links[k]);}}}/>;
}

// ---------------------------------------------------------------- GlassStepper
export function GlassStepper({steps,current,onSelect}:{
  steps:string[]; current?:number; onSelect?:(i:number)=>void;
}){
  const [cur,setCur]=useState(current??0);
  useEffect(()=>{ if(current!==undefined) setCur(current); },[current]);
  const cssW=300, cssH=88, W=cssW*DPR, H=cssH*DPR;
  const cvRef=useRef<HTMLCanvasElement>(null);
  const surfRef=useRef<GlassSurface|null>(null);
  const baseRef=useRef<HTMLCanvasElement|null>(null);
  const st=useRef({x:new Spring(cur)});
  useEffect(()=>{ st.current.x.set(cur); },[cur]);
  const n=steps.length, CY=34*DPR, R=13*DPR;
  const stepX=(i:number)=>W/2+(i-(n-1)/2)*((W-80*DPR)/Math.max(1,n-1));
  useEffect(()=>{
    const cv=cvRef.current!; cv.width=W; cv.height=H;
    surfRef.current=new GlassSurface(W,H);
    bake(surfRef.current,W,H,16*DPR);
    baseRef.current=document.createElement('canvas'); baseRef.current.width=W; baseRef.current.height=H;
    baseRef.current.getContext('2d')!.drawImage(surfRef.current.sc,0,0);
  },[W,H]);
  useRaf((dt)=>{
    const surf=surfRef.current, base=baseRef.current, cv=cvRef.current; if(!surf||!base||!cv) return;
    const sp=st.current.x; if(!REDUCED) sp.step(dt); else { sp.x=sp.target; sp.v=0; }
    const pos=Math.min(n-1,Math.max(0,sp.x));
    const ctx=cv.getContext('2d')!;
    // step discs: glass circles drawn cumulatively, lime tint for done/current
    surf.s.setTransform(1,0,0,1,0,0); surf.s.clearRect(0,0,W,H); surf.s.drawImage(base,0,0);
    steps.forEach((_,k)=>{
      const x=stepX(k);
      const done=k<pos, cur_=Math.abs(k-pos)<0.5;
      surf.glass4({sdf:sdfCirc(x,CY,R),x0:x-R-18,y0:CY-R-18,x1:x+R+18,y1:CY+R+18,
        et:8*DPR,refrRim:36,...CAP_SEL,
        tint:done||cur_?[183,226,90]:[150,155,165],tintMix:done||cur_?0.5:0.14});
    });
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // connector track
    ctx.strokeStyle='rgba(255,255,255,0.45)'; ctx.lineWidth=2.5*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(stepX(0),CY); ctx.lineTo(stepX(n-1),CY); ctx.stroke();
    // lime progress up to current position
    ctx.strokeStyle='rgb(183,226,90)';
    ctx.beginPath(); ctx.moveTo(stepX(0),CY); ctx.lineTo(stepX(pos),CY); ctx.stroke();
    ctx.textAlign='center'; ctx.textBaseline='middle';
    steps.forEach((s,k)=>{
      const x=stepX(k);
      const done=k<pos, cur_=Math.abs(k-pos)<0.5;
      ctx.font=`500 ${10.5*DPR}px ${FONT}`;
      ctx.fillStyle=done||cur_?LIME:WHITE;
      ctx.fillText(String(k+1),x,CY);
      ctx.font=`500 ${10*DPR}px ${FONT}`;
      ctx.fillText(s,x,CY+30*DPR);
    });
  });
  return <canvas ref={cvRef} role="list" aria-label="steps" tabIndex={0}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer'}}
    onPointerDown={(e)=>{
      const r=cvRef.current!.getBoundingClientRect();
      const px=(e.clientX-r.left)*DPR;
      let best=0,bd=1e9; for(let k=0;k<n;k++){const d=Math.abs(px-stepX(k)); if(d<bd){bd=d;best=k;}}
      setCur(best); onSelect?.(best);
    }}
    onKeyDown={(e)=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(d){e.preventDefault();
      const k=Math.min(n-1,Math.max(0,cur+d)); setCur(k); onSelect?.(k);}}}/>;
}
