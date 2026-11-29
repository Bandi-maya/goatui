// @ts-nocheck
// GOAT UI glass batch 18 (own code) - multi-select dropdown, inline edit row, gallery grid with hover actions, pricing period toggle, order summary, activity feed, settings section group, countdown chip.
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

// ---------------------------------------------------------------- GlassMultiSelectDropdown
export function GlassMultiSelectDropdown({label:fl='Collections',options=['Weddings','Portraits','Editorial','Commercial'],initial=[0],onChange,maxWidth=300,ariaLabel='collections'}:{
  label?:string; options?:string[]; initial?:number[]; onChange?:(sel:number[])=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [open,setOpen]=useState(false);
  const [sel,setSel]=useState<number[]>(initial);
  const rowH=32;
  const cssH=48+(open?options.length*rowH+14:0), W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({open:new Spring(0)});
  useEffect(()=>{ st.current.open.set(open?1:0); Spring.version++; },[open]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,26*DPR,W/2-3*DPR,23*DPR,12*DPR),x0:0,y0:3*DPR,x1:W,y1:49*DPR,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    const t=st.current.open.x;
    if(t>0.02){
      const mh=(options.length*rowH+8)*Math.min(1,t*1.4);
      surf.glass4({sdf:sdfRR(W/2,(56+mh/2)*DPR,W/2-3*DPR,mh/2*DPR,10*DPR),x0:0,y0:56*DPR,x1:W,y1:(56+mh)*DPR,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const txt=sel.length? sel.map(i=>options[i]).join(', '):fl;
    ctx.save(); ctx.beginPath(); ctx.rect(16*DPR,0,(cssW-60)*DPR,52*DPR); ctx.clip();
    label(ctx,txt,16*DPR,26*DPR,`${sel.length?'500':'400'} 11.5px ${FONT}`,sel.length?INK:MUT,1); ctx.restore();
    // chevron rotates
    ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.translate((cssW-24)*DPR,26*DPR); ctx.rotate(Math.PI/2+t*Math.PI/2);
    ctx.beginPath(); ctx.moveTo(-3.5*DPR,-1.5*DPR); ctx.lineTo(1.5*DPR,0); ctx.lineTo(-3.5*DPR,1.5*DPR); ctx.stroke(); ctx.restore();
    if(t>0.5){
      options.forEach((o,i)=>{
        const y=(60+i*rowH+rowH/2)*DPR;
        const on=sel.includes(i);
        ctx.save(); ctx.strokeStyle=on?OLIVE:MUT; ctx.lineWidth=1.3*DPR;
        roundRectPath(ctx,16*DPR,y-7*DPR,14*DPR,14*DPR,4*DPR); ctx.stroke();
        if(on) check(ctx,23*DPR,y,8*DPR,OLIVE);
        ctx.restore();
        label(ctx,o,40*DPR,y,`${on?'600':'400'} 11.5px ${FONT}`,on?INK:MUT,1);
      });
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="combobox" aria-expanded={open} aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        if(y<52){ setOpen(v=>!v); return; }
        if(open){
          const i=Math.floor((y-60)/rowH);
          if(i>=0&&i<options.length){
            const ns=sel.includes(i)?sel.filter(k=>k!==i):[...sel,i];
            setSel(ns); onChange?.(ns); Spring.version++;
          }
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassInlineEditRow
export function GlassInlineEditRow({label:fl='Gallery name',initial='Lakeside elopement',onSave,maxWidth=320,ariaLabel='inline edit'}:{
  label?:string; initial?:string; onSave?:(v:string)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [val,setVal]=useState(initial);
  const [edit,setEdit]=useState(false);
  const cssH=64, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const hiddenRef=useRef<HTMLInputElement|null>(null);
  const st=useRef({edit:new Spring(0)});
  useEffect(()=>{ st.current.edit.set(edit?1:0); Spring.version++; },[edit]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const k=st.current.edit.x;
    baseCard(surf,W,H,12*DPR,k*0.5);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,fl,16*DPR,18*DPR,`500 10px ${FONT}`,MUT,0.9);
    label(ctx,val,16*DPR,40*DPR,`${edit?'500':'600'} 13px ${FONT}`,INK,1);
    if(edit){
      ctx.save(); ctx.fillStyle=INK;
      const tw=ctx.measureText(val).width;
      ctx.fillRect(16*DPR+tw+2*DPR,32*DPR,1.2*DPR,16*DPR);
      // underline
      ctx.fillStyle=OLIVE; ctx.fillRect(16*DPR,52*DPR,Math.max(tw,40*DPR),1.4*DPR); ctx.restore();
      label(ctx,'Enter to save',(cssW-16)*DPR,18*DPR,`400 9.5px ${FONT}`,OLIVE,1,'right');
    } else {
      // pencil
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.5*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      const px=(cssW-26)*DPR, py=32*DPR;
      ctx.beginPath(); ctx.moveTo(px-5*DPR,py+6*DPR); ctx.lineTo(px+5*DPR,py-4*DPR); ctx.lineTo(px+8*DPR,py-1*DPR); ctx.lineTo(px-2*DPR,py+9*DPR); ctx.closePath(); ctx.stroke(); ctx.restore();
    }
  });
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'text',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        e.preventDefault();
        if(!edit){ setEdit(true); setTimeout(()=>hiddenRef.current?.focus(),0); }
      }}/>
    <input ref={hiddenRef} type="text" aria-label={ariaLabel} value={val}
      style={{position:'absolute',opacity:0,inset:0,width:'100%',height:'100%',border:'none',padding:0,pointerEvents:'none'}}
      onChange={(e)=>{ setVal(e.target.value); Spring.version++; }}
      onKeyDown={(e)=>{ if(e.key==='Enter'){ setEdit(false); onSave?.(val); (e.target as HTMLInputElement).blur(); } }}
      onBlur={()=>{ if(edit){ setEdit(false); onSave?.(val); } }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassGalleryGrid
export function GlassGalleryGrid({count=6,cols=3,onOpen,maxWidth=340,ariaLabel='gallery grid'}:{
  count?:number; cols?:number; onOpen?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const rows=Math.ceil(count/cols);
  const gap=8, cell=Math.floor((cssW-24-(cols-1)*gap)/cols);
  const cssH=16+rows*(cell+gap)+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(-1);
  const tones=[['#c4b49a','#9fb6cc'],['#b8c4c9','#d8cfc0'],['#9fb6cc','#c9bfa8'],['#d8cfc0','#b0bda8'],['#c9bfa8','#b8c4c9'],['#b0bda8','#c4b49a']];
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    for(let i=0;i<count;i++){
      const x=(12+(i%cols)*(cell+gap))*DPR, y=(12+Math.floor(i/cols)*(cell+gap))*DPR;
      const [c1,c2]=tones[i%tones.length];
      const g=ctx.createLinearGradient(x,y,x+cell*DPR,y+cell*DPR);
      g.addColorStop(0,c1); g.addColorStop(1,c2);
      ctx.save(); roundRectPath(ctx,x,y,cell*DPR,cell*DPR,7*DPR); ctx.clip();
      ctx.fillStyle=g; ctx.fillRect(x,y,cell*DPR,cell*DPR);
      // sheen
      const sg=ctx.createLinearGradient(x,y,x+cell*DPR*0.4,y+cell*DPR);
      sg.addColorStop(0,'rgba(255,255,255,0.30)'); sg.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=sg; ctx.fillRect(x,y,cell*DPR,cell*DPR);
      if(i===hov){
        ctx.fillStyle='rgba(40,42,46,0.30)'; ctx.fillRect(x,y,cell*DPR,cell*DPR);
        // heart + expand glyphs
        ctx.fillStyle='rgba(246,247,248,0.95)';
        ctx.beginPath(); ctx.arc(x+16*DPR,y+16*DPR,5*DPR,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle='rgba(246,247,248,0.95)'; ctx.lineWidth=1.6*DPR;
        const ex=x+cell*DPR-16*DPR, ey=y+16*DPR;
        ctx.beginPath(); ctx.moveTo(ex-4*DPR,ey); ctx.lineTo(ex+4*DPR,ey); ctx.moveTo(ex,ey-4*DPR); ctx.lineTo(ex,ey+4*DPR); ctx.stroke();
      }
      ctx.restore();
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="grid" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        const c=Math.floor((x-12)/(cell+gap)), r=Math.floor((y-12)/(cell+gap));
        const i=r*cols+c;
        const ni=(c>=0&&c<cols&&i>=0&&i<count&&(x-12-c*(cell+gap))<=cell&&(y-12-r*(cell+gap))<=cell)?i:-1;
        if(ni!==hov){ setHov(ni); Spring.version++; }
      }}
      onPointerLeave={()=>{ setHov(-1); Spring.version++; }}
      onPointerDown={()=>{ if(hov>=0) onOpen?.(hov); }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassPricingToggle
export function GlassPricingToggle({monthly=24,annual=19,onChange,maxWidth=300,ariaLabel='billing period'}:{
  monthly?:number; annual?:number; onChange?:(annual:boolean)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const [ann,setAnn]=useState(true);
  const cssH=96, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({pill:new Spring(1)});
  useEffect(()=>{ st.current.pill.set(ann?1:0); Spring.version++; },[ann]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,14*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const seg=(cssW-24)/2;
    const px=(12+st.current.pill.x*seg)*DPR;
    ctx.save(); ctx.fillStyle=LIME;
    roundRectPath(ctx,px,10*DPR,seg*DPR,30*DPR,10*DPR); ctx.fill(); ctx.restore();
    label(ctx,'Monthly',(12+seg/2)*DPR,25*DPR,`${!ann?'600':'500'} 11.5px ${FONT}`,!ann?OLIVE:MUT,1,'center');
    label(ctx,'Annual',(12+seg+seg/2)*DPR,25*DPR,`${ann?'600':'500'} 11.5px ${FONT}`,ann?OLIVE:MUT,1,'center');
    const price=ann?annual:monthly;
    label(ctx,'$'+price+'/mo',W/2,60*DPR,`600 18px ${FONT}`,INK,1,'center');
    label(ctx,ann?'Billed yearly · save '+Math.round((1-annual/monthly)*100)+'%':'Billed monthly',W/2,80*DPR,`400 10px ${FONT}`,ann?OLIVE:MUT,1,'center');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="switch" aria-checked={ann} aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y<48){
          const nv=x>cssW/2;
          if(nv!==ann){ setAnn(nv); onChange?.(nv); }
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassOrderSummary
export function GlassOrderSummary({lines=[{l:'Signature session',p:'$450'},{l:'Rush editing',p:'$80'},{l:'Travel',p:'$35'}],total='$565',onPay,maxWidth=320,ariaLabel='order summary'}:{
  lines?:{l:string;p:string}[]; total?:string; onPay?:()=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=26, cssH=52+lines.length*rowH+96, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(false);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Order summary',16*DPR,26*DPR,`600 12.5px ${FONT}`,INK,1);
    lines.forEach((ln,i)=>{
      const y=(52+i*rowH)*DPR;
      label(ctx,ln.l,16*DPR,y,`400 11.5px ${FONT}`,MUT,1);
      label(ctx,ln.p,W-16*DPR,y,`500 11.5px ${FONT}`,INK,1,'right');
    });
    const ty=(52+lines.length*rowH+10)*DPR;
    ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.3)'; ctx.lineWidth=1*DPR;
    ctx.beginPath(); ctx.moveTo(16*DPR,ty); ctx.lineTo(W-16*DPR,ty); ctx.stroke(); ctx.restore();
    label(ctx,'Total',16*DPR,ty+18*DPR,`600 12px ${FONT}`,INK,1);
    label(ctx,total,W-16*DPR,ty+18*DPR,`600 13px ${FONT}`,INK,1,'right');
    // pay button
    const by=ty+34*DPR;
    ctx.save(); ctx.fillStyle=hov?'#c9ec4e':LIME;
    roundRectPath(ctx,16*DPR,by,(cssW-32)*DPR,32*DPR,16*DPR); ctx.fill(); ctx.restore();
    label(ctx,'Pay '+total,W/2,by+16*DPR,`600 11.5px ${FONT}`,OLIVE,1,'center');
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const y=e.clientY-rc.top;
        const nh=y>cssH-36;
        if(nh!==hov){ setHov(nh); Spring.version++; }
      }}
      onPointerLeave={()=>{ setHov(false); Spring.version++; }}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        if(e.clientY-rc.top>cssH-36) onPay?.();
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassActivityFeed
export function GlassActivityFeed({events=[{who:'Elena M.',what:'approved 12 selects',t:'2m',k:'ok'},{who:'Studio',what:'exported gallery v12',t:'1h',k:'info'},{who:'Arjun',what:'left 3 comments',t:'3h',k:'info'},{who:'System',what:'backup completed',t:'6h',k:'idle'}],maxWidth=340,ariaLabel='activity'}:{
  events?:{who:string;what:string;t:string;k:string}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const rowH=38, cssH=40+events.length*rowH+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const dot:{[k:string]:string}={ok:OLIVE,info:'#7a6a53',idle:MUT};
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Activity',16*DPR,22*DPR,`600 12px ${FONT}`,INK,1);
    events.forEach((ev,i)=>{
      const y=(40+i*rowH)*DPR, cy=y+rowH/2*DPR;
      ctx.save(); ctx.fillStyle=dot[ev.k]||MUT;
      ctx.beginPath(); ctx.arc(20*DPR,cy,3*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      label(ctx,ev.who,32*DPR,cy-7*DPR,`600 11px ${FONT}`,INK,1);
      ctx.font=`600 11px ${FONT}`;
      const ww=ctx.measureText(ev.who).width;
      label(ctx,' '+ev.what,32*DPR+ww,cy-7*DPR,`400 11px ${FONT}`,MUT,1);
      label(ctx,ev.t,W-16*DPR,cy,`400 9.5px ${FONT}`,MUT,0.85,'right');
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="feed" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassSettingsSection
export function GlassSettingsSection({title='Gallery defaults',rows=[{l:'Watermark',v:'On'},{l:'Download size',v:'2048 px'},{l:'Expiry',v:'30 days'},{l:'Password',v:'Required'}],onEdit,maxWidth=320,ariaLabel='settings section'}:{
  title?:string; rows?:{l:string;v:string}[]; onEdit?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=38, cssH=44+rows.length*rowH+8, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [hov,setHov]=useState(-1);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,title,16*DPR,24*DPR,`600 12px ${FONT}`,INK,1);
    rows.forEach((r,i)=>{
      const y=(44+i*rowH)*DPR, cy=y+rowH/2*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.20)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(14*DPR,y); ctx.lineTo(W-14*DPR,y); ctx.stroke(); ctx.restore(); }
      label(ctx,r.l,16*DPR,cy,`500 11.5px ${FONT}`,i===hov?INK:MUT,1);
      label(ctx,r.v,W-30*DPR,cy,`500 11px ${FONT}`,INK,1,'right');
      // chevron
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo((cssW-19)*DPR,cy-4*DPR); ctx.lineTo((cssW-15)*DPR,cy); ctx.lineTo((cssW-19)*DPR,cy+4*DPR); ctx.stroke(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="list" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerMove={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const i=Math.floor((e.clientY-rc.top-44)/rowH);
        const ni=i>=0&&i<rows.length?i:-1;
        if(ni!==hov){ setHov(ni); Spring.version++; }
      }}
      onPointerLeave={()=>{ setHov(-1); Spring.version++; }}
      onPointerDown={()=>{ if(hov>=0) onEdit?.(hov); }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassCountdownChip
export function GlassCountdownChip({label:fl='Gallery expires in',days=6,hours=14,ariaLabel='expiry countdown'}:{
  label?:string; days?:number; hours?:number; ariaLabel?:string;
}){
  const cssW=236, cssH=52, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // clock glyph
    ctx.save(); ctx.strokeStyle=AMBER; ctx.lineWidth=1.6*DPR; ctx.lineCap='round';
    ctx.beginPath(); ctx.arc(26*DPR,H/2,9*DPR,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(26*DPR,H/2); ctx.lineTo(26*DPR,H/2-5*DPR); ctx.moveTo(26*DPR,H/2); ctx.lineTo(30*DPR,H/2+2*DPR); ctx.stroke(); ctx.restore();
    label(ctx,fl,44*DPR,H/2-8*DPR,`400 10px ${FONT}`,MUT,0.95);
    label(ctx,`${days}d ${hours}h`,44*DPR,H/2+8*DPR,`600 13px ${FONT}`,AMBER,1);
  });
  return <canvas ref={cvRef} role="timer" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block'}}/>;
}
