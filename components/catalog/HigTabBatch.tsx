"use client";
import {useEffect,useLayoutEffect,useRef,useState,type KeyboardEvent as RKeyboardEvent,type ReactNode} from 'react';
import './HigTabBatch.css';

/* ---------- 10. FluidCapsuleTabs ---------- */
type Tab={id:string;label:string;content:ReactNode};
const DEMO_TABS:Tab[]=[
 {id:'preview',label:'Preview',content:<p className="hta-demo">The capsule springs between tabs and stretches with velocity, like a physical lens sliding on a rail.</p>},
 {id:'code',label:'Code',content:<p className="hta-demo"><code>transform: translateX(...) scaleX(...)</code> - GPU-only, never animating width or left.</p>},
 {id:'props',label:'Props',content:<p className="hta-demo">Arrow keys move between tabs. Home and End jump to the edges, matching platform conventions.</p>},
];
export function FluidCapsuleTabs({tabs=DEMO_TABS,defaultValue,onChange}:{tabs?:Tab[];defaultValue?:string;onChange?:(id:string)=>void}){
 const [active,setActive]=useState(defaultValue??tabs[0]?.id);
 const [bar,setBar]=useState({x:0,w:0,stretch:0});
 const list=useRef<HTMLDivElement|null>(null);
 const btnRefs=useRef<(HTMLButtonElement|null)[]>([]);
 const idx=Math.max(0,tabs.findIndex(t=>t.id===active));
 const measure=()=>{
  const el=btnRefs.current[idx];const wrap=list.current;
  if(!el||!wrap)return;
  const r=el.getBoundingClientRect();const wr=wrap.getBoundingClientRect();
  setBar(prev=>{
   const x=r.left-wr.left+wrap.scrollLeft;
   const stretch=Math.min(0.35,Math.abs(x-prev.x)/Math.max(1,wr.width)*0.9);
   return {x,w:r.width,stretch};
  });
 };
 useLayoutEffect(measure,[idx,tabs.length]);
 useEffect(()=>{
  const wrap=list.current;if(!wrap)return;
  const ro=new ResizeObserver(measure);
  ro.observe(wrap);
  return ()=>ro.disconnect();
 });
 const pick=(id:string,i:number)=>{
  setActive(id);onChange?.(id);btnRefs.current[i]?.focus();
 };
 const key=(e:RKeyboardEvent<HTMLDivElement>)=>{
  let next=-1;
  if(e.key==='ArrowRight')next=(idx+1)%tabs.length;
  if(e.key==='ArrowLeft')next=(idx-1+tabs.length)%tabs.length;
  if(e.key==='Home')next=0;
  if(e.key==='End')next=tabs.length-1;
  if(next>=0){pick(tabs[next].id,next);e.preventDefault();}
 };
 return <div className="hta-tabs">
  <div ref={list} className="hta-list" role="tablist" aria-label="Views" onKeyDown={key}>
   <span className="hta-capsule" style={{transform:`translateX(${bar.x}px)`,width:bar.w}} aria-hidden="true">
    <span className="hta-capsule-core" style={{transform:`scaleX(${1+bar.stretch})`}}/>
   </span>
   {tabs.map((t,i)=>(
    <button key={t.id} ref={(el)=>{btnRefs.current[i]=el;}} role="tab" aria-selected={t.id===active} tabIndex={t.id===active?0:-1}
     className={`hta-tab ${t.id===active?'is-active':''}`} onClick={()=>pick(t.id,i)}>{t.label}</button>
   ))}
  </div>
  {tabs.map(t=>(
   <div key={t.id} role="tabpanel" hidden={t.id!==active} className="hta-panel">{t.content}</div>
  ))}
 </div>;
}
