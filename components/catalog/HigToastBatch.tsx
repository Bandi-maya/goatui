"use client";
import {useCallback,useEffect,useRef,useState,type PointerEvent as RPointerEvent,type ReactNode} from 'react';
import './HigToastBatch.css';

/* ---------- 13. PhysicsToastStack ---------- */
type Kind='success'|'error'|'info';
type Toast={id:number;kind:Kind;title:string;body:string;leaving:boolean};
let seq=0;
const stroke={fill:'none',stroke:'currentColor',strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round'} as const;
const KIND_ICON:Record<Kind,ReactNode>={
 success:<svg viewBox="0 0 24 24" {...stroke} strokeWidth={2}><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>,
 error:<svg viewBox="0 0 24 24" {...stroke} strokeWidth={2}><path d="M7 7l10 10M17 7L7 17"/></svg>,
 info:<svg viewBox="0 0 24 24" {...stroke} strokeWidth={2}><circle cx="12" cy="12" r="8.5" strokeWidth={1.5}/><path d="M12 11v5" strokeWidth={2}/><circle cx="12" cy="8" r=".4" fill="currentColor" strokeWidth={2}/></svg>,
};
const SAMPLES:Record<Kind,{title:string;body:string}>={
 success:{title:'Copied to clipboard',body:'The component source is ready to paste.'},
 error:{title:'Build failed',body:'Type error in SliderFamily.tsx, line 214.'},
 info:{title:'New version',body:'v2.4 adds the kinetic command palette.'},
};
function ToastCard({t,onDismiss}:{t:Toast;onDismiss:(id:number)=>void}){
 const [dx,setDx]=useState(0);
 const startX=useRef(0);const dragging=useRef(false);
 const down=(e:RPointerEvent<HTMLDivElement>)=>{
  dragging.current=true;startX.current=e.clientX;
  (e.target as HTMLElement).closest('.hto-toast')?.setPointerCapture?.(e.pointerId);
 };
 const move=(e:RPointerEvent<HTMLDivElement>)=>{if(dragging.current)setDx(e.clientX-startX.current);};
 const up=()=>{
  if(!dragging.current)return;dragging.current=false;
  if(Math.abs(dx)>72){setDx(dx>0?320:-320);setTimeout(()=>onDismiss(t.id),180);}
  else setDx(0);
 };
 return <div className={`hto-toast is-${t.kind} ${t.leaving?'is-leaving':''}`} role="status"
  style={{transform:`translateX(${dx}px)`,opacity:Math.max(0,1-Math.abs(dx)/200)}}
  onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
  <span className="hto-ic" aria-hidden="true">{KIND_ICON[t.kind]}</span>
  <span className="hto-text"><b>{t.title}</b><span>{t.body}</span></span>
  <button type="button" className="hto-x" aria-label="Dismiss" onClick={()=>onDismiss(t.id)}>
   <svg viewBox="0 0 24 24" {...stroke} strokeWidth={2} style={{width:12,height:12}}><path d="M7 7l10 10M17 7L7 17"/></svg>
  </button>
  <span className="hto-life" aria-hidden="true"/>
 </div>;
}
export function PhysicsToastStack({auto=true}:{auto?:boolean}){
 const [toasts,setToasts]=useState<Toast[]>([]);
 const timers=useRef<Record<number,ReturnType<typeof setTimeout>>>({});
 const dismiss=useCallback((id:number)=>{
  setToasts(prev=>prev.map(t=>t.id===id?{...t,leaving:true}:t));
  setTimeout(()=>setToasts(prev=>prev.filter(t=>t.id!==id)),260);
  clearTimeout(timers.current[id]);delete timers.current[id];
 },[]);
 const push=useCallback((kind:Kind)=>{
  const id=++seq;
  setToasts(prev=>[{id,kind,leaving:false,...SAMPLES[kind]},...prev].slice(0,3));
  timers.current[id]=setTimeout(()=>dismiss(id),4200);
 },[dismiss]);
 useEffect(()=>{
  if(!auto)return;
  const t=setTimeout(()=>push('success'),700);
  return ()=>clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);
 useEffect(()=>()=>{Object.values(timers.current).forEach(clearTimeout);},[]);
 return <div className="hto-demo">
  <div className="hto-actions">
   {(['success','error','info'] as Kind[]).map(k=>(
    <button key={k} type="button" className={`hto-btn is-${k}`} onClick={()=>push(k)}>{k==='success'?'Success':k==='error'?'Error':'Info'}</button>
   ))}
  </div>
  <div className="hto-stack" aria-live="polite">
   {toasts.map(t=><ToastCard key={t.id} t={t} onDismiss={dismiss}/>)}
  </div>
 </div>;
}
