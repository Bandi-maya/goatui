// @ts-nocheck
// GOAT UI glass batch 14 (own code) - pagination, breadcrumbs, upload dropzone, date-range picker, notification center, context menu, rating stars, skeleton loader.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';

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
function chevronPath(ctx:CanvasRenderingContext2D,x:number,y:number,s:number,dir:1|-1){
  ctx.beginPath();
  ctx.moveTo(x-dir*s*0.35,y-s*0.7); ctx.lineTo(x+dir*s*0.45,y); ctx.lineTo(x-dir*s*0.35,y+s*0.7);
  ctx.stroke();
}

// ---------------------------------------------------------------- GlassPagination
export function GlassPagination({pages=8,initial=1,onChange,ariaLabel='pagination'}:{
  pages?:number; initial?:number; onChange?:(p:number)=>void; ariaLabel?:string;
}){
  const [cur,setCur]=useState(initial);
  const cell=34, gap=6;
  const cssW=Math.min(340, cell*(Math.min(pages,5)+2)+gap*(Math.min(pages,5)+1)+12);
  const cssH=46, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({pill:new Spring(initial-1)});
  useEffect(()=>{ st.current.pill.set(cur-1); Spring.version++; },[cur]);
  const shown=Math.min(pages,5);
  const first=Math.max(1,Math.min(cur-2,pages-shown+1));
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // prev chevron
    ctx.save(); ctx.strokeStyle=cur>1?INK:MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.globalAlpha=cur>1?1:0.45; chevronPath(ctx,(6+cell/2)*DPR,H/2,5*DPR,-1); ctx.restore();
    for(let i=0;i<shown;i++){
      const p=first+i, x=(6+cell+gap+i*(cell+gap))*DPR;
      const on=p===cur;
      if(on){
        ctx.save(); ctx.fillStyle=LIME;
        roundRectPath(ctx,x-cell/2*DPR,7*DPR,cell*DPR,32*DPR,10*DPR); ctx.fill(); ctx.restore();
      }
      label(ctx,String(p),x,H/2,`${on?'600':'500'} 12px ${FONT}`,on?OLIVE:MUT,1,'center');
    }
    ctx.save(); ctx.strokeStyle=cur<pages?INK:MUT; ctx.lineWidth=1.6*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.globalAlpha=cur<pages?1:0.45; chevronPath(ctx,(cssW-6-cell/2)*DPR,H/2,5*DPR,1); ctx.restore();
  });
  return <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      if(x<6+cell){ if(cur>1){ setCur(cur-1); onChange?.(cur-1);} return; }
      if(x>cssW-6-cell){ if(cur<pages){ setCur(cur+1); onChange?.(cur+1);} return; }
      const i=Math.floor((x-6-cell-gap)/(cell+gap)+0.5);
      const p=first+Math.max(0,Math.min(shown-1,i));
      if(p>=first&&p<first+shown&&p!==cur){ setCur(p); onChange?.(p); }
    }}/>;
}

// ---------------------------------------------------------------- GlassBreadcrumbs
export function GlassBreadcrumbs({path=['Galleries','Lakeside','Selects'],onNavigate,maxWidth=340,ariaLabel='breadcrumbs'}:{
  path?:string[]; onNavigate?:(i:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,220);
  const cssH=40, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const hov=useRef(-1);
  const pos=useRef<{x:number,w:number}[]>([]);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    let x=14*DPR; pos.current=[];
    path.forEach((p,i)=>{
      const last=i===path.length-1;
      ctx.font=`${last?'600':'500'} 11.5px ${FONT}`;
      const tw=ctx.measureText(p).width;
      pos.current.push({x:x/DPR,w:tw/DPR});
      label(ctx,p,x,H/2,`${last?'600':'500'} 11.5px ${FONT}`,last?INK:(hov.current===i?INK:MUT),1);
      x+=tw;
      if(!last){
        ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.3*DPR; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.globalAlpha=0.7;
        chevronPath(ctx,x+8*DPR,H/2,3.5*DPR,1); ctx.restore();
        x+=16*DPR;
      }
    });
  });
  return <canvas ref={cvRef} role="navigation" aria-label={ariaLabel}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=pos.current.findIndex(p=>x>=p.x&&x<=p.x+p.w);
      const ni=i===pos.current.length-1?-1:i;
      if(ni!==hov.current){ hov.current=ni; Spring.version++; }
    }}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=pos.current.findIndex(p=>x>=p.x&&x<=p.x+p.w);
      if(i>=0&&i<path.length-1) onNavigate?.(i);
    }}/>;
}

