// @ts-nocheck
// GOAT UI glass pickers (own code) - date picker + tag input on the Drive liquid glass material.
import React, {useEffect, useRef, useState} from 'react';
import {GlassSurface, sdfRR, sdfCirc, roundRectPath, CAP, CAP_SEL, CAP_STRIP, LIME, WHITE, Spring, REDUCED, paintProBackdrop} from './glass-engine';
import {chevron} from './glass-tabs';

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
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW=['M','T','W','T','F','S','S'];

// ---------------------------------------------------------------- GlassDatePicker
export function GlassDatePicker({value,defaultValue,onChange,ariaLabel='date picker'}:{
  value?:Date; defaultValue?:Date; onChange?:(d:Date)=>void; ariaLabel?:string;
}){
  const init=defaultValue||new Date(2026,10,28);
  const [sel,setSel]=useState<Date>(value||init);
  const [open,setOpen]=useState(false);
  const [vm,setVm]=useState({y:sel.getFullYear(),m:sel.getMonth()});
  const cssW=300, TRIG=48, PANEL=252;
  const W=cssW*DPR, H=(TRIG+PANEL)*DPR;
  const {cvRef,surfRef}=useSurface(cssW,TRIG+PANEL);
  const st=useRef({openT:new Spring(0),hov:-1,hovA:new Spring(0)});
  useEffect(()=>{ st.current.openT.set(open?1:0); },[open]);
  useEffect(()=>{ if(value){ setSel(value); setVm({y:value.getFullYear(),m:value.getMonth()}); } },[value]);
  // month grid: weeks x 7 (Mon-first)
  const grid=()=>{
    const first=new Date(vm.y,vm.m,1);
    const lead=(first.getDay()+6)%7;
    const days=new Date(vm.y,vm.m+1,0).getDate();
    const cells:(number|null)[]=[];
    for(let i=0;i<lead;i++) cells.push(null);
    for(let d=1;d<=days;d++) cells.push(d);
    while(cells.length%7) cells.push(null);
    return cells;
  };
  const fmt=(d:Date)=>`${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)} ${d.getFullYear()}`;
  useRaf((dt)=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    if(!REDUCED){ st.current.openT.step(dt); st.current.hovA.step(dt); }
    else { st.current.openT.x=st.current.openT.target; st.current.hovA.x=st.current.hovA.target; }
    const t=st.current.openT.x;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    // trigger capsule
    surf.glass4({sdf:sdfRR(W/2,TRIG*DPR/2,W/2-3*DPR,TRIG*DPR/2-3*DPR,TRIG*DPR/2),x0:0,y0:0,x1:W,y1:TRIG*DPR,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.10});
    // panel
    const ph=PANEL*DPR*t;
    if(ph>4){
      const py=TRIG*DPR+8*DPR;
      surf.glass4({sdf:sdfRR(W/2,py+ph/2- (PANEL*DPR)*(1-t)/2,W/2-3*DPR,ph/2,10*DPR),x0:0,y0:py-4,x1:W,y1:py+PANEL*DPR,
        et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.11});
    }
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    // trigger label
    label(ctx,fmt(sel),18*DPR,TRIG*DPR/2,`500 13px ${FONT}`,INK,1);
    chevron(ctx,W-22*DPR,TRIG*DPR/2,5*DPR,Math.PI/2*(1-2*t),MUT,0.9);
    if(ph>8){
      ctx.save();
      ctx.beginPath(); ctx.rect(0,TRIG*DPR+8*DPR,W,ph); ctx.clip();
      ctx.globalAlpha=Math.min(1,t*1.5);
      const py=TRIG*DPR+8*DPR;
      // month header
      label(ctx,`${MONTHS[vm.m]} ${vm.y}`,W/2,py+20*DPR,`500 13px ${FONT}`,INK,1,'center');
      chevron(ctx,20*DPR,py+20*DPR,5*DPR,Math.PI,MUT,0.9);       // prev month
      chevron(ctx,W-20*DPR,py+20*DPR,5*DPR,0,MUT,0.9);            // next month
      // dow row
      const cw=(W-24*DPR)/7, gx0=12*DPR, gy0=py+40*DPR, rh=26*DPR;
      DOW.forEach((d,i)=>label(ctx,d,gx0+cw*(i+0.5),gy0,`500 10px ${FONT}`,MUT,0.9,'center'));
      const cells=grid();
      const today=new Date();
      cells.forEach((d,i)=>{
        if(!d) return;
        const cx=gx0+cw*((i%7)+0.5), cy=gy0+rh*(Math.floor(i/7)+1)-2*DPR;
        const isSel=d===sel.getDate()&&vm.m===sel.getMonth()&&vm.y===sel.getFullYear();
        const isToday=d===today.getDate()&&vm.m===today.getMonth()&&vm.y===today.getFullYear();
        if(isSel){
          ctx.save(); ctx.fillStyle='rgba(56,189,248,0.85)';
          ctx.beginPath(); ctx.arc(cx,cy,11*DPR,0,7); ctx.fill(); ctx.restore();
          label(ctx,String(d),cx,cy,`500 11.5px ${FONT}`,LIME,1,'center');
        } else {
          if(isToday){ ctx.save(); ctx.strokeStyle=MUT; ctx.lineWidth=DPR;
            ctx.beginPath(); ctx.arc(cx,cy,11*DPR,0,7); ctx.stroke(); ctx.restore(); }
          label(ctx,String(d),cx,cy,`400 11.5px ${FONT}`,INK,0.95,'center');
        }
      });
      ctx.restore();
    }
  });
  const click=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLCanvasElement).getBoundingClientRect();
    const px=e.clientX-r.left, py=e.clientY-r.top;
    if(py<=TRIG){ setOpen(!open); return; }
    if(!open) return;
    const pyo=TRIG+8;
    const rel=py-pyo;
    if(rel<36){ // month nav row
      if(px<44){ setVm(v=>({y:v.m===0?v.y-1:v.y,m:v.m===0?11:v.m-1})); Spring.version++; }
      else if(px>cssW-44){ setVm(v=>({y:v.m===11?v.y+1:v.y,m:v.m===11?0:v.m+1})); Spring.version++; }
      return;
    }
    const cw=(cssW-24)/7, gx0=12, gy0=36+4, rh=26;
    const col=Math.floor((px-gx0)/cw), row=Math.floor((rel-gy0-13)/rh);
    const cells=grid();
    const idx=row*7+col;
    if(row>=0&&col>=0&&col<7&&cells[idx]){
      const d=new Date(vm.y,vm.m,cells[idx]!);
      if(value===undefined) setSel(d);
      onChange?.(d);
      Spring.version++;
      setOpen(false);
    }
  };
  return <div style={{width:cssW,height:TRIG+(open?PANEL:0),overflow:'hidden',transition:'height 0.22s ease'}}>
    <canvas ref={cvRef} role="button" aria-label={ariaLabel} aria-expanded={open} tabIndex={0}
      style={{width:cssW,height:TRIG+PANEL,display:'block',cursor:'pointer',touchAction:'manipulation'}}
      onPointerDown={click}
      onKeyDown={(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpen(!open);} if(e.key==='Escape')setOpen(false);}}/>
  </div>;
}

