"use client";
import {useState} from 'react';
import './HigFormBatch.css';

/* ---------- 15. StepValidationTracker ---------- */
type Step={id:string;label:string;detail:string};
const STEPS:Step[]=[
 {id:'account',label:'Account',detail:'Email and password'},
 {id:'profile',label:'Profile',detail:'Display name and avatar'},
 {id:'review',label:'Review',detail:'Confirm the details'},
 {id:'done',label:'Done',detail:'Ready to publish'},
];
function StepIcon({state}:{state:'done'|'current'|'next'}){
 if(state==='done')return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>;
 return null;
}
export function StepValidationTracker({onComplete}:{onComplete?:()=>void}){
 const [step,setStep]=useState(0);
 const [email,setEmail]=useState('');
 const [err,setErr]=useState('');
 const [shake,setShake]=useState(0);
 const emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 const progress=step/(STEPS.length-1);
 const advance=()=>{
  if(step===0&&!emailOk){
   setErr('Enter a valid email to continue.');setShake(s=>s+1);return;
  }
  setErr('');
  if(step===STEPS.length-2)onComplete?.();
  setStep(s=>Math.min(STEPS.length-1,s+1));
 };
 const back=(i:number)=>{if(i<step){setStep(i);setErr('');}};
 return <div className="hfo-tracker">
  <ol className="hfo-rail">
   <span className="hfo-line" aria-hidden="true"><i style={{transform:`scaleY(${progress})`}}/></span>
   {STEPS.map((s,i)=>{
    const state=i<step?'done':i===step?'current':'next';
    return <li key={s.id} className={`is-${state}`}>
     <button type="button" className="hfo-node" onClick={()=>back(i)} disabled={i>=step} aria-current={i===step?'step':undefined} aria-label={`${s.label}${i<step?', completed, go back':''}`}>
      <span className="hfo-dot"><StepIcon state={state}/>{i===step&&<i className="hfo-ping" aria-hidden="true"/>}</span>
      <span className="hfo-meta"><b>{s.label}</b><small>{s.detail}</small></span>
     </button>
    </li>;
   })}
  </ol>
  {step===0&&(
   <div key={shake} className={`hfo-gate ${shake?'hfo-shake':''}`}>
    <label htmlFor="hfo-email">Work email</label>
    <input id="hfo-email" type="email" value={email} placeholder="you@studio.com" autoComplete="off"
     onChange={(e)=>{setEmail(e.target.value);if(err)setErr('');}}
     aria-invalid={!!err} aria-describedby={err?'hfo-err':undefined}/>
    {err&&<p id="hfo-err" className="hfo-err" role="alert">{err}</p>}
   </div>
  )}
  <div className="hfo-actions">
   <span className="hfo-count">Step {Math.min(step+1,STEPS.length)} of {STEPS.length}</span>
   {step<STEPS.length-1
    ?<button type="button" className="hfo-next" onClick={advance}>{step===STEPS.length-2?'Finish':'Continue'}</button>
    :<span className="hfo-done" role="status">All steps complete</span>}
  </div>
 </div>;
}
