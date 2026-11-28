"use client";
import {useCallback,useEffect,useRef,useState,type ChangeEvent,type DragEvent as RDragEvent,type KeyboardEvent as RKeyboardEvent,type PointerEvent as RPointerEvent} from 'react';
import './HigInputBatch.css';

function TickIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:12,height:12}}><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>;}
function UploadIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:26,height:26}}><path d="M12 16V5M6.5 10.5L12 5l5.5 5.5"/><path d="M4.5 19.5h15"/></svg>;}
function FileIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}><path d="M6 3.5h8L19 8.5v12H6Z"/><path d="M14 3.5V9h5"/></svg>;}

/* ---------- 5. PrecisionValidatedInput ---------- */
type Rule={id:string;label:string;test:(v:string)=>boolean};
const DEFAULT_RULES:Rule[]=[
 {id:'len',label:'At least 8 characters',test:v=>v.length>=8},
 {id:'num',label:'One number',test:v=>/\d/.test(v)},
 {id:'sym',label:'One symbol',test:v=>/[^A-Za-z0-9]/.test(v)},
];
export function PrecisionValidatedInput({label='Workspace key',placeholder='e.g. north-2026-ops',rules=DEFAULT_RULES,onValidate}:{label?:string;placeholder?:string;rules?:Rule[];onValidate?:(ok:boolean)=>void}){
 const [value,setValue]=useState('');
 const [touched,setTouched]=useState(false);
 const [shake,setShake]=useState(0);
 const passed=rules.map(r=>r.test(value));
 const ok=passed.every(Boolean);
 const submit=()=>{
  setTouched(true);
  onValidate?.(ok);
  if(!ok){setShake(s=>s+1);}
 };
 return <div className="hin-field">
  <label className="hin-label" htmlFor="hin-pvi">{label}</label>
  <div key={shake} className={`hin-inputwrap ${shake?'hin-shake':''} ${touched?(ok?'is-valid':'is-invalid'):''}`}>
   <input id="hin-pvi" className="hin-input" value={value} placeholder={placeholder} autoComplete="off" spellCheck={false}
    onChange={(e:ChangeEvent<HTMLInputElement>)=>setValue(e.target.value)}
    onBlur={()=>{if(value)setTouched(true);}}
    onKeyDown={(e:RKeyboardEvent<HTMLInputElement>)=>{if(e.key==='Enter')submit();}}
    aria-invalid={touched&&!ok} aria-describedby="hin-pvi-rules"/>
   <button type="button" className="hin-go" onClick={submit} aria-label="Validate">{touched&&ok?<TickIcon/>:<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14}}><path d="M5 12h14M13 6l6 6-6 6"/></svg>}</button>
  </div>
  <ul className="hin-rules" id="hin-pvi-rules">
   {rules.map((r,i)=>(
    <li key={r.id} className={passed[i]?'is-pass':touched?'is-fail':''}>
     <span className="hin-rule-dot" aria-hidden="true">{passed[i]?<TickIcon/>:null}</span>{r.label}
    </li>
   ))}
  </ul>
  {touched&&!ok&&<p className="hin-msg" role="alert">Keep going - the remaining rules above still need a pass.</p>}
  {touched&&ok&&<p className="hin-msg is-ok" role="status">Valid. This key is ready to use.</p>}
 </div>;
}

/* ---------- 6. SegmentedOtpMatrix ---------- */
const OTP_LEN=6;
export function SegmentedOtpMatrix({length=OTP_LEN,onComplete}:{length?:number;onComplete?:(code:string)=>void}){
 const [digits,setDigits]=useState<string[]>(()=>Array.from({length},()=> ''));
 const [state,setState]=useState<'idle'|'done'>('idle');
 const refs=useRef<(HTMLInputElement|null)[]>([]);
 const setAt=(i:number,d:string)=>{
  setDigits(prev=>{const next=[...prev];next[i]=d;return next;});
 };
 const commit=(next:string[])=>{
  if(next.every(d=>d!=='')){setState('done');onComplete?.(next.join(''));setTimeout(()=>{setDigits(Array.from({length},()=> ''));setState('idle');refs.current[0]?.focus();},1800);}
 };
 const change=(i:number)=>(e:ChangeEvent<HTMLInputElement>)=>{
  const raw=e.target.value.replace(/\D/g,'');
  if(!raw){setAt(i,'');return;}
  setDigits(prev=>{
   const next=[...prev];
   const chars=raw.split('').slice(0,length-i);
   chars.forEach((c,k)=>{next[i+k]=c;});
   queueMicrotask(()=>{refs.current[Math.min(i+chars.length,length-1)]?.focus();commit(next);});
   return next;
  });
 };
 const key=(i:number)=>(e:RKeyboardEvent<HTMLInputElement>)=>{
  if(e.key==='Backspace'&&!digits[i]&&i>0){refs.current[i-1]?.focus();setAt(i-1,'');e.preventDefault();}
  if(e.key==='ArrowLeft'&&i>0){refs.current[i-1]?.focus();e.preventDefault();}
  if(e.key==='ArrowRight'&&i<length-1){refs.current[i+1]?.focus();e.preventDefault();}
 };
 return <div className={`hin-otp ${state==='done'?'is-done':''}`} role="group" aria-label="One-time passcode">
  <div className="hin-otp-cells">
   {digits.map((d,i)=>(
    <input key={i} ref={(el)=>{refs.current[i]=el;}} className="hin-otp-cell" value={d} inputMode="numeric" autoComplete={i===0?'one-time-code':'off'}
     aria-label={`Digit ${i+1} of ${length}`} maxLength={length}
     onChange={change(i)} onKeyDown={key(i)}
     onFocus={(e)=>e.target.select()}
     style={{transitionDelay:state==='done'?`${i*45}ms`:'0ms'}}/>
   ))}
  </div>
  <p className="hin-otp-hint" aria-live="polite">{state==='done'?'Code verified':`Enter the ${length}-digit code from your authenticator`}</p>
 </div>;
}

