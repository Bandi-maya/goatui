// @ts-nocheck
// GOAT UI glass batch 12 (own code) - tree view, audio player, OTP input, alert banner, pricing card, code snippet, dock, chat composer.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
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

// ---------------------------------------------------------------- GlassTreeView
interface TreeNode{label:string; children?:TreeNode[]}
export function GlassTreeView({root,maxWidth=280,ariaLabel='tree view'}:{
  root?:TreeNode; maxWidth?:number; ariaLabel?:string;
}){
  const tree=root||{label:'Lakeside 2026',children:[
    {label:'RAW',children:[{label:'DSC_4021.nef'},{label:'DSC_4022.nef'}]},
    {label:'Edits',children:[{label:'final-web'}]},
    {label:'Exports'},
  ]};
  const [open,setOpen]=useState<Set<string>>(new Set(['/Lakeside 2026','/Lakeside 2026/RAW']));
  const [sel,setSel]=useState('/Lakeside 2026/RAW/DSC_4021.nef');
  const [hovL,setHovL]=useState('');
  type Row={key:string;label:string;depth:number;hasKids:boolean;path:string};
  const rows:Row[]=[];
  const walk=(n:TreeNode,depth:number,path:string)=>{
    const key=path+'/'+n.label;
    rows.push({key,label:n.label,depth,hasKids:!!n.children,path:key});
    if(n.children&&open.has(key)) n.children.forEach(c=>walk(c,depth+1,key));
  };
  walk(tree,0,'');
  const rowH=26, pad=8;
  const [wrapRef,cssW]=useFit(maxWidth,200);
  const cssH=pad*2+rows.length*rowH, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({hov:new Spring(0)});
  useEffect(()=>{ st.current.hov.set(hovL?1:0); },[hovL]);
  const rowAt=(y:number)=>{ const i=Math.floor((y-pad)/rowH); return i>=0&&i<rows.length?rows[i]:null; };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,st.current.hov.x);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    rows.forEach((r,i)=>{
      const ry=(pad+i*rowH)*DPR+rowH*DPR/2;
      const tx=(pad+8+r.depth*16)*DPR;
      if(r.path===sel){
        ctx.save(); ctx.fillStyle='rgba(125,211,252,0.55)';
        roundRectPath(ctx,6*DPR,ry-rowH*DPR/2+2*DPR,W-12*DPR,rowH*DPR-4*DPR,7*DPR); ctx.fill(); ctx.restore();
      } else if(r.label===hovL){
        ctx.save(); ctx.globalAlpha=0.5; ctx.fillStyle='rgba(246,247,248,0.7)';
        roundRectPath(ctx,6*DPR,ry-rowH*DPR/2+2*DPR,W-12*DPR,rowH*DPR-4*DPR,7*DPR); ctx.fill(); ctx.restore();
      }
      if(r.hasKids) chevron(ctx,tx,ry,4*DPR,open.has(r.path)?Math.PI/2:0,MUT,1);
      else { ctx.save(); ctx.fillStyle='rgba(232,238,246,0.5)'; ctx.beginPath(); ctx.arc(tx,ry,2.2*DPR,0,Math.PI*2); ctx.fill(); ctx.restore(); }
      label(ctx,r.label,tx+10*DPR,ry,`${r.hasKids?'500':'400'} 11.5px ${FONT}`,r.path===sel?OLIVE:INK,1);
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="tree" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{ const rc=cvRef.current!.getBoundingClientRect(); const r=rowAt(e.clientY-rc.top); setHovL(r?r.label:''); }}
      onPointerLeave={()=>setHovL('')}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect(); const r=rowAt(e.clientY-rc.top);
        if(!r) return;
        if(r.hasKids){ const s=new Set(open); if(s.has(r.path)) s.delete(r.path); else s.add(r.path); setOpen(s); }
        setSel(r.path); Spring.version++;
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassAudioPlayer
export function GlassAudioPlayer({title='Lakeside ambience',artist='Field recording',duration=94,maxWidth=320,ariaLabel='audio player'}:{
  title?:string; artist?:string; duration?:number; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=92, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [playing,setPlaying]=useState(false);
  const posRef=useRef(0.32);
  const st=useRef({play:new Spring(0)});
  useEffect(()=>{ st.current.play.set(playing?1:0); Spring.version++; },[playing]);
  // ticking progress while "playing"
  useEffect(()=>{
    if(!playing) return;
    const id=setInterval(()=>{ posRef.current=(posRef.current+0.004)%1; Spring.version++; },160);
    return ()=>clearInterval(id);
  },[playing]);
  const fmt=(s:number)=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // play/pause button (glass circle)
    const bx=34*DPR, by=H/2, br=18*DPR;
    ctx.save(); ctx.fillStyle='rgba(246,247,248,0.75)';
    ctx.beginPath(); ctx.arc(bx,by,br,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.8)'; ctx.lineWidth=1.2*DPR; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle=OLIVE;
    if(st.current.play.x>0.5){
      ctx.fillRect(bx-5*DPR,by-6*DPR,3.4*DPR,12*DPR);
      ctx.fillRect(bx+1.6*DPR,by-6*DPR,3.4*DPR,12*DPR);
    } else {
      ctx.beginPath(); ctx.moveTo(bx-3.5*DPR,by-7*DPR); ctx.lineTo(bx+7*DPR,by); ctx.lineTo(bx-3.5*DPR,by+7*DPR); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // titles
    label(ctx,title,64*DPR,30*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,artist,64*DPR,47*DPR,`400 10.5px ${FONT}`,MUT,0.95);
    // progress bar
    const px0=64*DPR, px1=W-52*DPR, py=68*DPR;
    ctx.save(); ctx.lineCap='round'; ctx.lineWidth=4*DPR;
    ctx.strokeStyle='rgba(232,238,246,0.3)';
    ctx.beginPath(); ctx.moveTo(px0,py); ctx.lineTo(px1,py); ctx.stroke();
    ctx.strokeStyle=OLIVE;
    ctx.beginPath(); ctx.moveTo(px0,py); ctx.lineTo(px0+(px1-px0)*posRef.current,py); ctx.stroke();
    ctx.fillStyle=WHITE; ctx.strokeStyle='rgba(56,189,248,0.6)'; ctx.lineWidth=1.2*DPR;
    ctx.beginPath(); ctx.arc(px0+(px1-px0)*posRef.current,py,5*DPR,0,Math.PI*2); ctx.fill(); ctx.stroke();
    ctx.restore();
    label(ctx,fmt(duration*posRef.current),px1+8*DPR,py,`400 9.5px ${FONT}`,MUT,0.9);
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        if(Math.hypot(e.clientX-rc.left-34,e.clientY-rc.top-cssH/2)<=22) setPlaying(p=>!p);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassOtpInput
export function GlassOtpInput({length=4,maxWidth=240,onComplete,ariaLabel='verification code'}:{
  length?:number; maxWidth?:number; onComplete?:(code:string)=>void; ariaLabel?:string;
}){
  const [val,setVal]=useState('');
  const [focus,setFocus]=useState(false);
  const cell=40, gap=10;
  const cssW=Math.min(maxWidth,length*cell+(length-1)*gap+16);
  const cssH=cell+16, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({focus:new Spring(0)});
  useEffect(()=>{ st.current.focus.set(focus?1:0); },[focus]);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H);
    // individual glass cells
    for(let i=0;i<length;i++){
      const cx=8+i*(cell+gap), cy=8;
      const active=i===val.length&&focus;
      surf.glass4({sdf:sdfRR((cx+cell/2)*DPR,(cy+cell/2)*DPR,cell/2*DPR,cell/2*DPR,10*DPR),
        x0:cx*DPR,y0:cy*DPR,x1:(cx+cell)*DPR,y1:(cy+cell)*DPR,
        et:9*DPR,...CAP,...CAP_STRIP,tintMix:0.10+(active?0.1:0)});
    }
    ctx.drawImage(surf.sc,0,0);
    for(let i=0;i<length;i++){
      const cx=(8+i*(cell+gap))*DPR, cy=8*DPR;
      if(i===val.length&&focus){
        ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.6*DPR;
        roundRectPath(ctx,cx+1*DPR,cy+1*DPR,(cell-2)*DPR,(cell-2)*DPR,9*DPR); ctx.stroke(); ctx.restore();
      }
      if(val[i]) label(ctx,val[i],cx+cell*DPR/2,cy+cell*DPR/2,`600 16px ${FONT}`,INK,1,'center');
    }
  });
  return <div style={{position:'relative',width:cssW}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{ e.preventDefault(); hiddenRef.current?.focus(); }}/>
    <input ref={hiddenRef} inputMode="numeric" autoComplete="one-time-code" aria-label={ariaLabel}
      value={val} maxLength={length}
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
      onChange={(e)=>{
        const v=e.target.value.replace(/\D/g,'').slice(0,length);
        setVal(v); Spring.version++;
        if(v.length===length) onComplete?.(v);
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassAlertBanner
export function GlassAlertBanner({tone='info',title='Gallery expires soon',body='The lakeside gallery link expires in 3 days.',actionLabel='Extend',maxWidth=320,onAction,onDismiss,ariaLabel}:{
  tone?:'info'|'warn'; title?:string; body?:string; actionLabel?:string; maxWidth?:number; onAction?:()=>void; onDismiss?:()=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=78, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [gone,setGone]=useState(false);
  const accent=tone==='warn'?'#fcd34d':OLIVE;
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // accent leading bar
    ctx.save(); ctx.fillStyle=accent;
    roundRectPath(ctx,6*DPR,8*DPR,3*DPR,H-16*DPR,1.5*DPR); ctx.fill(); ctx.restore();
    // info glyph
    ctx.save(); ctx.strokeStyle=accent; ctx.lineWidth=1.6*DPR;
    ctx.beginPath(); ctx.arc(24*DPR,H/2,8*DPR,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24*DPR,H/2-1*DPR); ctx.lineTo(24*DPR,H/2+4*DPR); ctx.stroke();
    ctx.fillStyle=accent; ctx.beginPath(); ctx.arc(24*DPR,H/2-4*DPR,1*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    label(ctx,title,42*DPR,26*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,body,42*DPR,44*DPR,`400 10.5px ${FONT}`,MUT,0.95);
    if(actionLabel){
      ctx.font=`600 11px ${FONT}`;
      const aw=ctx.measureText(actionLabel).width+18*DPR;
      ctx.save(); ctx.fillStyle='rgba(125,211,252,0.6)';
      roundRectPath(ctx,42*DPR,54*DPR,aw,17*DPR,8.5*DPR); ctx.fill(); ctx.restore();
      label(ctx,actionLabel,42*DPR+aw/2,54*DPR+8.5*DPR,`600 11px ${FONT}`,OLIVE,1,'center');
    }
    // dismiss x
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.5*DPR; ctx.lineCap='round';
    const dx=W-22*DPR, dy=18*DPR;
    ctx.beginPath(); ctx.moveTo(dx-3.5*DPR,dy-3.5*DPR); ctx.lineTo(dx+3.5*DPR,dy+3.5*DPR);
    ctx.moveTo(dx+3.5*DPR,dy-3.5*DPR); ctx.lineTo(dx-3.5*DPR,dy+3.5*DPR); ctx.stroke(); ctx.restore();
  });
  if(gone) return null;
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="alert" aria-label={ariaLabel||title}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(x>cssW-34&&y<30){ setGone(true); onDismiss?.(); }
        else if(y>=54&&y<=71&&x>=42&&x<=130) onAction?.();
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassPricingCard
export function GlassPricingCard({plan='Studio',price='$12',period='per month',features=['Unlimited galleries','RAW storage 500 GB','Client proofing'],ctaLabel='Choose plan',featured=true,maxWidth=220,onChoose,ariaLabel}:{
  plan?:string; price?:string; period?:string; features?:string[]; ctaLabel?:string; featured?:boolean; maxWidth?:number; onChoose?:()=>void; ariaLabel?:string;
}){
  const cssW=maxWidth, cssH=112+features.length*22+42, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(false);
  const st=useRef({hov:new Spring(0)});
  useEffect(()=>{ st.current.hov.set(hov?1:0); },[hov]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,st.current.hov.x);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    if(featured){
      ctx.font=`600 9px ${FONT}`;
      const fw=ctx.measureText('POPULAR').width+14*DPR;
      ctx.save(); ctx.fillStyle='rgba(125,211,252,0.9)';
      roundRectPath(ctx,W/2-fw/2,10*DPR,fw,15*DPR,7.5*DPR); ctx.fill(); ctx.restore();
      label(ctx,'POPULAR',W/2,17.5*DPR,`600 9px ${FONT}`,OLIVE,1,'center');
    }
    label(ctx,plan,W/2,40*DPR,`600 13px ${FONT}`,MUT,1,'center');
    label(ctx,price,W/2,66*DPR,`700 26px ${FONT}`,INK,1,'center');
    label(ctx,period,W/2,86*DPR,`400 10px ${FONT}`,MUT,0.9,'center');
    features.forEach((f,i)=>{
      const fy=(108+i*22)*DPR;
      ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo(20*DPR,fy); ctx.lineTo(24*DPR,fy+4*DPR); ctx.lineTo(30*DPR,fy-4*DPR); ctx.stroke(); ctx.restore();
      label(ctx,f,38*DPR,fy,`400 11px ${FONT}`,INK,0.95);
    });
    // CTA
    const cy=H-38*DPR;
    ctx.save(); ctx.fillStyle=st.current.hov.x>0.4?'rgba(125,211,252,0.95)':'rgba(125,211,252,0.7)';
    roundRectPath(ctx,16*DPR,cy,W-32*DPR,26*DPR,13*DPR); ctx.fill(); ctx.restore();
    label(ctx,ctaLabel,W/2,cy+13*DPR,`600 12px ${FONT}`,OLIVE,1,'center');
  });
  return <canvas ref={cvRef} role="group" aria-label={ariaLabel||`${plan} plan`}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      setHov(e.clientY-rc.top>cssH-42);
    }}
    onPointerLeave={()=>setHov(false)}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      if(e.clientY-rc.top>cssH-42){ onChoose?.(); Spring.version++; }
    }}/>;
}

