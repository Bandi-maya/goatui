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

/* ---------- 8. MomentumRangeSlider ---------- */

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