/* ---------- 7. MechanicalDetentToggle ---------- */
export function MechanicalDetentToggle({label='Live sync',defaultChecked=false,onChange}:{label?:string;defaultChecked?:boolean;onChange?:(v:boolean)=>void}){
 const [on,setOn]=useState(defaultChecked);
 const [dragX,setDragX]=useState<number|null>(null);
 const track=useRef<HTMLButtonElement|null>(null);
 const TRAVEL=24;
 const flip=(v:boolean)=>{setOn(v);onChange?.(v);};
 const down=(e:RPointerEvent<HTMLButtonElement>)=>{
  const el=track.current;if(!el)return;
  el.setPointerCapture(e.pointerId);
  const startX=e.clientX;const base=on?TRAVEL:0;let moved=false;
  const move=(ev:PointerEvent)=>{const dx=ev.clientX-startX;if(Math.abs(dx)>3)moved=true;setDragX(Math.max(0,Math.min(TRAVEL,base+dx)));};
  const up=(ev:PointerEvent)=>{
   el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
   const dx=ev.clientX-startX;const final=base+dx;
   setDragX(null);
   flip(moved?final>TRAVEL/2:!on);
  };
  el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 };
 const x=dragX??(on?TRAVEL:0);
 return <button ref={track} type="button" role="switch" aria-checked={on} className={`hin-toggle ${on?'is-on':''}`} onPointerDown={down} onKeyDown={(e)=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip(!on);}}}>
  <span className="hin-toggle-groove" aria-hidden="true">
   <span className="hin-toggle-tick"/><span className="hin-toggle-tick"/>
   <span className={`hin-toggle-knob ${dragX!==null?'is-drag':''}`} style={{transform:`translateX(${x}px)`}}>
    <span className="hin-toggle-ridge"/>
   </span>
  </span>
  <span className="hin-toggle-label">{label}</span>
  <span className="hin-toggle-state" aria-hidden="true">{on?'On':'Off'}</span>
 </button>;
}

/* ---------- 8. MomentumRangeSlider ---------- */
export function MomentumRangeSlider({label='Brush size',min=0,max=100,defaultValue=42,unit='px',onChange}:{label?:string;min?:number;max?:number;defaultValue?:number;unit?:string;onChange?:(v:number)=>void}){
 const [value,setValue]=useState(defaultValue);
 const [active,setActive]=useState(false);
 const track=useRef<HTMLDivElement|null>(null);
 const vel=useRef(0);const lastX=useRef(0);const lastT=useRef(0);const glide=useRef(0);
 const pct=(max-min)?(value-min)/(max-min):0;
 const setFromClientX=(cx:number)=>{
  const el=track.current;if(!el)return;
  const r=el.getBoundingClientRect();
  const p=Math.max(0,Math.min(1,(cx-r.left)/r.width));
  const v=Math.round(min+p*(max-min));
  setValue(v);onChange?.(v);
 };
 const down=(e:RPointerEvent<HTMLDivElement>)=>{
  cancelAnimationFrame(glide.current);
  const el=track.current;if(!el)return;
  el.setPointerCapture(e.pointerId);
  setActive(true);setFromClientX(e.clientX);
  lastX.current=e.clientX;lastT.current=performance.now();vel.current=0;
  const move=(ev:PointerEvent)=>{
   const now=performance.now();const dt=Math.max(1,now-lastT.current);
   vel.current=(ev.clientX-lastX.current)/dt;lastX.current=ev.clientX;lastT.current=now;
   setFromClientX(ev.clientX);
  };
  const up=()=>{
   el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
   setActive(false);
   let v0=vel.current;if(Math.abs(v0)<0.05)return;
   const step=()=>{
    const el2=track.current;if(!el2)return;
    const r=el2.getBoundingClientRect();
    v0*=0.94;
    setValue(prev=>{
     const next=Math.max(min,Math.min(max,prev+(v0*16/r.width)*(max-min)));
     const rounded=Math.round(next);
     if(rounded===min||rounded===max||Math.abs(v0)<0.02){return rounded;}
     glide.current=requestAnimationFrame(step);
     return rounded;
    });
   };
   glide.current=requestAnimationFrame(step);
  };
  el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 };
 useEffect(()=>()=>cancelAnimationFrame(glide.current),[]);
 return <div className={`hin-slider ${active?'is-active':''}`}>
  <div className="hin-slider-head"><span className="hin-label">{label}</span><output className="hin-slider-out" aria-live="polite">{value}{unit}</output></div>
  <div ref={track} className="hin-slider-track" role="slider" tabIndex={0} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-label={label}
   onPointerDown={down}
   onKeyDown={(e)=>{const d=max-min;const s=e.shiftKey?Math.max(1,Math.round(d/5)):Math.max(1,Math.round(d/50));if(e.key==='ArrowRight'||e.key==='ArrowUp'){setValue(v=>Math.min(max,v+s));e.preventDefault();}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){setValue(v=>Math.max(min,v-s));e.preventDefault();}}}>
   <span className="hin-slider-ticks" aria-hidden="true">{[0,1,2,3,4].map(i=><i key={i} style={{left:`${i*25}%`}}/>)}</span>
   <span className="hin-slider-fill" style={{transform:`translateY(-50%) scaleX(${pct})`}} aria-hidden="true"/>
   <span className="hin-slider-thumb" style={{left:`calc(${pct} * (100% - 20px))`}} aria-hidden="true"/>
  </div>
 </div>;
}

