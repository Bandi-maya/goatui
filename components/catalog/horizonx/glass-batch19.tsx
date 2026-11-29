// @ts-nocheck
// GOAT UI glass batch 19 (own code) - date field popover, color swatch row, shipping tracker, referral card, onboarding checklist, shortcut list, chat attachment row, quote builder.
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

// ---------------------------------------------------------------- GlassDateField
export function GlassDateField({label:fl='Session date',initial='Dec 12, 2026',onPick,maxWidth=300,ariaLabel='date field'}:{
  label?:string; initial?:string; onPick?:(d:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [open,setOpen]=useState(false);
  const [picked,setPicked]=useState(12);
  const cssH=54+(open?200:0), W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({open:new Spring(0)});
  useEffect(()=>{ st.current.open.set(open?1:0); Spring.version++; },[open]);
  const firstWd=2, days=31; // December 2026 starts Tuesday
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,27*DPR,W/2-3*DPR,24*DPR,12*DPR),x0:0,y0:3*DPR,x1:W,y1:51*DPR,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    const t=st.current.open.x;
    if(t>0.02){
      const mh=188*Math.min(1,t*1.4);
      surf.glass4({sdf:sdfRR(W/2,(58+mh/2)*DPR,W/2-3*DPR,mh/2*DPR,10*DPR),x0:0,y0:58*DPR,x1:W,y1:(58+mh)*DPR,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,16*DPR,16*DPR,`500 9.5px ${FONT}`,MUT,0.9);
    label(ctx,'Dec '+picked+', 2026',16*DPR,36*DPR,`600 13px ${FONT}`,INK,1);
    // calendar glyph
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.5*DPR;
    roundRectPath(ctx,(cssW-34)*DPR,20*DPR,18*DPR,16*DPR,3*DPR); ctx.stroke();
    ctx.beginPath(); ctx.moveTo((cssW-34)*DPR,25*DPR); ctx.lineTo((cssW-16)*DPR,25*DPR); ctx.stroke(); ctx.restore();
    if(t>0.5){
      label(ctx,'December 2026',16*DPR,74*DPR,`600 11.5px ${FONT}`,INK,1);
      const cell=(cssW-32)/7;
      ['M','T','W','T','F','S','S'].forEach((w,i)=>label(ctx,w,(16+i*cell+cell/2)*DPR,92*DPR,`600 8.5px ${FONT}`,MUT,0.8,'center'));
      for(let d=1;d<=days;d++){
        const idx=firstWd+d-1, r=Math.floor(idx/7), c=idx%7;
        const cx=(16+c*cell+cell/2)*DPR, cy=(104+r*24+12)*DPR;
        const on=d===picked;
        if(on){ ctx.save(); ctx.fillStyle=OLIVE;
          ctx.beginPath(); ctx.arc(cx,cy,10*DPR,0,Math.PI*2); ctx.fill(); ctx.restore(); }
        label(ctx,String(d),cx,cy,`${on?'600':'400'} 10.5px ${FONT}`,on?WHITE:INK,1,'center');
      }
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-expanded={open} aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y<54){ setOpen(v=>!v); return; }
        if(open&&y>104){
          const cell=(cssW-32)/7;
          const c=Math.floor((x-16)/cell), r=Math.floor((y-104)/24);
          const d=r*7+c-firstWd+1;
          if(d>=1&&d<=days&&c>=0&&c<7){ setPicked(d); onPick?.(d); Spring.version++; }
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSwatchRow
export function GlassSwatchRow({label:fl='Album linen',swatches=[{n:'Oat',c:'#d8cfc0'},{n:'Sage',c:'#9fb6cc'},{n:'Slate',c:'#8a97a0'},{n:'Clay',c:'#c0a488'},{n:'Charcoal',c:'#5a5e63'}],initial=1,onPick,ariaLabel='color swatches'}:{
  label?:string; swatches?:{n:string;c:string}[]; initial?:number; onPick?:(i:number)=>void; ariaLabel?:string;
}){
  const [sel,setSel]=useState(initial);
  const r=16, gap=12;
  const cssW=24+swatches.length*(r*2+gap)+8, cssH=78, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef<{[k:string]:Spring}>({});
  swatches.forEach((_,i)=>{ if(!st.current['s'+i]) st.current['s'+i]=new Spring(i===sel?1:0); });
  useEffect(()=>{ swatches.forEach((_,i)=>st.current['s'+i].set(i===sel?1:0)); Spring.version++; },[sel,swatches]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,14*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,14*DPR,16*DPR,`500 10px ${FONT}`,MUT,0.9);
    label(ctx,swatches[sel].n,W-14*DPR,16*DPR,`600 10.5px ${FONT}`,INK,1,'right');
    swatches.forEach((sw,i)=>{
      const cx=(16+r+i*(r*2+gap))*DPR, cy=44*DPR;
      const k=st.current['s'+i].x;
      ctx.save(); ctx.fillStyle=sw.c;
      ctx.beginPath(); ctx.arc(cx,cy,r*DPR,0,Math.PI*2); ctx.fill();
      // gloss
      const g=ctx.createLinearGradient(cx-r*DPR,cy-r*DPR,cx+r*DPR,cy+r*DPR);
      g.addColorStop(0,'rgba(255,255,255,0.35)'); g.addColorStop(0.5,'rgba(255,255,255,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(cx,cy,r*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      if(k>0.03){
        ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=(1.5+k)*DPR; ctx.globalAlpha=k;
        ctx.beginPath(); ctx.arc(cx,cy,(r+4)*DPR,0,Math.PI*2); ctx.stroke(); ctx.restore();
      }
    });
  });
  return <canvas ref={cvRef} role="radiogroup" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=Math.round((x-16-r)/(r*2+gap));
      if(i>=0&&i<swatches.length){ setSel(i); onPick?.(i); }
    }}/>;
}

// ---------------------------------------------------------------- GlassShippingTracker
export function GlassShippingTracker({carrier='UPS',tracking='1Z 8842 03',steps=[{t:'Label created',done:true},{t:'Picked up',done:true},{t:'In transit',done:true},{t:'Out for delivery',done:false},{t:'Delivered',done:false}],maxWidth=340,ariaLabel='tracking'}:{
  carrier?:string; tracking?:string; steps?:{t:string;done:boolean}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,280);
  const cssH=104, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const done=steps.filter(s2=>s2.done).length;
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,carrier+' · '+tracking,16*DPR,22*DPR,`500 10.5px ${FONT}`,MUT,0.95);
    label(ctx,steps[done-1]?.t||'Pending',W-16*DPR,22*DPR,`600 11px ${FONT}`,OLIVE,1,'right');
    // horizontal stepper
    const x0=24*DPR, x1=W-24*DPR, sy=56*DPR;
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.3)'; ctx.lineWidth=2*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(x0,sy); ctx.lineTo(x1,sy); ctx.stroke();
    const prog=(done-1)/(steps.length-1);
    ctx.strokeStyle=OLIVE; ctx.beginPath(); ctx.moveTo(x0,sy); ctx.lineTo(x0+(x1-x0)*prog,sy); ctx.stroke(); ctx.restore();
    steps.forEach((sp,i)=>{
      const cx=x0+(x1-x0)*i/(steps.length-1);
      ctx.save();
      if(sp.done){ ctx.fillStyle=OLIVE; ctx.beginPath(); ctx.arc(cx,sy,5*DPR,0,Math.PI*2); ctx.fill(); }
      else { ctx.fillStyle='#ece7df'; ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR;
        ctx.beginPath(); ctx.arc(cx,sy,4.4*DPR,0,Math.PI*2); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    });
    // labels under first/current/last
    label(ctx,steps[0].t,x0,78*DPR,`400 8.5px ${FONT}`,MUT,0.9,'left');
    label(ctx,steps[done-1]?.t||'',x0+(x1-x0)*prog,78*DPR,`600 8.5px ${FONT}`,OLIVE,1,'center');
    label(ctx,steps[steps.length-1].t,x1,78*DPR,`400 8.5px ${FONT}`,MUT,0.9,'right');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="img" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassReferralCard
export function GlassReferralCard({code='ELENA50',reward='$50 credit',onShare,maxWidth=300,ariaLabel='referral'}:{
  code?:string; reward?:string; onShare?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=120, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [copied,setCopied]=useState(false);
  const st=useRef({c:new Spring(0)});
  useEffect(()=>{ st.current.c.set(copied?1:0); Spring.version++; },[copied]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Give $50, get $50',16*DPR,24*DPR,`600 13px ${FONT}`,INK,1);
    label(ctx,'Your code earns '+reward+' per booking.',16*DPR,42*DPR,`400 10.5px ${FONT}`,MUT,1);
    // code plate
    ctx.save(); ctx.setLineDash([5*DPR,4*DPR]); ctx.strokeStyle='rgba(232,238,246,0.55)'; ctx.lineWidth=1.3*DPR;
    roundRectPath(ctx,16*DPR,58*DPR,110*DPR,32*DPR,8*DPR); ctx.stroke(); ctx.restore();
    label(ctx,code,71*DPR,74*DPR,`600 13px ${FONT}`,OLIVE,1,'center');
    // share button
    const k=st.current.c.x;
    ctx.save(); ctx.fillStyle=k>0.5?OLIVE:LIME;
    roundRectPath(ctx,138*DPR,58*DPR,64*DPR,32*DPR,16*DPR); ctx.fill(); ctx.restore();
    label(ctx,k>0.5?'Copied':'Copy',170*DPR,74*DPR,`600 10.5px ${FONT}`,k>0.5?WHITE:OLIVE,1,'center');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(x>138&&x<202&&y>58&&y<90){
          try{ navigator.clipboard?.writeText(code); }catch{}
          setCopied(true); onShare?.(); setTimeout(()=>setCopied(false),1400);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassChecklist
export function GlassChecklist({title='Setup checklist',items=[{t:'Connect Stripe',done:true},{t:'Brand your gallery',done:true},{t:'Set delivery defaults',done:true},{t:'Invite a client',done:false},{t:'Publish first gallery',done:false}],onToggle,maxWidth=320,ariaLabel='checklist'}:{
  title?:string; items?:{t:string;done:boolean}[]; onToggle?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [list,setList]=useState(items);
  const rowH=36, cssH=48+list.length*rowH+30, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef<{[k:string]:Spring}>({});
  list.forEach((_,i)=>{ if(!st.current['i'+i]) st.current['i'+i]=new Spring(list[i].done?1:0); });
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const doneN=list.filter(i=>i.done).length;
    label(ctx,title,16*DPR,24*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,doneN+'/'+list.length,W-16*DPR,24*DPR,`600 11px ${FONT}`,OLIVE,1,'right');
    // progress bar
    ctx.save(); ctx.fillStyle='rgba(232,238,246,0.2)';
    roundRectPath(ctx,16*DPR,36*DPR,(cssW-32)*DPR,4*DPR,2*DPR); ctx.fill();
    ctx.fillStyle=OLIVE;
    roundRectPath(ctx,16*DPR,36*DPR,(cssW-32)*DPR*doneN/list.length,4*DPR,2*DPR); ctx.fill(); ctx.restore();
    list.forEach((it,i)=>{
      const cy=(52+i*rowH+rowH/2)*DPR;
      const k=st.current['i'+i].x;
      ctx.save(); ctx.strokeStyle=it.done?OLIVE:MUT; ctx.lineWidth=1.4*DPR;
      roundRectPath(ctx,16*DPR,cy-8*DPR,16*DPR,16*DPR,5*DPR); ctx.stroke();
      if(k>0.3) check(ctx,24*DPR,cy,9*DPR,OLIVE);
      ctx.restore();
      label(ctx,it.t,42*DPR,cy,`${it.done?'400':'500'} 11.5px ${FONT}`,it.done?MUT:INK,it.done?0.7:1);
      if(it.done){
        ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1*DPR; ctx.globalAlpha=0.6;
        const tw=ctx.measureText(it.t).width;
        ctx.beginPath(); ctx.moveTo(42*DPR,cy); ctx.lineTo(42*DPR+tw,cy); ctx.stroke(); ctx.restore();
      }
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const i=Math.floor((e.clientY-rc.top-52)/rowH);
        if(i>=0&&i<list.length){
          const nl=list.map((it,k)=>k===i?{...it,done:!it.done}:it);
          setList(nl); st.current['i'+i].set(nl[i].done?1:0); Spring.version++;
          onToggle?.(i);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassShortcutList
export function GlassShortcutList({title='Shortcuts',rows=[{a:'New gallery',k:['⌘','N']},{a:'Upload photos',k:['⌘','U']},{a:'Share gallery',k:['⌘','S']},{a:'Command palette',k:['⌘','K']}],maxWidth=300,ariaLabel='shortcuts'}:{
  title?:string; rows?:{a:string;k:string[]}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=36, cssH=42+rows.length*rowH+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,title,16*DPR,23*DPR,`600 12px ${FONT}`,INK,1);
    rows.forEach((r,i)=>{
      const cy=(42+i*rowH+rowH/2)*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,(42+i*rowH)*DPR); ctx.lineTo(W-14*DPR,(42+i*rowH)*DPR); ctx.stroke(); ctx.restore(); }
      label(ctx,r.a,16*DPR,cy,`500 11.5px ${FONT}`,INK,1);
      // keycaps right-aligned
      let x=W-14*DPR;
      ctx.font=`600 10.5px ${FONT}`;
      for(let k2=r.k.length-1;k2>=0;k2--){
        const kw=ctx.measureText(r.k[k2]).width+12*DPR;
        x-=kw;
        ctx.save(); ctx.fillStyle='rgba(246,247,248,0.85)';
        roundRectPath(ctx,x,cy-10*DPR,kw,20*DPR,5*DPR); ctx.fill();
        ctx.strokeStyle='rgba(232,238,246,0.4)'; ctx.lineWidth=1*DPR;
        roundRectPath(ctx,x+0.5*DPR,cy-9.5*DPR,kw-1*DPR,19*DPR,4.5*DPR); ctx.stroke(); ctx.restore();
        label(ctx,r.k[k2],x+kw/2,cy,`600 10.5px ${FONT}`,INK,1,'center');
        x-=6*DPR;
      }
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassAttachmentRow
export function GlassAttachmentRow({files=[{n:'contract.pdf',s:'1.2 MB',k:'doc'},{n:'lakeside-04.raw',s:'48 MB',k:'img',p:64}],maxWidth=340,onRemove,ariaLabel='attachments'}:{
  files?:{n:string;s:string;k:string;p?:number}[]; maxWidth?:number; onRemove?:(i:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const rowH=44, cssH=10+files.length*rowH+6, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    files.forEach((f,i)=>{
      const y=(10+i*rowH)*DPR, cy=y+rowH/2*DPR;
      // file thumb
      ctx.save();
      if(f.k==='img'){
        const g=ctx.createLinearGradient(14*DPR,y,58*DPR,y+36*DPR);
        g.addColorStop(0,'#b8c4c9'); g.addColorStop(1,'#9fb6cc');
        ctx.fillStyle=g;
      } else ctx.fillStyle='rgba(122,106,83,0.25)';
      roundRectPath(ctx,14*DPR,y+4*DPR,34*DPR,34*DPR,6*DPR); ctx.fill(); ctx.restore();
      if(f.k!=='img') label(ctx,'PDF',31*DPR,cy,`600 8.5px ${FONT}`,'#6b5c40',1,'center');
      label(ctx,f.n,58*DPR,cy-7*DPR,`500 11px ${FONT}`,INK,1);
      if(f.p!==undefined&&f.p<100){
        ctx.save(); ctx.fillStyle='rgba(232,238,246,0.22)';
        roundRectPath(ctx,58*DPR,cy+4*DPR,(cssW-130)*DPR,3.5*DPR,1.75*DPR); ctx.fill();
        ctx.fillStyle=AMBER;
        roundRectPath(ctx,58*DPR,cy+4*DPR,(cssW-130)*DPR*f.p/100,3.5*DPR,1.75*DPR); ctx.fill(); ctx.restore();
      } else {
        label(ctx,f.s,58*DPR,cy+8*DPR,`400 9px ${FONT}`,MUT,0.9);
      }
      // remove x
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR; ctx.lineCap='round'; ctx.globalAlpha=0.8;
      const xx=(cssW-24)*DPR;
      ctx.beginPath(); ctx.moveTo(xx-3.5*DPR,cy-3.5*DPR); ctx.lineTo(xx+3.5*DPR,cy+3.5*DPR);
      ctx.moveTo(xx+3.5*DPR,cy-3.5*DPR); ctx.lineTo(xx-3.5*DPR,cy+3.5*DPR); ctx.stroke(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const i=Math.floor((y-10)/rowH);
        if(i>=0&&i<files.length&&x>cssW-40) onRemove?.(i);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassQuoteBuilder
export function GlassQuoteBuilder({packages=[{n:'Mini',p:250,desc:'30 min · 15 edits'},{n:'Signature',p:450,desc:'2 h · 40 edits'},{n:'Full day',p:1200,desc:'8 h · 120 edits'}],initial=1,onChange,maxWidth=340,ariaLabel='quote builder'}:{
  packages?:{n:string;p:number;desc:string}[]; initial?:number; onChange?:(i:number,total:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,280);
  const [sel,setSel]=useState(initial);
  const [album,setAlbum]=useState(false);
  const albumPrice=180;
  const cardW=(cssW-24-2*10)/3;
  const cssH=16+86+14+30+40, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({sel:new Spring(initial)});
  useEffect(()=>{ st.current.sel.set(sel); Spring.version++; },[sel]);
  const total=packages[sel].p+(album?albumPrice:0);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    packages.forEach((p,i)=>{
      const x=(12+i*(cardW+10))*DPR, y=16*DPR;
      const on=i===sel;
      ctx.save();
      if(on){ ctx.fillStyle='rgba(216,246,90,0.9)'; }
      else ctx.fillStyle='rgba(246,247,248,0.6)';
      roundRectPath(ctx,x,y,cardW*DPR,86*DPR,9*DPR); ctx.fill();
      ctx.strokeStyle=on?OLIVE:'rgba(60,60,60,0.12)'; ctx.lineWidth=(on?1.6:1)*DPR;
      roundRectPath(ctx,x+0.5*DPR,y+0.5*DPR,cardW*DPR-1*DPR,85*DPR,8.5*DPR); ctx.stroke(); ctx.restore();
      label(ctx,p.n,x+cardW/2*DPR,y+20*DPR,`600 11px ${FONT}`,INK,1,'center');
      label(ctx,'$'+p.p,x+cardW/2*DPR,y+42*DPR,`600 14px ${FONT}`,on?OLIVE:INK,1,'center');
      label(ctx,p.desc,x+cardW/2*DPR,y+62*DPR,`400 8.5px ${FONT}`,MUT,1,'center');
    });
    // album add-on
    const ay=116*DPR;
    ctx.save(); ctx.strokeStyle=album?OLIVE:MUT; ctx.lineWidth=1.3*DPR;
    roundRectPath(ctx,14*DPR,ay,14*DPR,14*DPR,4*DPR); ctx.stroke();
    if(album) check(ctx,21*DPR,ay+7*DPR,8*DPR,OLIVE);
    ctx.restore();
    label(ctx,'Linen album +$'+albumPrice,38*DPR,ay+7*DPR,`500 11px ${FONT}`,INK,1);
    // total
    label(ctx,'Estimate',16*DPR,156*DPR,`500 10.5px ${FONT}`,MUT,0.95);
    label(ctx,'$'+total,W-16*DPR,156*DPR,`600 17px ${FONT}`,INK,1,'right');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y>=112&&y<=134&&x<160){ setAlbum(v=>!v); Spring.version++; return; }
        if(y<102){
          const i=Math.floor((x-12)/(cardW+10));
          if(i>=0&&i<packages.length&&(x-12-i*(cardW+10))<=cardW){ setSel(i); onChange?.(i,total); }
        }
      }}/>
  </div>;
}
