"use client";
import {useRef,useState,type PointerEvent as RPointerEvent} from 'react';
import './HigCardBatch.css';

/* ---------- 12. InteractiveBentoCard ---------- */
const SERIES=[22,31,28,42,39,55,51,66,62,78,74,90];
export function InteractiveBentoCard({title='Render time',caption='Median across the last 12 releases'}:{title?:string;caption?:string}){
 const ref=useRef<HTMLDivElement|null>(null);
 const [tilt,setTilt]=useState(false);
 const max=Math.max(...SERIES);
 const pts=SERIES.map((v,i)=>`${(i*(300/(SERIES.length-1))).toFixed(1)},${(64-(v/max)*56).toFixed(1)}`).join(' ');
 const last=SERIES[SERIES.length-1];
 const onMove=(e:RPointerEvent<HTMLDivElement>)=>{
  const el=ref.current;if(!el)return;
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',`${(((e.clientX-r.left)/r.width)*100).toFixed(1)}%`);
  el.style.setProperty('--my',`${(((e.clientY-r.top)/r.height)*100).toFixed(1)}%`);
  const rx=((e.clientY-r.top)/r.height-0.5)*-4;
  const ry=((e.clientX-r.left)/r.width-0.5)*5;
  el.style.setProperty('--rx',`${rx.toFixed(2)}deg`);
  el.style.setProperty('--ry',`${ry.toFixed(2)}deg`);
 };
 const clear=()=>{const el=ref.current;if(!el)return;setTilt(false);el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');};
 return <div ref={ref} className={`hca-card ${tilt?'is-tilt':''}`} onPointerMove={(e)=>{setTilt(true);onMove(e);}} onPointerLeave={clear}>
  <div className="hca-glow" aria-hidden="true"/>
  <div className="hca-head">
   <div className="hca-title"><b>{title}</b><span>{caption}</span></div>
   <span className="hca-badge"><i aria-hidden="true"/>Live</span>
  </div>
  <div className="hca-stat">
   <b>{last} ms</b>
   <span className="hca-delta">-12% vs previous</span>
  </div>
  <svg className="hca-chart" viewBox="0 0 300 72" preserveAspectRatio="none" role="img" aria-label={`Line chart rising to ${last} milliseconds`}>
   <defs><linearGradient id="hcaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="hsl(var(--primary))" stopOpacity=".18"/><stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0"/></linearGradient></defs>
   <polygon points={`0,72 ${pts} 300,72`} fill="url(#hcaFill)"/>
   <polyline className="hca-line" points={pts} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
  </svg>
  <div className="hca-foot"><span>p50 across all routes</span><span className="hca-mono">updated 4 s ago</span></div>
 </div>;
}
