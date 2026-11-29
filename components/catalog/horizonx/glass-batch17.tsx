// @ts-nocheck
// GOAT UI glass batch 17 (own code) - booking slots, share-link row, version history, image cropper, review card, storage meter, payment method row, status badges.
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

// ---------------------------------------------------------------- GlassBookingSlots
export function GlassBookingSlots({day='Fri, Dec 12',slots=[{t:'9:00',free:true},{t:'10:30',free:false},{t:'12:00',free:true},{t:'14:00',free:true},{t:'15:30',free:false},{t:'17:00',free:true}],onPick,maxWidth=340,ariaLabel='booking slots'}:{
  day?:string; slots?:{t:string;free:boolean}[]; onPick?:(t:string)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(-1);
  const cols=3, rows=Math.ceil(slots.length/cols);
  const cssH=44+rows*44+10, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({sel:new Spring(-1)});
  useEffect(()=>{ st.current.sel.set(sel); Spring.version++; },[sel]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,day,16*DPR,24*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,sel>=0?slots[sel].t+' selected':'Pick a time',W-16*DPR,24*DPR,`500 10px ${FONT}`,sel>=0?OLIVE:MUT,1,'right');
    const gw=(cssW-32-(cols-1)*10)/cols;
    slots.forEach((s2,i)=>{
      const cx=16+(i%cols)*(gw+10), cy=44+Math.floor(i/cols)*44;
      const on=i===sel;
      ctx.save();
      if(on){ ctx.fillStyle=LIME; roundRectPath(ctx,cx*DPR,cy*DPR,gw*DPR,34*DPR,9*DPR); ctx.fill(); }
      else if(s2.free){ ctx.strokeStyle='rgba(232,238,246,0.4)'; ctx.lineWidth=1*DPR; roundRectPath(ctx,cx*DPR+0.5*DPR,cy*DPR+0.5*DPR,(gw-1)*DPR,33*DPR,8.5*DPR); ctx.stroke(); }
      else { ctx.fillStyle='rgba(232,238,246,0.12)'; roundRectPath(ctx,cx*DPR,cy*DPR,gw*DPR,34*DPR,9*DPR); ctx.fill(); }
      ctx.restore();
      label(ctx,s2.t,(cx+gw/2)*DPR,(cy+17)*DPR,`${on?'600':'500'} 11px ${FONT}`,on?OLIVE:(s2.free?INK:MUT),s2.free?1:0.55,'center');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="listbox" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const gw=(cssW-32-(cols-1)*10)/cols;
        const c=Math.floor((x-16)/(gw+10)), r=Math.floor((y-44)/44);
        const i=r*cols+c;
        if(i>=0&&i<slots.length&&slots[i].free&&c>=0&&c<cols){ setSel(i); onPick?.(slots[i].t); }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassShareLinkRow
export function GlassShareLinkRow({url='lumen.studio/g/lakeside-04',maxWidth=340,ariaLabel='share link'}:{
  url?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [copied,setCopied]=useState(false);
  const cssH=52, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({copied:new Spring(0)});
  useEffect(()=>{ st.current.copied.set(copied?1:0); Spring.version++; },[copied]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // link glyph
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(22*DPR,H/2-3*DPR,5*DPR,Math.PI*0.6,Math.PI*1.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(30*DPR,H/2+3*DPR,5*DPR,Math.PI*1.6,Math.PI*0.9); ctx.stroke(); ctx.restore();
    // url clipped
    ctx.save(); ctx.beginPath(); ctx.rect(44*DPR,0,(cssW-140)*DPR,H); ctx.clip();
    label(ctx,url,44*DPR,H/2,`400 11.5px ${FONT}`,INK,1); ctx.restore();
    // copy button
    const k=st.current.copied.x;
    const bw=58*DPR, bx=W-14*DPR-bw, by=H/2-14*DPR;
    ctx.save(); ctx.fillStyle=k>0.5?OLIVE:LIME;
    roundRectPath(ctx,bx,by,bw,28*DPR,14*DPR); ctx.fill(); ctx.restore();
    if(k>0.5){
      ctx.save(); ctx.strokeStyle=WHITE; ctx.lineWidth=1.8*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      const cx=bx+bw/2;
      ctx.beginPath(); ctx.moveTo(cx-5*DPR,H/2); ctx.lineTo(cx-1*DPR,H/2+4*DPR); ctx.lineTo(cx+6*DPR,H/2-4*DPR); ctx.stroke(); ctx.restore();
    } else {
      label(ctx,'Copy',bx+bw/2,H/2,`600 10.5px ${FONT}`,OLIVE,1,'center');
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left;
        if(x>cssW-14-58){
          try{ navigator.clipboard?.writeText('https://'+url); }catch{}
          setCopied(true); setTimeout(()=>setCopied(false),1400);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassVersionHistory
export function GlassVersionHistory({versions=[{v:'v12',d:'Color grade B',t:'Today 09:41',cur:true},{v:'v11',d:'Skin retouch pass',t:'Yesterday',cur:false},{v:'v10',d:'First client proof',t:'Nov 24',cur:false}],onRestore,maxWidth=320,ariaLabel='version history'}:{
  versions?:{v:string;d:string;t:string;cur:boolean}[]; onRestore?:(v:string)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=42, cssH=44+versions.length*rowH+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(-1);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Version history',16*DPR,24*DPR,`600 12px ${FONT}`,INK,1);
    versions.forEach((v,i)=>{
      const y=(44+i*rowH)*DPR, cy=y+rowH/2*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,y); ctx.lineTo(W-14*DPR,y); ctx.stroke(); ctx.restore(); }
      // version badge
      ctx.save(); ctx.fillStyle=v.cur?OLIVE:'rgba(232,238,246,0.20)';
      roundRectPath(ctx,16*DPR,cy-10*DPR,30*DPR,20*DPR,6*DPR); ctx.fill(); ctx.restore();
      label(ctx,v.v,31*DPR,cy,`600 10px ${FONT}`,v.cur?WHITE:INK,1,'center');
      label(ctx,v.d,56*DPR,cy-7*DPR,`500 11px ${FONT}`,INK,1);
      label(ctx,v.t,56*DPR,cy+8*DPR,`400 9px ${FONT}`,MUT,0.9);
      if(v.cur) label(ctx,'Current',W-16*DPR,cy,`600 10px ${FONT}`,OLIVE,1,'right');
      else label(ctx,'Restore',W-16*DPR,cy,`${i===hov?'600':'500'} 10px ${FONT}`,i===hov?OLIVE:MUT,1,'right');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const i=Math.floor((e.clientY-rc.top-44)/rowH);
        const ni=i>=0&&i<versions.length?i:-1;
        if(ni!==hov){ setHov(ni); Spring.version++; }
      }}
      onPointerLeave={()=>{ setHov(-1); Spring.version++; }}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const i=Math.floor((y-44)/rowH);
        if(i>=0&&i<versions.length&&!versions[i].cur&&x>cssW-90) onRestore?.(versions[i].v);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassImageCropper
export function GlassImageCropper({ratio='4:5',onApply,maxWidth=300,ariaLabel='crop image'}:{
  ratio?:string; onApply?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=260, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [crop,setCrop]=useState({x:0.14,y:0.10,w:0.72,h:0.66});
  const drag=useRef<string|null>(null);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const ix=12*DPR, iy=12*DPR, iw=(cssW-24)*DPR, ih=(cssH-56)*DPR;
    // photo stand-in: soft diagonal gradient (own art)
    const g=ctx.createLinearGradient(ix,iy,ix+iw,iy+ih);
    g.addColorStop(0,'#b8c4c9'); g.addColorStop(0.5,'#d8cfc0'); g.addColorStop(1,'#9fb6cc');
    ctx.save(); roundRectPath(ctx,ix,iy,iw,ih,6*DPR); ctx.clip();
    ctx.fillStyle=g; ctx.fillRect(ix,iy,iw,ih);
    // dim outside crop
    const cx=ix+crop.x*iw, cy=iy+crop.y*ih, cw=crop.w*iw, ch=crop.h*ih;
    ctx.fillStyle='rgba(40,42,46,0.45)';
    ctx.fillRect(ix,iy,iw,cy-iy); ctx.fillRect(ix,cy+ch,iw,iy+ih-cy-ch);
    ctx.fillRect(ix,cy,cx-ix,ch); ctx.fillRect(cx+cw,cy,ix+iw-cx-cw,ch);
    ctx.restore();
    // crop frame
    ctx.save(); ctx.strokeStyle='rgba(246,247,248,0.95)'; ctx.lineWidth=1.6*DPR;
    ctx.strokeRect(cx,cy,cw,ch);
    // rule of thirds
    ctx.globalAlpha=0.5; ctx.lineWidth=1*DPR;
    ctx.beginPath();
    for(let i=1;i<3;i++){ ctx.moveTo(cx+cw*i/3,cy); ctx.lineTo(cx+cw*i/3,cy+ch); ctx.moveTo(cx,cy+ch*i/3); ctx.lineTo(cx+cw,cy+ch*i/3); }
    ctx.stroke(); ctx.restore();
    // corner handles
    ctx.save(); ctx.fillStyle='#f6f7f8';
    for(const [hx,hy] of [[cx,cy],[cx+cw,cy],[cx,cy+ch],[cx+cw,cy+ch]] as const){
      ctx.beginPath(); ctx.arc(hx,hy,5*DPR,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
    label(ctx,ratio,ix+6*DPR,iy+12*DPR,`600 9.5px ${FONT}`,WHITE,0.95);
    // apply pill
    ctx.save(); ctx.fillStyle=LIME;
    roundRectPath(ctx,W-14*DPR-64*DPR,(cssH-36)*DPR,64*DPR,26*DPR,13*DPR); ctx.fill(); ctx.restore();
    label(ctx,'Apply',W-14*DPR-32*DPR,(cssH-23)*DPR,`600 10.5px ${FONT}`,OLIVE,1,'center');
    label(ctx,'Drag corners to reframe',14*DPR,(cssH-23)*DPR,`400 10px ${FONT}`,MUT,0.9);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="application" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'crosshair',touchAction:'none'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y>cssH-40&&x>cssW-90){ onApply?.(); return; }
        const iw2=cssW-24, ih2=cssH-56;
        const cx=12+crop.x*iw2, cy=12+crop.y*ih2, cw=crop.w*iw2, ch=crop.h*ih2;
        const near=(hx:number,hy:number)=>Math.hypot(x-hx,y-hy)<16;
        if(near(cx,cy)) drag.current='tl';
        else if(near(cx+cw,cy)) drag.current='tr';
        else if(near(cx,cy+ch)) drag.current='bl';
        else if(near(cx+cw,cy+ch)) drag.current='br';
        else if(x>cx&&x<cx+cw&&y>cy&&y<cy+ch) drag.current='move';
        if(drag.current) (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e)=>{
        if(!drag.current) return;
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const iw2=cssW-24, ih2=cssH-56;
        const nx=(x-12)/iw2, ny=(y-12)/ih2;
        setCrop(c0=>{
          let {x:cx2,y:cy2,w:cw2,h:ch2}=c0;
          if(drag.current==='move'){ cx2=Math.min(0.95-cw2,Math.max(0.02,cx2+ (nx-(cx2+cw2/2))*0.2)); cy2=Math.min(0.95-ch2,Math.max(0.02,cy2+(ny-(cy2+ch2/2))*0.2)); }
          else {
            const ex=cx2+cw2, ey=cy2+ch2;
            if(drag.current==='tl'){ cx2=Math.min(ex-0.15,nx); cy2=Math.min(ey-0.15,ny); }
            if(drag.current==='tr'){ cw2=Math.max(0.15,nx-cx2); cy2=Math.min(ey-0.15,ny); }
            if(drag.current==='bl'){ cx2=Math.min(ex-0.15,nx); ch2=Math.max(0.15,ny-cy2); }
            if(drag.current==='br'){ cw2=Math.max(0.15,nx-cx2); ch2=Math.max(0.15,ny-cy2); }
            if(drag.current==='tl'||drag.current==='bl') cw2=ex-cx2;
            if(drag.current==='tl'||drag.current==='tr') ch2=ey-cy2;
          }
          return {x:cx2,y:cy2,w:cw2,h:ch2};
        });
        Spring.version++;
      }}
      onPointerUp={()=>{ drag.current=null; }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassReviewCard
export function GlassReviewCard({name='Elena Marsh',role='Wedding client',stars=5,quote='The gallery felt like reliving the day. Every frame was keepable, and the selects process took minutes.',maxWidth=320,ariaLabel='review'}:{
  name?:string; role?:string; stars?:number; quote?:string; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=150, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const starPath=(ctx:CanvasRenderingContext2D,cx:number,cy:number,r:number)=>{
    ctx.beginPath();
    for(let i=0;i<10;i++){
      const rr=i%2===0?r:r*0.45, a=-Math.PI/2+i*Math.PI/5;
      const px=cx+Math.cos(a)*rr, py=cy+Math.sin(a)*rr;
      i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);
    }
    ctx.closePath();
  };
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // disclosed placeholder avatar: tonal disc + initials
    ctx.save(); ctx.fillStyle='#7a6a53';
    ctx.beginPath(); ctx.arc(34*DPR,34*DPR,18*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    label(ctx,'EM',34*DPR,34*DPR,`600 11px ${FONT}`,WHITE,1,'center');
    label(ctx,name,62*DPR,27*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,role,62*DPR,43*DPR,`400 10px ${FONT}`,MUT,1);
    for(let i=0;i<5;i++){
      ctx.save();
      if(i<stars){ ctx.fillStyle=OLIVE; starPath(ctx,(cssW-20-i*16)*DPR,30*DPR,6.4*DPR); ctx.fill(); }
      else { ctx.strokeStyle=MUT; ctx.lineWidth=1.1*DPR; starPath(ctx,(cssW-20-i*16)*DPR,30*DPR,6.4*DPR); ctx.stroke(); }
      ctx.restore();
    }
    // quote, wrapped
    ctx.font=`400 11.5px ${FONT}`;
    const words=('"'+quote+'"').split(' '); const lines:string[]=[]; let cur='';
    for(const w of words){ if(ctx.measureText(cur+' '+w).width<(cssW-32)*DPR) cur=(cur?cur+' ':'')+w; else { lines.push(cur); cur=w; } }
    lines.push(cur);
    lines.slice(0,4).forEach((ln,li)=>label(ctx,ln,16*DPR,(74+li*17)*DPR,`400 11.5px ${FONT}`,INK,0.92));
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="article" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassStorageMeter
export function GlassStorageMeter({used=68,total=100,unit='GB',segments=[{l:'RAW',p:42},{l:'Exports',p:18},{l:'Backups',p:8}],maxWidth=320,ariaLabel='storage'}:{
  used?:number; total?:number; unit?:string; segments?:{l:string;p:number}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=110, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({fill:new Spring(0)});
  useEffect(()=>{ st.current.fill.set(1); Spring.version++; },[]);
  const tones=[OLIVE,'#7a6a53',AMBER];
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Storage',16*DPR,22*DPR,`500 10.5px ${FONT}`,MUT,0.95);
    label(ctx,`${used} of ${total} ${unit}`,W-16*DPR,22*DPR,`600 11.5px ${FONT}`,INK,1,'right');
    const bx=16*DPR, bw=(cssW-32)*DPR, by=38*DPR, bh=12*DPR;
    ctx.save(); ctx.fillStyle='rgba(232,238,246,0.18)';
    roundRectPath(ctx,bx,by,bw,bh,bh/2); ctx.fill();
    roundRectPath(ctx,bx,by,bw,bh,bh/2); ctx.clip();
    let acc=0;
    const k=st.current.fill.x;
    segments.forEach((sg,i)=>{
      const w2=bw*(sg.p/100)*k;
      ctx.fillStyle=tones[i%tones.length];
      ctx.fillRect(bx+bw*acc/100,by,w2,bh);
      acc+=sg.p;
    });
    ctx.restore();
    // legend
    let lx=16*DPR;
    segments.forEach((sg,i)=>{
      ctx.save(); ctx.fillStyle=tones[i%tones.length];
      ctx.beginPath(); ctx.arc(lx+3*DPR,72*DPR,3*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      label(ctx,`${sg.l} ${sg.p}${unit==='GB'?' GB':''}`,lx+10*DPR,72*DPR,`400 9.5px ${FONT}`,MUT,1);
      ctx.font=`400 9.5px ${FONT}`;
      lx+=(10+ctx.measureText(`${sg.l} ${sg.p} GB`).width/DPR+16)*DPR;
    });
    label(ctx,Math.round(100-used)+'% free',16*DPR,92*DPR,`500 10px ${FONT}`,OLIVE,1);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="img" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassPaymentMethodRow
export function GlassPaymentMethodRow({methods=[{brand:'Visa',last:'4242',def:true},{brand:'Mastercard',last:'5577',def:false}],onPick,onAdd,maxWidth=340,ariaLabel='payment methods'}:{
  methods?:{brand:string;last:string;def:boolean}[]; onPick?:(i:number)=>void; onAdd?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [sel,setSel]=useState(0);
  const rowH=46, cssH=12+methods.length*rowH+40, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    methods.forEach((m,i)=>{
      const y=(12+i*rowH)*DPR, cy=y+rowH/2*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,y); ctx.lineTo(W-14*DPR,y); ctx.stroke(); ctx.restore(); }
      // card glyph
      ctx.save(); ctx.fillStyle='rgba(246,247,248,0.9)'; ctx.strokeStyle='rgba(60,60,60,0.15)'; ctx.lineWidth=1*DPR;
      roundRectPath(ctx,16*DPR,cy-11*DPR,30*DPR,22*DPR,4*DPR); ctx.fill(); ctx.stroke();
      ctx.fillStyle=MUT; ctx.fillRect(16*DPR,cy-6*DPR,30*DPR,4*DPR); ctx.restore();
      label(ctx,m.brand+' ·· '+m.last,56*DPR,cy-6*DPR,`500 11.5px ${FONT}`,INK,1);
      if(m.def) label(ctx,'Default',56*DPR,cy+9*DPR,`500 9px ${FONT}`,OLIVE,1);
      // radio
      ctx.save(); ctx.strokeStyle=i===sel?OLIVE:MUT; ctx.lineWidth=1.6*DPR;
      ctx.beginPath(); ctx.arc((cssW-26)*DPR,cy,8*DPR,0,Math.PI*2); ctx.stroke();
      if(i===sel){ ctx.fillStyle=OLIVE; ctx.beginPath(); ctx.arc((cssW-26)*DPR,cy,4*DPR,0,Math.PI*2); ctx.fill(); }
      ctx.restore();
    });
    // add row
    const ay=(12+methods.length*rowH)*DPR;
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round';
    const px2=24*DPR, py2=ay+20*DPR;
    ctx.beginPath(); ctx.moveTo(px2-5*DPR,py2); ctx.lineTo(px2+5*DPR,py2); ctx.moveTo(px2,py2-5*DPR); ctx.lineTo(px2,py2+5*DPR); ctx.stroke(); ctx.restore();
    label(ctx,'Add payment method',40*DPR,ay+20*DPR,`500 11px ${FONT}`,MUT,1);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="radiogroup" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        if(y>12+methods.length*rowH){ onAdd?.(); return; }
        const i=Math.floor((y-12)/rowH);
        if(i>=0&&i<methods.length){ setSel(i); onPick?.(i); Spring.version++; }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassStatusBadges
export function GlassStatusBadges({badges=[{t:'Delivered',k:'ok'},{t:'In retouch',k:'busy'},{t:'Awaiting payment',k:'warn'},{t:'Archived',k:'idle'}],maxWidth=340,ariaLabel='status badges'}:{
  badges?:{t:string;k:'ok'|'busy'|'warn'|'idle'}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cssH=44, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const tones:{[k:string]:[string,string]}={ok:['rgba(56,189,248,0.14)',OLIVE],busy:['rgba(122,106,83,0.18)','#6b5c40'],warn:['rgba(138,90,30,0.14)',AMBER],idle:['rgba(232,238,246,0.14)',MUT]};
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    let x=12*DPR; let y=H/2;
    ctx.font=`500 10.5px ${FONT}`;
    // wrap badges into rows if needed (single row here, shrink to fit by design)
    badges.forEach(b=>{
      const tw=ctx.measureText(b.t).width+26*DPR;
      const [bg,fg]=tones[b.k];
      ctx.save(); ctx.fillStyle=bg;
      roundRectPath(ctx,x,y-11*DPR,tw,22*DPR,11*DPR); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle=fg;
      ctx.beginPath(); ctx.arc(x+11*DPR,y,2.6*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      label(ctx,b.t,x+18*DPR,y,`500 10.5px ${FONT}`,fg,1);
      x+=tw+8*DPR;
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}