// ---------------------------------------------------------------- GlassUploadDropzone
export function GlassUploadDropzone({files=[{name:'lakeside-04.raw',pct:72},{name:'lakeside-05.raw',pct:100}],maxWidth=320,ariaLabel='upload dropzone'}:{
  files?:{name:string;pct:number}[]; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const rowH=34, cssH=88+files.length*rowH+14, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [drag,setDrag]=useState(false);
  const st=useRef({drag:new Spring(0)});
  useEffect(()=>{ st.current.drag.set(drag?1:0); Spring.version++; },[drag]);
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    const d=st.current.drag.x;
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-3*DPR,H/2-3*DPR,R),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10+0.10*d,rimT:12+30*d});
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // dashed inner zone
    ctx.save(); ctx.strokeStyle=`rgba(232,238,246,${0.5+0.3*d})`; ctx.lineWidth=1.4*DPR; ctx.setLineDash([6*DPR,5*DPR]);
    roundRectPath(ctx,10*DPR,10*DPR,W-20*DPR,68*DPR,8*DPR); ctx.stroke(); ctx.restore();
    // upload glyph
    ctx.save(); ctx.strokeStyle=d>0.5?OLIVE:MUT; ctx.lineWidth=1.8*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
    const ux=24*DPR, uy=44*DPR;
    ctx.beginPath(); ctx.moveTo(ux,uy+7*DPR); ctx.lineTo(ux,uy-7*DPR);
    ctx.moveTo(ux-5*DPR,uy-2*DPR); ctx.lineTo(ux,uy-7*DPR); ctx.lineTo(ux+5*DPR,uy-2*DPR); ctx.stroke(); ctx.restore();
    label(ctx,d>0.5?'Drop to add to gallery':'Drag photos here, or browse',42*DPR,38*DPR,`500 11.5px ${FONT}`,d>0.5?OLIVE:MUT,1);
    label(ctx,'RAW, JPEG up to 200 MB',42*DPR,54*DPR,`400 9.5px ${FONT}`,MUT,0.85);
    // file rows with progress
    files.forEach((f,i)=>{
      const y=(88+i*rowH)*DPR;
      label(ctx,f.name,14*DPR,y+12*DPR,`500 11px ${FONT}`,INK,1);
      label(ctx,f.pct>=100?'Done':f.pct+'%',W-14*DPR,y+12*DPR,`500 10px ${FONT}`,f.pct>=100?OLIVE:MUT,1,'right');
      ctx.save(); ctx.fillStyle='rgba(232,238,246,0.22)';
      roundRectPath(ctx,14*DPR,y+22*DPR,(cssW-28)*DPR,3.5*DPR,1.75*DPR); ctx.fill();
      ctx.fillStyle=f.pct>=100?OLIVE:'#fcd34d';
      roundRectPath(ctx,14*DPR,y+22*DPR,(cssW-28)*DPR*Math.min(1,f.pct/100),3.5*DPR,1.75*DPR); ctx.fill(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerEnter={()=>setDrag(true)} onPointerLeave={()=>setDrag(false)}/>
  </div>;
}

// ---------------------------------------------------------------- GlassDateRangePicker
export function GlassDateRangePicker({month='November 2026',firstWeekday=0,days=30,startDay=6,endDay=12,onPick,maxWidth=320,ariaLabel='date range picker'}:{
  month?:string; firstWeekday?:number; days?:number; startDay?:number; endDay?:number; onPick?:(a:number,b:number)=>void; maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,280);
  const [a,setA]=useState(startDay); const [b,setB]=useState(endDay);
  const cell=Math.floor((cssW-24)/7);
  const rows=Math.ceil((firstWeekday+days)/7);
  const cssH=64+rows*cell+12, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({sel:new Spring(1)});
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,month,14*DPR,24*DPR,`600 13px ${FONT}`,INK,1);
    label(ctx,`${a} – ${b}`,W-14*DPR,24*DPR,`500 11px ${FONT}`,MUT,1,'right');
    const wd=['S','M','T','W','T','F','S'];
    wd.forEach((w,i)=>label(ctx,w,(12+i*cell+cell/2)*DPR,48*DPR,`600 9px ${FONT}`,MUT,0.8,'center'));
    const lo=Math.min(a,b), hi=Math.max(a,b);
    for(let d=1;d<=days;d++){
      const idx=firstWeekday+d-1, r=Math.floor(idx/7), c=idx%7;
      const cx=(12+c*cell+cell/2)*DPR, cy=(64+r*cell+cell/2)*DPR;
      const inRange=d>lo&&d<hi, edge=d===lo||d===hi;
      if(inRange){
        ctx.save(); ctx.fillStyle='rgba(56,189,248,0.12)';
        ctx.fillRect(cx-cell/2*DPR,cy-(cell/2-7)*DPR,cell*DPR,(cell-14)*DPR); ctx.restore();
      }
      if(edge){
        ctx.save(); ctx.fillStyle=OLIVE;
        ctx.beginPath(); ctx.arc(cx,cy,(cell/2-3)*DPR,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      label(ctx,String(d),cx,cy,`${edge?'600':'400'} 11px ${FONT}`,edge?WHITE:(inRange?OLIVE:INK),1,'center');
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="grid" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(y<64) return;
        const c=Math.floor((x-12)/cell), r=Math.floor((y-64)/cell);
        const d=r*7+c-firstWeekday+1;
        if(d<1||d>days) return;
        if(d<=a){ setA(d); } else { setB(d); }
        onPick?.(Math.min(a,d),Math.max(b,d));
        st.current.sel.set(1); Spring.version++;
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassNotificationCenter
export function GlassNotificationCenter({items=[
  {title:'Gallery approved',body:'Lakeside selects were approved by the client.',time:'2m',unread:true},
  {title:'Invoice paid',body:'INV-1042 was paid in full.',time:'1h',unread:true},
  {title:'New comment',body:'"Can we see the alternate crop?" on frame 112.',time:'3h',unread:false},
],maxWidth=340,onDismiss,ariaLabel='notifications'}:{
  items?:{title:string;body:string;time:string;unread:boolean}[]; maxWidth?:number; onDismiss?:(i:number)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,260);
  const [list,setList]=useState(items);
  const rowH=64, cssH=44+list.length*rowH+12, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,'Notifications',16*DPR,26*DPR,`600 13px ${FONT}`,INK,1);
    const n=list.filter(i=>i.unread).length;
    if(n>0){
      const t=String(n); ctx.font=`600 9.5px ${FONT}`;
      const tw=ctx.measureText(t).width/DPR+12;
      ctx.save(); ctx.fillStyle=LIME;
      roundRectPath(ctx,W-16*DPR-tw*DPR,18*DPR,tw*DPR,16*DPR,8*DPR); ctx.fill(); ctx.restore();
      label(ctx,t,W-16*DPR-tw*DPR/2,26*DPR,`600 9.5px ${FONT}`,OLIVE,1,'center');
    }
    list.forEach((it,i)=>{
      const y=(44+i*rowH)*DPR;
      if(i>0){ ctx.save(); ctx.strokeStyle='rgba(232,238,246,0.22)'; ctx.lineWidth=1*DPR;
        ctx.beginPath(); ctx.moveTo(16*DPR,y); ctx.lineTo(W-16*DPR,y); ctx.stroke(); ctx.restore(); }
      if(it.unread){ ctx.save(); ctx.fillStyle=OLIVE;
        ctx.beginPath(); ctx.arc(24*DPR,y+26*DPR,3*DPR,0,Math.PI*2); ctx.fill(); ctx.restore(); }
      label(ctx,it.title,38*DPR,y+20*DPR,`600 11.5px ${FONT}`,INK,1);
      label(ctx,it.time,W-16*DPR,y+20*DPR,`500 9.5px ${FONT}`,MUT,1,'right');
      // clip body to one line
      ctx.save(); ctx.beginPath(); ctx.rect(38*DPR,y,(cssW-70)*DPR,rowH*DPR); ctx.clip();
      label(ctx,it.body,38*DPR,y+40*DPR,`400 10.5px ${FONT}`,MUT,1); ctx.restore();
      // dismiss x
      ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR; ctx.lineCap='round'; ctx.globalAlpha=0.75;
      const dx=(cssW-22)*DPR, dy=y+42*DPR, s2=3.5*DPR;
      ctx.beginPath(); ctx.moveTo(dx-s2,dy-s2); ctx.lineTo(dx+s2,dy+s2);
      ctx.moveTo(dx+s2,dy-s2); ctx.lineTo(dx-s2,dy+s2); ctx.stroke(); ctx.restore();
    });
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="feed" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'default',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(x>cssW-38&&y>44){
          const i=Math.floor((y-44)/rowH);
          if(i>=0&&i<list.length){
            const yy=y-44-i*rowH;
            if(yy>28){ setList(l=>l.filter((_,k)=>k!==i)); onDismiss?.(i); Spring.version++; }
          }
        }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassContextMenu
export function GlassContextMenu({label:tr='Right-click area',items=['Rename','Duplicate','Export','Delete'],sub=['JPEG','PNG','TIFF'],maxWidth=300,onPick,ariaLabel='context menu demo'}:{
  label?:string; items?:string[]; sub?:string[]; maxWidth?:number; onPick?:(s:string)=>void; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=140, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const [open,setOpen]=useState(false);
  const [subOpen,setSubOpen]=useState(false);
  const st=useRef({open:new Spring(0),sub:new Spring(0)});
  useEffect(()=>{ st.current.open.set(open?1:0); st.current.sub.set(subOpen?1:0); Spring.version++; },[open,subOpen]);
  const mw=150, rowH=30;
  const mx=cssW-mw-14, my=10;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    const s=surf.s;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    // trigger zone
    surf.glass4({sdf:sdfRR(70*DPR,H/2,60*DPR,20*DPR,20*DPR),x0:10*DPR,y0:H/2-20*DPR,x1:130*DPR,y1:H/2+20*DPR,
      et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    const t=st.current.open.x;
    if(t>0.01){
      const mh=(items.length*rowH+12)*Math.min(1,t*1.4);
      surf.glass4({sdf:sdfRR((mx+mw/2)*DPR,(my+mh/2)*DPR,mw/2*DPR,mh/2*DPR,8*DPR),x0:mx*DPR,y0:my*DPR,x1:(mx+mw)*DPR,y1:(my+mh)*DPR,
        et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
      if(st.current.sub.x>0.01){
        const sw2=100, sh2=sub.length*26+10;
        surf.glass4({sdf:sdfRR((mx-sw2/2-4)*DPR,(my+2*rowH+6+sh2/2)*DPR,sw2/2*DPR,sh2/2*DPR,8*DPR),
          x0:(mx-sw2-4)*DPR,y0:(my+2*rowH+6)*DPR,x1:(mx-4)*DPR,y1:(my+2*rowH+6+sh2)*DPR,
          et:10*DPR,...CAP,...CAP_STRIP,tintMix:0.12});
      }
    }
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    label(ctx,tr,70*DPR,H/2,`500 10.5px ${FONT}`,MUT,1,'center');
    if(t>0.5){
      items.forEach((it,i)=>{
        const y=(my+8+i*rowH+rowH/2)*DPR;
        const danger=i===items.length-1;
        label(ctx,it,(mx+12)*DPR,y,`500 11px ${FONT}`,danger?'#fcd34d':INK,1);
        if(i===2){
          ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=1.3*DPR; ctx.lineCap='round'; ctx.lineJoin='round';
          chevronPath(ctx,(mx+mw-14)*DPR,y,3.5*DPR,1); ctx.restore();
        }
      });
      if(st.current.sub.x>0.5){
        sub.forEach((sIt,i)=>{
          label(ctx,sIt,(mx-100+10)*DPR,(my+2*rowH+6+5+i*26+13)*DPR,`500 10.5px ${FONT}`,INK,1);
        });
      }
    }
  });
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={(e)=>{
        const rc=cvRef.current!.getBoundingClientRect();
        const x=e.clientX-rc.left, y=e.clientY-rc.top;
        if(open){
          if(x>=mx&&x<=mx+mw){
            const i=Math.floor((y-my-8)/rowH);
            if(i===2){ setSubOpen(v=>!v); return; }
            if(i>=0&&i<items.length){ onPick?.(items[i]); setOpen(false); setSubOpen(false); return; }
          }
          setOpen(false); setSubOpen(false); return;
        }
        if(x>=10&&x<=130&&y>cssH/2-20&&y<cssH/2+20){ setOpen(true); }
      }}/>
  </div>;
}

// ---------------------------------------------------------------- GlassRatingStars
export function GlassRatingStars({initial=4,total=5,onRate,ariaLabel='rating'}:{
  initial?:number; total?:number; onRate?:(n:number)=>void; ariaLabel?:string;
}){
  const [val,setVal]=useState(initial);
  const [hov,setHov]=useState(-1);
  const star=26, gap=10;
  const cssW=star*total+gap*(total-1)+36, cssH=52, W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const st=useRef({pop:new Spring(1)});
  const starPath=(ctx:CanvasRenderingContext2D,cx:number,cy:number,r:number)=>{
    ctx.beginPath();
    for(let i=0;i<10;i++){
      const rr=i%2===0?r:r*0.45, a=-Math.PI/2+i*Math.PI/5;
      const px=cx+Math.cos(a)*rr, py=cy+Math.sin(a)*rr;
      i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);
    }
    ctx.closePath();
  };
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    stepAll(st.current,dt);
    baseCard(surf,W,H,H/2-3*DPR,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const eff=hov>=0?hov+1:val;
    for(let i=0;i<total;i++){
      const cx=(18+i*(star+gap)+star/2)*DPR, cy=H/2;
      const on=i<eff;
      ctx.save();
      if(on){ ctx.fillStyle=OLIVE; starPath(ctx,cx,cy,star/2*DPR*st.current.pop.x); ctx.fill(); }
      else { ctx.strokeStyle=MUT; ctx.lineWidth=1.4*DPR; ctx.globalAlpha=0.7; starPath(ctx,cx,cy,star/2*DPR); ctx.stroke(); }
      ctx.restore();
    }
  });
  return <canvas ref={cvRef} role="slider" aria-label={ariaLabel} aria-valuenow={val}
    style={{width:cssW,height:cssH,display:'block',cursor:'pointer',touchAction:'manipulation'}}
    onPointerMove={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=Math.floor((x-18)/(star+gap));
      const ni=i>=0&&i<total?i:-1;
      if(ni!==hov){ setHov(ni); Spring.version++; }
    }}
    onPointerLeave={()=>{ setHov(-1); Spring.version++; }}
    onPointerDown={(e)=>{
      const rc=cvRef.current!.getBoundingClientRect();
      const x=e.clientX-rc.left;
      const i=Math.floor((x-18)/(star+gap));
      if(i>=0&&i<total){ setVal(i+1); onRate?.(i+1); st.current.pop.set(1); Spring.version++; }
    }}/>;
}

// ---------------------------------------------------------------- GlassSkeleton
export function GlassSkeleton({maxWidth=320,ariaLabel='loading placeholder'}:{
  maxWidth?:number; ariaLabel?:string;
}){
  const [wrapRef,cssW]=useFit(maxWidth,240);
  const cssH=150, W=cssW*DPR, H=cssH*DPR, R=10*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  const t0=useRef(0);
  // local loop: shimmer must not keep the shared Spring system awake (it would repaint every glass component on the page)
  useEffect(()=>{
    let raf=0;
    const loop=(t:number)=>{
      if(!t0.current) t0.current=t;
      drawRef.current((t-t0.current)/1400%1);
      raf=requestAnimationFrame(loop);
    };
    if(!REDUCED) raf=requestAnimationFrame(loop);
    else drawRef.current(0.4);
    return ()=>cancelAnimationFrame(raf);
  },[cssW,cssH]);
  const drawRef=useRef((ph:number)=>{});
  drawRef.current=(ph:number)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    baseCard(surf,W,H,R,0);
    const ctx=cv.getContext('2d')!;
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    const shim=(x:number,y:number,w:number,h:number,r:number)=>{
      ctx.save(); ctx.fillStyle='rgba(232,238,246,0.24)';
      roundRectPath(ctx,x,y,w,h,r); ctx.fill();
      const gx=x-ph*(w+120*DPR)+60*DPR;
      const g=ctx.createLinearGradient(gx,0,gx+90*DPR,0);
      g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(0.5,'rgba(255,255,255,0.55)'); g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.beginPath(); roundRectPath(ctx,x,y,w,h,r); ctx.clip();
      ctx.fillStyle=g; ctx.fillRect(x,y,w,h); ctx.restore();
    };
    // avatar + lines + block
    ctx.save();
    shim(16*DPR,16*DPR,36*DPR,36*DPR,18*DPR);
    shim(62*DPR,22*DPR,(cssW-150)*DPR,9*DPR,4.5*DPR);
    shim(62*DPR,38*DPR,(cssW-190)*DPR,9*DPR,4.5*DPR);
    shim(16*DPR,64*DPR,(cssW-32)*DPR,52*DPR,8*DPR);
    shim(16*DPR,126*DPR,(cssW-220)*DPR,9*DPR,4.5*DPR);
    ctx.restore();
  };
  return <div ref={wrapRef} style={{width:'100%',maxWidth:maxWidth}}>
    <canvas ref={cvRef} role="progressbar" aria-label={ariaLabel}
      style={{width:cssW,height:cssH,display:'block'}}/>
  </div>;
}