// ---------------------------------------------------------------- GlassCodeSnippet
export function GlassCodeSnippet({code='npx goat-ui add glass-card',lang='bash',maxWidth=300,onCopy,ariaLabel='code snippet'}:{
  code?:string; lang?:string; maxWidth?:number; onCopy?:()=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cssH=64, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [copied,setCopied]=useState(false);
  useEffect(()=>{ Spring.version++; },[copied]);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,lang,14*DPR,16*DPR,`500 9px ${FONT}`,MUT,0.85);
    label(ctx,`$ ${code}`,14*DPR,40*DPR,`500 11.5px ui-monospace, monospace`,INK,1);
    // copy chip
    const cw=52*DPR, ch=22*DPR, cx=W-cw-12*DPR, cy=10*DPR;
    ctx.save(); ctx.fillStyle=copied?'rgba(125,211,252,0.9)':'rgba(246,247,248,0.75)';
    roundRectPath(ctx,cx,cy,cw,ch,11*DPR); ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.7)'; ctx.lineWidth=1*DPR;
    roundRectPath(ctx,cx+0.5*DPR,cy+0.5*DPR,cw-1*DPR,ch-1*DPR,10.5*DPR); ctx.stroke(); ctx.restore();
    if(copied){
      ctx.save(); ctx.strokeStyle=OLIVE; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo(cx+12*DPR,cy+11*DPR); ctx.lineTo(cx+16*DPR,cy+15*DPR); ctx.lineTo(cx+22*DPR,cy+7*DPR); ctx.stroke(); ctx.restore();
      label(ctx,'Done',cx+34*DPR,cy+11*DPR,`600 10px ${FONT}`,OLIVE,1,'center');
    } else {
      label(ctx,'Copy',cx+cw/2,cy+11*DPR,`600 10px ${FONT}`,MUT,1,'center');
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="code" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        if(e.clientX-rc.left>cssW-70&&e.clientY-rc.top<36){
          try{ navigator.clipboard?.writeText(code); }catch(_){}
          setCopied(true); onCopy?.();
          setTimeout(()=>{ setCopied(false); Spring.version++; },1600);
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassDock
export function GlassDock({items=['Gallery','Camera','Edits','Share'],maxWidth=300,onPick,ariaLabel='dock'}:{
  items?:string[]; maxWidth?:number; onPick?:(i:number)=>void; ariaLabel?:string;
}){
  const icon=44, gap=12, pad=10;
  const cssW=Math.min(maxWidth,pad*2+items.length*icon+(items.length-1)*gap);
  const cssH=icon+pad*2+14, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hovI,setHovI]=useState(-1);
  const [selI,setSelI]=useState(0);
  const st=useRef({hov:new Spring(0)});
  useEffect(()=>{ st.current.hov.set(hovI>=0?1:0); },[hovI]);
  const idxAt=(x:number)=>{ const i=Math.floor((x-pad)/(icon+gap)); const lx=(x-pad)-i*(icon+gap); return i>=0&&i<items.length&&lx<=icon?i:-1; };
  const glyph=(ctx:CanvasRenderingContext2D,name:string,cx:number,cy:number,col:string)=>{
    ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=1.7*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    const u=7*DPR;
    if(name==='Gallery'){ ctx.strokeRect(cx-u,cy-u,2*u,2*u);
      ctx.beginPath(); ctx.moveTo(cx-u,cy+u*0.4); ctx.lineTo(cx-u*0.3,cy-u*0.3); ctx.lineTo(cx+u*0.2,cy+u*0.2); ctx.lineTo(cx+u,cy-u*0.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx-u*0.45,cy-u*0.45,1.6*DPR,0,Math.PI*2); ctx.stroke(); }
    else if(name==='Camera'){ ctx.strokeRect(cx-u,cy-u*0.6,2*u,1.5*u);
      ctx.beginPath(); ctx.moveTo(cx-u*0.4,cy-u*0.6); ctx.lineTo(cx-u*0.2,cy-u); ctx.lineTo(cx+u*0.2,cy-u); ctx.lineTo(cx+u*0.4,cy-u*0.6); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx,cy+u*0.15,u*0.42,0,Math.PI*2); ctx.stroke(); }
    else if(name==='Edits'){ ctx.beginPath(); ctx.moveTo(cx-u*0.8,cy+u*0.8); ctx.lineTo(cx+u*0.5,cy-u*0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx+u*0.5,cy-u*0.5); ctx.lineTo(cx+u*0.85,cy-u*0.85); ctx.lineTo(cx+u*0.6,cy-u*0.15); ctx.lineTo(cx+u*0.15,cy-u*0.6); ctx.closePath(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(cx,cy,u*0.9,0,Math.PI*2); ctx.stroke();
      for(let i=0;i<3;i++){ const a=-Math.PI/2+i*2*Math.PI/3;
        ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*u*0.9,cy+Math.sin(a)*u*0.9); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx+Math.cos(a)*u*0.9,cy+Math.sin(a)*u*0.9,1.6*DPR,0,Math.PI*2); ctx.stroke(); } }
    ctx.restore();
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,(H/2-3*DPR)*0.6),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.04*st.current.hov.x});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    items.forEach((name,i)=>{
      const cx=(pad+icon/2+i*(icon+gap))*DPR, cy=(pad+icon/2)*DPR;
      const grow=i===hovI?1.12:1;
      if(i===selI){
        ctx.save(); ctx.fillStyle='rgba(125,211,252,0.5)';
        ctx.beginPath(); ctx.arc(cx,cy,icon*DPR/2*grow,0,Math.PI*2); ctx.fill(); ctx.restore();
      } else if(i===hovI){
        ctx.save(); ctx.globalAlpha=0.6; ctx.fillStyle='rgba(246,247,248,0.75)';
        ctx.beginPath(); ctx.arc(cx,cy,icon*DPR/2*grow,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      glyph(ctx,name,cx,cy,i===selI?OLIVE:MUT);
      if(i===selI){
        ctx.save(); ctx.fillStyle=OLIVE;
        ctx.beginPath(); ctx.arc(cx,H-8*DPR,2.4*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
    });
  });
  return <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{ const rc=cvRef.current!.getBoundingClientRect(); setHovI(idxAt(e.clientX-rc.left)); }}
    onPointerLeave={()=>setHovI(-1)}
    onPointerDown={(e)=>{ const rc=cvRef.current!.getBoundingClientRect(); const i=idxAt(e.clientX-rc.left);
      if(i>=0){ setSelI(i); onPick?.(i); Spring.version++; } }}/>;
}

