"use client";
import {useCallback,useEffect,useRef,useState,type PointerEvent as RPointerEvent} from 'react';
import './HigModalBatch.css';

/* ---------- 14. SpringDetentModal ---------- */
export function SpringDetentModal({defaultOpen=true,title='Publish component',onClose}:{defaultOpen?:boolean;title?:string;onClose?:()=>void}){
 const [open,setOpen]=useState(defaultOpen);
 const [dy,setDy]=useState(0);
 const [closing,setClosing]=useState(false);
 const drag=useRef<{startY:number;active:boolean}|null>(null);
 const close=useCallback(()=>{
  setClosing(true);
  setTimeout(()=>{setOpen(false);setClosing(false);setDy(0);onClose?.();},240);
 },[onClose]);
 useEffect(()=>{
  if(!open)return;
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape')close();};
  window.addEventListener('keydown',key);
  return ()=>window.removeEventListener('keydown',key);
 },[open,close]);
 const grabDown=(e:RPointerEvent<HTMLDivElement>)=>{
  drag.current={startY:e.clientY,active:true};
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
 };
 const grabMove=(e:RPointerEvent<HTMLDivElement>)=>{
  if(!drag.current?.active)return;
  setDy(Math.max(0,e.clientY-drag.current.startY));
 };
 const grabUp=()=>{
  if(!drag.current?.active)return;
  drag.current.active=false;
  if(dy>90){close();}else setDy(0);
 };
 return <div className="hmo-stage">
  {!open&&<button type="button" className="hmo-open" onClick={()=>setOpen(true)}>Open modal</button>}
  {open&&(
   <div className={`hmo-layer ${closing?'is-closing':''}`} role="dialog" aria-modal="true" aria-label={title}>
    <div className="hmo-backdrop" onClick={close}/>
    <div className={`hmo-sheet ${dy>0?'is-drag':''}`} style={{transform:`translateY(${dy}px)`}}>
     <div className="hmo-grab" onPointerDown={grabDown} onPointerMove={grabMove} onPointerUp={grabUp} onPointerCancel={grabUp} aria-hidden="true">
      <span className="hmo-handle"/>
     </div>
     <h3 className="hmo-title">{title}</h3>
     <p className="hmo-body">Publishes this variant to the catalog with its current tokens, motion and validation rules. Drag the sheet down or press Escape to cancel.</p>
     <label className="hmo-note-label" htmlFor="hmo-note">Release note</label>
     <input id="hmo-note" className="hmo-note" placeholder="What changed?" defaultValue="Spring entrance, drag-to-dismiss"/>
     <div className="hmo-actions">
      <button type="button" className="hmo-btn" onClick={close}>Cancel</button>
      <button type="button" className="hmo-btn is-primary" onClick={close}>Publish</button>
     </div>
    </div>
   </div>
  )}
 </div>;
}