/* ---------- 9. KineticFileDropzone ---------- */
type DFile={name:string;size:number;progress:number;done:boolean};
export function KineticFileDropzone({hint='Drop images or video',onFiles}:{hint?:string;onFiles?:(names:string[])=>void}){
 const [over,setOver]=useState(false);
 const [files,setFiles]=useState<DFile[]>([]);
 const input=useRef<HTMLInputElement|null>(null);
 const rafs=useRef<number[]>([]);
 const add=useCallback((list:FileList|null)=>{
  const incoming:DFile[]=list&&list.length
   ?Array.from(list).slice(0,3).map(f=>({name:f.name,size:f.size,progress:0,done:false}))
   :[{name:'lakeside-hero.mp4',size:18_400_000,progress:0,done:false},{name:'cover-still.png',size:2_100_000,progress:0,done:false}];
  onFiles?.(incoming.map(f=>f.name));
  setFiles(prev=>[...incoming,...prev].slice(0,4));
  incoming.forEach((f)=>{
   const step=()=>{
    setFiles(prev=>prev.map(p=>p.name===f.name&&!p.done?{...p,progress:Math.min(1,p.progress+0.028+Math.random()*0.02),done:p.progress+0.028>=1}:p));
    rafs.current.push(requestAnimationFrame(step));
   };
   rafs.current.push(requestAnimationFrame(step));
  });
 },[onFiles]);
 useEffect(()=>()=>{rafs.current.forEach(cancelAnimationFrame);},[]);
 const drop=(e:RDragEvent<HTMLDivElement>)=>{e.preventDefault();setOver(false);add(e.dataTransfer?.files??null);};
 const fmt=(n:number)=>n>1_000_000?`${(n/1_000_000).toFixed(1)} MB`:`${Math.max(1,Math.round(n/1000))} KB`;
 return <div className="hin-drop-wrap">
  <div className={`hin-drop ${over?'is-over':''}`} role="button" tabIndex={0} aria-label="Upload files"
   onClick={()=>input.current?.click()} onKeyDown={(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.current?.click();}}}
   onDragOver={(e)=>{e.preventDefault();setOver(true);}} onDragLeave={()=>setOver(false)} onDrop={drop}>
   <svg className="hin-drop-frame" aria-hidden="true"><rect x="1.5" y="1.5" rx="9"/></svg>
   <span className="hin-drop-inner">
    <span className={`hin-drop-ic ${over?'is-over':''}`}><UploadIcon/></span>
    <b>{over?'Release to upload':hint}</b>
    <small>or browse from this device - up to 200 MB each</small>
   </span>
   <input ref={input} type="file" multiple hidden onChange={(e)=>{add(e.target.files);e.target.value='';}}/>
  </div>
  {files.length>0&&(
   <ul className="hin-files">
    {files.map(f=>(
     <li key={f.name} className={f.done?'is-done':''}>
      <FileIcon/>
      <span className="hin-file-name">{f.name}</span>
      <span className="hin-file-bar" aria-hidden="true"><i style={{transform:`scaleX(${f.done?1:f.progress})`}}/></span>
      <span className="hin-file-meta">{f.done?'Done':fmt(f.size)}</span>
     </li>
    ))}
   </ul>
  )}
 </div>;
}
