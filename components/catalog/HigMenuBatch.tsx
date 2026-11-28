"use client";
import {useEffect,useMemo,useRef,useState,type KeyboardEvent as RKeyboardEvent,type ReactNode} from 'react';
import './HigMenuBatch.css';

/* ---------- 11. KineticCommandPalette ---------- */
type Cmd={id:string;group:string;label:string;hint?:string;icon:ReactNode};
const stroke={fill:'none',stroke:'currentColor',strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round'} as const;
const ICONS={
 doc:<svg viewBox="0 0 24 24" {...stroke}><path d="M6.5 3.5h7.5l4.5 4.5v12.5h-12Z"/><path d="M14 3.5V8h4.5"/></svg>,
 copy:<svg viewBox="0 0 24 24" {...stroke}><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 5.5v-1a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" transform="translate(1 1)"/></svg>,
 theme:<svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" opacity=".85"/></svg>,
 play:<svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="8.5"/><path d="M10 8.5l6 3.5-6 3.5Z" fill="currentColor" stroke="none"/></svg>,
 share:<svg viewBox="0 0 24 24" {...stroke}><path d="M12 15V4M8 7.5L12 4l4 3.5"/><path d="M5 12.5v6a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-6"/></svg>,
};
const DEFAULT_CMDS:Cmd[]=[
 {id:'new',group:'Create',label:'New component',hint:'N',icon:ICONS.doc},
 {id:'dup',group:'Create',label:'Duplicate current variant',hint:'D',icon:ICONS.copy},
 {id:'theme',group:'View',label:'Toggle light and dark',hint:'T',icon:ICONS.theme},
 {id:'replay',group:'View',label:'Replay entrance animation',hint:'R',icon:ICONS.play},
 {id:'share',group:'Share',label:'Copy preview link',hint:'S',icon:ICONS.share},
];
export function KineticCommandPalette({commands=DEFAULT_CMDS,onPick}:{commands?:Cmd[];onPick?:(id:string)=>void}){
 const [query,setQuery]=useState('');
 const [sel,setSel]=useState(0);
 const [picked,setPicked]=useState<string|null>(null);
 const listRef=useRef<HTMLDivElement|null>(null);
 const q=query.trim().toLowerCase();
 const rows=useMemo(()=>commands.filter(c=>!q||c.label.toLowerCase().includes(q)||c.group.toLowerCase().includes(q)),[commands,q]);
 const type=(v:string)=>{setQuery(v);setSel(0);};
 useEffect(()=>{
  const el=listRef.current?.querySelector('[data-sel="true"]');
  el?.scrollIntoView({block:'nearest'});
 },[sel]);
 const pick=(c:Cmd)=>{
  setPicked(c.id);onPick?.(c.id);
  setTimeout(()=>setPicked(null),1400);
 };
 const key=(e:RKeyboardEvent<HTMLInputElement>)=>{
  if(e.key==='ArrowDown'){setSel(s=>Math.min(rows.length-1,s+1));e.preventDefault();}
  if(e.key==='ArrowUp'){setSel(s=>Math.max(0,s-1));e.preventDefault();}
  if(e.key==='Enter'&&rows[sel]){pick(rows[sel]);e.preventDefault();}
  if(e.key==='Escape'){type('');e.preventDefault();}
 };
 return <div className="hme-palette" role="dialog" aria-label="Command palette">
  <span className="hme-sheen" aria-hidden="true"/>
  <div className="hme-inputrow">
   <svg viewBox="0 0 24 24" className="hme-search" {...stroke} aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
   <input className="hme-input" value={query} placeholder="Type a command or search" aria-label="Search commands" aria-activedescendant={rows[sel]?`hme-${rows[sel].id}`:undefined} role="combobox" aria-expanded="true" aria-controls="hme-list" onChange={(e)=>type(e.target.value)} onKeyDown={key}/>
   <kbd className="hme-kbd">esc</kbd>
  </div>
  <div ref={listRef} className="hme-list" id="hme-list" role="listbox" aria-label="Commands">
   {rows.length===0&&<p className="hme-empty">No commands match &ldquo;{query}&rdquo;.</p>}
   {rows.map((c,i)=>{
    const head=i===0||rows[i-1].group!==c.group?c.group:null;
    return <div key={c.id}>
     {head&&<div className="hme-group">{head}</div>}
     <button type="button" id={`hme-${c.id}`} role="option" aria-selected={i===sel} data-sel={i===sel}
      className={`hme-row ${i===sel?'is-sel':''} ${picked===c.id?'is-picked':''}`}
      onPointerEnter={()=>setSel(i)} onClick={()=>pick(c)}>
      <span className="hme-row-ic" aria-hidden="true">{picked===c.id?<svg viewBox="0 0 24 24" {...stroke} strokeWidth={2}><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>:c.icon}</span>
      <span className="hme-row-label">{c.label}</span>
      {c.hint&&<kbd className="hme-kbd">{c.hint}</kbd>}
     </button>
    </div>;
   })}
  </div>
  <div className="hme-foot"><span><kbd className="hme-kbd">↑↓</kbd> move</span><span><kbd className="hme-kbd">↵</kbd> run</span><span><kbd className="hme-kbd">esc</kbd> clear</span></div>
 </div>;
}