// ---------------------------------------------------------------- GlassTagInput
export function GlassTagInput({tags,defaultTags=[],onChange,placeholder='Add tag...',maxWidth=320,ariaLabel='tag input'}:{
  tags?:string[]; defaultTags?:string[]; onChange?:(t:string[])=>void; placeholder?:string; maxWidth?:number; ariaLabel?:string;
}){
  const list=tags!==undefined?tags:defaultTags;
  const [vals,setVals]=useState<string[]>(list);
  const [text,setText]=useState('');
  const inputRef=useRef<HTMLInputElement|null>(null);
  useEffect(()=>{ if(tags!==undefined) setVals(tags); },[tags]);
  const CHIPF=`500 11.5px ${FONT}`;
  const chipW=(t:string)=>{
    const c=document.createElement('canvas').getContext('2d')!; c.font=CHIPF;
    return Math.ceil(c.measureText(t).width)/DPR+34; // text + x + padding (css px)
  };
  const [cssW,setCssW]=useState(maxWidth);
  const wrapRef=useRef<HTMLDivElement|null>(null);
  useEffect(()=>{
    const el=wrapRef.current; if(!el) return;
    const m=()=>setCssW(Math.max(180,Math.min(maxWidth,el.clientWidth||maxWidth)));
    m(); const ro=new ResizeObserver(m); ro.observe(el); return ()=>ro.disconnect();
  },[maxWidth]);
  // chip layout rows
  const lay=()=>{
    const rows:{t:string;x:number;y:number;w:number}[][]=[]; let x=12, y=8; const ch=26;
    const push=()=>{ if(rows.length===0||rows[rows.length-1][0]?.y!==y) rows.push([]); };
    for(const t of vals){
      const w=chipW(t);
      if(x+w>cssW-12&&x>12){ y+=ch+8; x=12; }
      push(); rows[rows.length-1].push({t,x,y,w}); x+=w+8;
    }
    return {rows,nextX:x,nextY:y,ch};
  };
  const L=lay();
  const cssH=L.nextY+L.ch+8+30; // chips + input row
  const W=cssW*DPR, H=cssH*DPR;
  const {cvRef,surfRef}=useSurface(cssW,cssH);
  useRaf(()=>{
    const surf=surfRef.current, cv=cvRef.current; if(!surf||!cv) return;
    const s=surf.s, ctx=cv.getContext('2d')!;
    s.setTransform(1,0,0,1,0,0); s.clearRect(0,0,W,H);
    paintProBackdrop(s,W,H);
    surf.glass4({sdf:sdfRR(W/2,H/2,W/2-2*DPR,H/2-2*DPR,14*DPR),x0:0,y0:0,x1:W,y1:H,
      et:11*DPR,...CAP,...CAP_STRIP,tintMix:0.09});
    // chips
    for(const row of L.rows) for(const c0 of row){
      const cx=(c0.x+c0.w/2)*DPR, cy=(c0.y+L.ch/2)*DPR, hw=c0.w/2*DPR, hh=L.ch/2*DPR;
      surf.glass4({sdf:sdfRR(cx,cy,hw,hh,hh),x0:cx-hw-14,y0:cy-hh-14,x1:cx+hw+14,y1:cy+hh+14,
        et:8*DPR,refrRim:30,...CAP_SEL});
    }
    ctx.clearRect(0,0,W,H); ctx.drawImage(surf.sc,0,0);
    for(const row of L.rows) for(const c0 of row){
      label(ctx,c0.t,(c0.x+12)*DPR,(c0.y+L.ch/2)*DPR,CHIPF,'#7dd3fc',1);
      label(ctx,'×',(c0.x+c0.w-13)*DPR,(c0.y+L.ch/2)*DPR,`400 13px ${FONT}`,MUT,0.9,'center');
    }
  });
  // repaint on state change (no springs here): wake painter
  useEffect(()=>{ Spring.version++; },[vals,cssW,text]);
  const commit=(nt:string[])=>{ if(tags===undefined) setVals(nt); onChange?.(nt); Spring.version++; };
  const click=(e:React.PointerEvent)=>{
    const r=(e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const px=e.clientX-r.left, py=e.clientY-r.top;
    for(const row of L.rows) for(const c0 of row){
      if(px>=c0.x&&px<=c0.x+c0.w&&py>=c0.y&&py<=c0.y+L.ch){
        if(px>c0.x+c0.w-26){ commit(vals.filter(v=>v!==c0.t)); return; }
      }
    }
    inputRef.current?.focus();
  };
  const key=(e:React.KeyboardEvent<HTMLInputElement>)=>{
    if(e.key==='Enter'&&text.trim()){ commit([...vals,text.trim()]); setText(''); }
    else if(e.key==='Backspace'&&!text&&vals.length){ commit(vals.slice(0,-1)); }
  };
  return <div ref={wrapRef} style={{position:'relative',width:'100%',maxWidth:maxWidth,cursor:'text'}} onPointerDown={click}>
    <canvas ref={cvRef} role="group" aria-label={ariaLabel} style={{width:cssW,height:cssH,display:'block'}}/>
    <input ref={inputRef} value={text} aria-label={ariaLabel}
      onChange={(e)=>setText(e.target.value)} onKeyDown={key} placeholder={vals.length?'':placeholder}
      style={{position:'absolute',left:Math.min(L.nextX+4,cssW-70),top:L.nextY+L.ch+8,width:Math.max(60,cssW-L.nextX-20),height:30,
        background:'transparent',border:'none',outline:'none',font:`500 12.5px ${FONT}`,color:INK,padding:0}}/>
  </div>;
}