// ---------------------------------------------------------------- GlassChatComposer
export function GlassChatComposer({placeholder='Message...',maxWidth=320,onSend,ariaLabel='message composer'}:{
  placeholder?:string; maxWidth?:number; onSend?:(text:string)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=52, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [val,setVal]=useState('');
  const [sent,setSent]=useState(0);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  const st=useRef({focus:new Spring(0)});
  const [focus,setFocus]=useState(false);
  useEffect(()=>{ st.current.focus.set(focus?1:0); },[focus]);
  const sendR=17;
  const sendCx=cssW-14-sendR, sendCy=cssH/2;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,H/2-3*DPR),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.06*st.current.focus.x});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // attach paperclip
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round';
    const ax=24*DPR, ay=H/2;
    ctx.beginPath(); ctx.arc(ax-2*DPR,ay-1*DPR,4*DPR,Math.PI*0.2,Math.PI*1.5);
    ctx.moveTo(ax+1*DPR,ay+2.4*DPR); ctx.lineTo(ax+4*DPR,ay-2*DPR);
    ctx.arc(ax+2*DPR,ay-4*DPR,2.2*DPR,Math.PI*0.9,Math.PI*2.4); ctx.stroke(); ctx.restore();
    label(ctx,val||placeholder,42*DPR,H/2,`400 12px ${FONT}`,val?INK:MUT,val?1:0.85);
    if(focus&&val){
      ctx.save(); ctx.fillStyle=INK;
      ctx.fillRect((42+ctx.measureText(val).width/DPR+2)*DPR,H/2-7*DPR,1.2*DPR,14*DPR); ctx.restore();
    }
    // send button
    const live=val.length>0;
    ctx.save(); ctx.fillStyle=live?'rgba(125,211,252,0.9)':'rgba(246,247,248,0.6)';
    ctx.beginPath(); ctx.arc(sendCx*DPR,sendCy*DPR,sendR*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle=live?OLIVE:MUT; ctx.lineWidth=1.7*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    const sx=sendCx*DPR, sy=sendCy*DPR;
    ctx.beginPath(); ctx.moveTo(sx-5*DPR,sy+4*DPR); ctx.lineTo(sx+5*DPR,sy-4*DPR); ctx.lineTo(sx-1*DPR,sy+5*DPR); ctx.lineTo(sx-1.5*DPR,sy+0.5*DPR); ctx.closePath(); ctx.stroke();
    ctx.restore();
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        e.preventDefault();
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(Math.hypot(x-sendCx,y-sendCy)<=sendR+4&&val){
          onSend?.(val); setVal(''); setSent(s=>s+1); Spring.version++;
          hiddenRef.current?.focus();
        } else hiddenRef.current?.focus();
      }}/>
    <input ref={hiddenRef} aria-label={ariaLabel} value={val} placeholder=""
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
      onKeyDown={(e)=>{ if(e.key==='Enter'&&val){ onSend?.(val); setVal(''); setSent(s=>s+1); Spring.version++; } }}
      onChange={(e)=>{ setVal(e.target.value); Spring.version++; }}/>
  </div>;
}
