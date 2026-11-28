"use client";
import {useCallback,useEffect,useRef,useState,type PointerEvent as RPointerEvent} from 'react';
import './HigActionBatch.css';

/* Shared: magnetic proximity tracking. Writes --mx/--my in px, GPU-only. */
function useMagnet<T extends HTMLElement>(strength:number){
 const ref=useRef<T|null>(null);
 const onMove=useCallback((e:RPointerEvent<T>)=>{
  const el=ref.current;if(!el)return;
  const r=el.getBoundingClientRect();
  const x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);
  el.style.setProperty('--mx',`${(x*0.18*strength).toFixed(1)}px`);
  el.style.setProperty('--my',`${(y*0.24*strength).toFixed(1)}px`);
 },[strength]);
 const onLeave=useCallback(()=>{const el=ref.current;if(!el)return;el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px');},[]);
 return {ref,onMove,onLeave};
}

function ArrowIcon(){return <svg viewBox="0 0 24 24" className="hac-ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;}
function CheckIcon(){return <svg viewBox="0 0 24 24" className="hac-ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>;}
function LockIcon(){return <svg viewBox="0 0 24 24" className="hac-ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>;}

/* ---------- 1. MagneticDetentButton ---------- */
export function MagneticDetentButton({label='Get started',onConfirm}:{label?:string;onConfirm?:()=>void}){
 const {ref,onMove,onLeave}=useMagnet<HTMLButtonElement>(1);
 const [done,setDone]=useState(false);
 const press=()=>{if(done)return;setDone(true);onConfirm?.();setTimeout(()=>setDone(false),1600);};
 return <span className="hac-stage">
  <button ref={ref} type="button" className={`hac-magnet ${done?'is-done':''}`} onPointerMove={onMove} onPointerLeave={onLeave} onClick={press} aria-live="polite">
   <span className="hac-magnet-sheen" aria-hidden="true"/>
   <span className="hac-magnet-body">
    <span className="hac-magnet-label">{done?'Confirmed':label}</span>
    <span className="hac-magnet-ic" aria-hidden="true">{done?<CheckIcon/>:<ArrowIcon/>}</span>
   </span>
  </button>
 </span>;
}

/* ---------- 2. RefractiveLensPill ---------- */
export function RefractiveLensPill({label='Lens'}:{label?:string}){
 const {ref,onMove,onLeave}=useMagnet<HTMLButtonElement>(0.6);
 return <span className="hac-stage">
  <button ref={ref} type="button" className="hac-lens" onPointerMove={onMove} onPointerLeave={onLeave}>
   <span className="hac-lens-rim" aria-hidden="true"/>
   <span className="hac-lens-sweep" aria-hidden="true"/>
   <svg viewBox="0 0 24 24" className="hac-ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="7.2"/><path d="M8.8 10.4a3.6 3.6 0 0 1 2.6-2.2"/></svg>
   <span>{label}</span>
  </button>
 </span>;
}

/* ---------- 3. HoldToConfirmTrigger ---------- */
const HOLD_MS=1200;
export function HoldToConfirmTrigger({label='Hold to confirm',onConfirm}:{label?:string;onConfirm?:()=>void}){
 const [pct,setPct]=useState(0);
 const [done,setDone]=useState(false);
 const raf=useRef(0);const startT=useRef(0);const holding=useRef(false);
 const R=26,C=2*Math.PI*R;
 const down=()=>{
  if(done)return;
  holding.current=true;startT.current=performance.now()-pct*HOLD_MS;
  const tick=(t:number)=>{
   if(!holding.current)return;
   const p=Math.min(1,(t-startT.current)/HOLD_MS);
   setPct(p);
   if(p>=1){holding.current=false;setDone(true);onConfirm?.();setTimeout(()=>{setDone(false);setPct(0);},1800);return;}
   raf.current=requestAnimationFrame(tick);
  };
  raf.current=requestAnimationFrame(tick);
 };
 const up=()=>{holding.current=false;cancelAnimationFrame(raf.current);if(!done)setPct(0);};
 useEffect(()=>()=>cancelAnimationFrame(raf.current),[]);
 return <span className="hac-stage">
  <button type="button" className={`hac-hold ${done?'is-done':''}`}
   onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
   onKeyDown={(e)=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)down();}} onKeyUp={(e)=>{if(e.key===' '||e.key==='Enter')up();}}
   aria-pressed={done} aria-label={done?'Confirmed':`${label}, press and hold`}>
   <svg viewBox="0 0 64 64" className="hac-hold-ring" aria-hidden="true">
    <circle cx="32" cy="32" r={R} className="hac-hold-track"/>
    <circle cx="32" cy="32" r={R} className="hac-hold-fill" style={{strokeDasharray:C,strokeDashoffset:C*(1-pct)}}/>
   </svg>
   <span className="hac-hold-core">{done?<CheckIcon/>:<LockIcon/>}</span>
   <span className="hac-hold-label">{done?'Confirmed':pct>0?'Keep holding':label}</span>
  </button>
 </span>;
}

/* ---------- 4. SplitMorphAction ---------- */
export function SplitMorphAction({label='Deploy',onDone}:{label?:string;onDone?:()=>void}){
 const [state,setState]=useState<'idle'|'busy'|'done'>('idle');
 const go=()=>{
  if(state!=='idle')return;
  setState('busy');
  setTimeout(()=>{setState('done');onDone?.();setTimeout(()=>setState('idle'),1600);},1400);
 };
 return <span className="hac-stage">
  <button type="button" className={`hac-split is-${state}`} onClick={go} aria-live="polite" aria-busy={state==='busy'}>
   <span className="hac-split-half hac-split-left">
    {state==='idle'&&<span>{label}</span>}
    {state==='busy'&&<span className="hac-split-spin" aria-hidden="true"/>}
    {state==='done'&&<span>Live</span>}
   </span>
   <span className="hac-split-half hac-split-right" aria-hidden={state!=='idle'}>
    {state==='done'?<CheckIcon/>:<svg viewBox="0 0 24 24" className="hac-ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v13M6.5 9.5L12 3l5.5 6.5"/><path d="M5 21h14"/></svg>}
   </span>
  </button>
 </span>;
}
