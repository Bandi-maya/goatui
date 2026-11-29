"use client";
import {useEffect,useState} from 'react';
import {PremiumTabs} from './PremiumTabs';
import './TabBatchA.css';

/* ---------- 1. Contact: a small studio's contact page ---------- */

const callDays=[['Tue','25'],['Wed','26'],['Thu','27']];
const callTimes=['10:00','11:30','14:00','16:30'];

function EmailPanel(){
 const [topic,setTopic]=useState('project');const[name,setName]=useState('');const[from,setFrom]=useState('');const[msg,setMsg]=useState('');const[sent,setSent]=useState(false);
 if(sent)return <div className="contact-done" role="status"><b>Message on its way.</b><p>Thanks{name?`, ${name.split(' ')[0]}`:''}. A real person reads every note, usually within one working day.</p><button onClick={()=>{setSent(false);setMsg('');}}>Write another message</button></div>;
 return <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}>
  <div className="contact-topic" role="radiogroup" aria-label="What is this about?">
   {[['project','A new project'],['press','Press'],['hello','Just saying hello']].map(([v,l])=><button type="button" role="radio" aria-checked={topic===v} className={topic===v?'is-picked':''} onClick={()=>setTopic(v)} key={v}>{l}</button>)}
  </div>
  <div className="contact-fields">
   <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Ananya Rao" required/></label>
   <label>Email<input type="email" value={from} onChange={e=>setFrom(e.target.value)} placeholder="ananya@example.com" required/></label>
  </div>
  <label className="contact-message">Message<textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Tell us what you are making, and when it needs to exist." required/></label>
  <div className="contact-actions"><span>Replies within one working day.</span><button className="contact-send" type="submit">Send message</button></div>
 </form>;
}

function CallPanel(){
 const [day,setDay]=useState(0);const[time,setTime]=useState(-1);const[booked,setBooked]=useState('');
 if(booked)return <div className="contact-done" role="status"><b>Intro call held for you.</b><p>{booked}. We call you, so no waiting on hold. A calendar invite follows by email.</p><button onClick={()=>{setBooked('');setTime(-1);}}>Pick a different time</button></div>;
 return <div className="contact-call">
  <p className="contact-call-intro">Book a twenty minute intro call. We talk through what you need; you decide afterwards.</p>
  <div className="contact-day-row" role="radiogroup" aria-label="Choose a day">
   {callDays.map(([d,n],i)=><button role="radio" aria-checked={day===i} className={day===i?'is-picked':''} onClick={()=>{setDay(i);setTime(-1);}} key={d}><span>{d}</span><b>{n}</b></button>)}
  </div>
  <div className="contact-time-row" role="radiogroup" aria-label="Choose a time">
   {callTimes.map((t,i)=><button role="radio" aria-checked={time===i} className={time===i?'is-picked':''} onClick={()=>setTime(i)} key={t}>{t}</button>)}
  </div>
  <div className="contact-actions"><span>Prefer to call yourself? <b>+91 80 4123 8864</b></span><button className="contact-send" disabled={time<0} onClick={()=>setBooked(`${callDays[day][0]} ${callDays[day][1]} Nov, ${callTimes[time]} IST`)}>Hold this slot</button></div>
 </div>;
}

function VisitPanel(){
 const [directions,setDirections]=useState(false);
 return <div className="contact-visit">
  <div className="contact-map" role="img" aria-label="Illustrated map of the streets around the studio"><i className="map-road r1"/><i className="map-road r2"/><i className="map-road r3"/><i className="map-block b1"/><i className="map-block b2"/><i className="map-block b3"/><span className="map-pin">◉</span></div>
  <div className="contact-visit-info">
   <p><b>Fern &amp; Field Studio</b><br/>14 Lavelle Road, second floor<br/>Bengaluru 560001</p>
   <table><tbody>
    <tr><td>Mon – Fri</td><td>10:00 – 19:00</td></tr>
    <tr><td>Saturday</td><td>11:00 – 16:00</td></tr>
    <tr><td>Sunday</td><td>Closed</td></tr>
   </tbody></table>
   <button className="contact-directions" aria-expanded={directions} onClick={()=>setDirections(v=>!v)}>{directions?'Hide directions':'Show directions'}</button>
   {directions&&<ol className="contact-steps"><li>Metro to MG Road station, exit 3.</li><li>Walk five minutes south on Lavelle Road.</li><li>Look for the green door beside the bookshop.</li></ol>}
  </div>
 </div>;
}

export function ContactFormStudy(){
 const[vertical,setVertical]=useState(false);useEffect(()=>{const media=matchMedia("(min-width:701px)");const update=()=>setVertical(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[]);
 return <section className="taba-study contact-study" aria-label="Contact tabs study">
  <div className="contact-intro">
   <span className="contact-mark">Fern &amp; Field</span>
   <h2>Start a conversation.</h2>
   <p>A two-person studio that answers its own email. No forms into the void, no ticket numbers.</p>
   <small>Currently booking work for January 2027.</small>
  </div>
  <div className="contact-card">
   <PremiumTabs orientation={vertical?"vertical":"horizontal"} label="Ways to reach the studio" items={[
    {id:'email',label:'Email',content:<EmailPanel/>},
    {id:'call',label:'Call',content:<CallPanel/>},
    {id:'visit',label:'Visit',content:<VisitPanel/>},
   ]}/>
  </div>
 </section>;
}

/* ---------- 2. Radio-tag preference builder ---------- */

const prefGroups=[
 {id:'interest',title:'What pulls you?',note:'Pick the one you never get tired of.',options:['Making things','Understanding systems','Telling stories','Working with numbers','Helping people']},
 {id:'skill',title:'Where are you starting from?',note:'Honest answers make better plans.',options:['Just curious','Some practice','Working professionally','Teaching others']},
 {id:'availability',title:'When do you have an hour?',note:'Sessions are short. Consistency beats length.',options:['Early mornings','Lunch hours','Evenings','Weekends']},
];

export function PreferenceBuilderStudy(){
 const [picks,setPicks]=useState<Record<string,number>>({interest:-1,skill:-1,availability:-1});
 const [done,setDone]=useState(false);
 const chosen=prefGroups.every(g=>picks[g.id]>=0);
 return <section className="taba-study prefs-study" aria-label="Preference builder tabs study">
  <header className="prefs-top">
   <div className="prefs-logo">◔ <b>skillpath</b></div>
   <div className="prefs-progress" role="progressbar" aria-label="Setup progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={2}><span style={{width:'50%'}}/></div>
   <span className="prefs-step">Step 2 of 4</span>
  </header>
  <div className="prefs-body">
   <h2>Shape your first month.</h2>
   <p className="prefs-sub">Three quick choices. You can change all of this later.</p>
   <PremiumTabs label="Preference groups" items={prefGroups.map((g)=>({id:g.id,label:g.id[0].toUpperCase()+g.id.slice(1),badge:picks[g.id]>=0?'✓':undefined,content:
    <div className="prefs-panel">
     <h3>{g.title}</h3>
     <p>{g.note}</p>
     <div className="prefs-tags" role="radiogroup" aria-label={g.title}>
      {g.options.map((o,i)=><button role="radio" aria-checked={picks[g.id]===i} className={picks[g.id]===i?'is-picked':''} onClick={()=>{setPicks(p=>({...p,[g.id]:i}));setDone(false);}} key={o}>{o}</button>)}
     </div>
    </div>}))}/>
  </div>
  <footer className="prefs-foot">
   <div className="prefs-summary">
    {prefGroups.map(g=><span key={g.id} className={picks[g.id]>=0?'is-set':''}><small>{g.id}</small>{picks[g.id]>=0?g.options[picks[g.id]]:'Not picked yet'}</span>)}
   </div>
   {done
    ?<span className="prefs-set" role="status">You are set. Your first plan is being sketched.</span>
    :<button className="prefs-continue" disabled={!chosen} onClick={()=>setDone(true)}>Continue</button>}
  </footer>
 </section>;
}

/* ---------- 3. Photo editor ---------- */

const filterPresets:[string,string][]=[
 ['None','none'],
 ['Mono','grayscale(1) contrast(1.12)'],
 ['Chrome','saturate(1.65) contrast(1.18)'],
 ['Fade','brightness(1.12) saturate(.55)'],
 ['Warm','sepia(.34) saturate(1.35)'],
 ['Noir','grayscale(1) contrast(1.45) brightness(.92)'],
];
const aspects:[string,string][]=[['Original','4 / 3'],['Square','1 / 1'],['Portrait','4 / 5'],['Wide','16 / 9']];

function Scene({style}:{style?:React.CSSProperties}){
 return <div className="photo-scene" style={style} aria-hidden="true">
  <i className="sc-sky"/><i className="sc-sun"/><i className="sc-hill h1"/><i className="sc-hill h2"/><i className="sc-water"/><i className="sc-glint"/>
 </div>;
}

export function PhotoEditorStudy(){
 const [exposure,setExposure]=useState(0);const[contrast,setContrast]=useState(0);const[warmth,setWarmth]=useState(0);const[fade,setFade]=useState(0);
 const [aspect,setAspect]=useState(0);const[angle,setAngle]=useState(0);
 const [preset,setPreset]=useState(0);const[frame,setFrame]=useState(0);
 const adjust=`brightness(${1+exposure/130}) contrast(${1+contrast/110}) sepia(${warmth/220})`;
 const full=`${filterPresets[preset][1]==='none'?'':filterPresets[preset][1]+' '}${adjust}`;
 const reset=()=>{setExposure(0);setContrast(0);setWarmth(0);setFade(0);setPreset(0);setAngle(0);};
 return <section className="taba-study photo-study" aria-label="Photo editor tabs study">
  <div className="photo-top"><span className="photo-dots"><i/><i/><i/></span><b>monsoon-lake.raw</b><span className="photo-zoom">80%<small> ⌕</small></span></div>
  <div className="photo-layout">
   <aside className="photo-rail"><b>▤</b><span>◐</span><span>✂</span><span>✦</span><span>⌗</span><footer>?</footer></aside>
   <div className="photo-canvas-wrap">
    <div className="photo-frame" style={{aspectRatio:aspects[aspect][1]}}>
     <div className="photo-rot" style={{transform:`rotate(${angle}deg) scale(1.12)`}}>
      <Scene style={{filter:full}}/>
      {fade>0&&<i className="photo-fade" style={{opacity:fade/160}}/>}
     </div>
    </div>
    <div className="photo-strip">
     {['s1','s2','s3','s4'].map((s,i)=><button key={s} aria-pressed={frame===i} aria-label={`Select frame ${i+1}`} className={frame===i?'is-picked':''} onClick={()=>setFrame(i)}><Scene style={frame===i?{filter:full}:undefined}/></button>)}
    </div>
   </div>
   <div className="photo-tools">
    <PremiumTabs label="Editing tools" items={[
     {id:'adjust',label:'Adjust',content:<div className="photo-panel">
      {([['Exposure',exposure,setExposure],['Contrast',contrast,setContrast],['Warmth',warmth,setWarmth],['Fade',fade,setFade]] as const).map(([l,v,set])=>
       <label className="photo-slider" key={l}><span>{l}<b>{v>0?`+${v}`:v}</b></span><input type="range" min={l==='Fade'?0:-50} max={l==='Fade'?100:50} value={v} onChange={e=>set(+e.target.value)} aria-label={l}/></label>)}
      <button className="photo-reset" onClick={reset}>Reset everything</button>
     </div>},
     {id:'crop',label:'Crop',content:<div className="photo-panel">
      <div className="photo-aspects" role="radiogroup" aria-label="Aspect ratio">
       {aspects.map(([l,r],i)=><button role="radio" aria-checked={aspect===i} className={aspect===i?'is-picked':''} onClick={()=>setAspect(i)} key={l}><i className="aspect-box" style={{aspectRatio:r}} aria-hidden="true"/>{l}</button>)}
      </div>
      <label className="photo-slider"><span>Straighten<b>{angle>0?`+${angle}`:angle}°</b></span><input type="range" min={-5} max={5} step={0.5} value={angle} onChange={e=>setAngle(+e.target.value)} aria-label="Straighten"/></label>
      <p className="photo-hint">The crop is non-destructive. The original file is never touched.</p>
     </div>},
     {id:'filters',label:'Filters',content:<div className="photo-panel">
      <div className="photo-filters">
       {filterPresets.map(([l,f],i)=><button key={l} aria-pressed={preset===i} className={preset===i?'is-picked':''} onClick={()=>setPreset(i)}><span><Scene style={f==='none'?undefined:{filter:f}}/></span>{l}</button>)}
      </div>
      <p className="photo-hint">Filters stack with your adjustments, so you can keep tuning afterwards.</p>
     </div>},
    ]}/>
   </div>
  </div>
  <div className="photo-status"><span>ISO 200　 ƒ/5.6　 1/250</span><span>{filterPresets[preset][0]==='None'?'No filter':filterPresets[preset][0]} · {aspects[aspect][0]} · Edits are local to this preview</span></div>
 </section>;
}

/* ---------- 4. Checkout: delivery / pickup / digital ---------- */

const checkoutItems=[['Everyday notebook, dot grid ×2','₹640'],['Brass ballpoint pen','₹450'],['Washi tape set','₹210']];
const pickupPoints=[['Indiranagar','12th Main Road','0.8 km','Open until 21:00'],['Koramangala','5th Block, near the park','3.1 km','Open until 20:30'],['Jayanagar','4th T Block complex','5.4 km','Open until 20:00']];

/* ---------- 5. Hiring pipeline ---------- */

type Cand={ini:string;name:string;from:string;stage:number;match:number;when:string;note:string};
const stages=['Screening','Portfolio','Interview','Offer'];
const initialCands:Cand[]=[
 {ini:'AR',name:'Arjun Raman',from:'Currently at Loom & Co',stage:2,match:92,when:'2 days ago',note:'Strong systems thinking. Portfolio review went well; the team liked the fintech case study.'},
 {ini:'PK',name:'Priya Krishnan',from:'Freelance, Kochi',stage:1,match:88,when:'3 days ago',note:'Editorial work is excellent. Waiting on the second portfolio piece she promised.'},
 {ini:'DS',name:'Dev Sharma',from:'Currently at Northwind',stage:0,match:81,when:'5 days ago',note:'Good motion sensibility. Resume reads more engineering than design; worth a call.'},
 {ini:'MI',name:'Mira Iyer',from:'Recently at Paperplane',stage:2,match:85,when:'1 week ago',note:'Warm, organised, asks the right questions. Second round scheduled for Friday.'},
];
const interviews=[['25','Nov','Mira Iyer','Portfolio walkthrough','Sana (Design Lead)','Video · 45 min'],['26','Nov','Arjun Raman','Design exercise review','Tom (Head of Product)','Onsite · 90 min'],['28','Nov','Priya Krishnan','Introductory call','Sana (Design Lead)','Video · 30 min']];
const initialOffers=[{name:'Kabir Anand',level:'Senior Product Designer',comp:'₹38 LPA',status:1},{name:'Rhea D’Souza',level:'Product Designer II',comp:'₹26 LPA',status:2},{name:'Aditya Menon',level:'Design Intern',comp:'₹40k / month',status:0}];
const offerStates=['Draft','Sent','Signed'];

/* ---------- 6. Travel planner ---------- */

const routeDays=[
 {day:'Day 1',title:'Bengaluru to the coast',stops:[['08:00','Leave home','Fuel up and pick up the good playlist.'],['13:30','Lunch near Hassan','The place with the garden seating, not the highway one.'],['17:00','Check in at Mangaluru','Drop bags, breathe, do nothing for an hour.'],['19:30','Panambur beach walk','Sunset is around 18:45 this time of year.']]},
 {day:'Day 2',title:'Slow morning, old town',stops:[['07:30','Breakfast at the homestay','Neer dosa, apparently famous locally.'],['10:00','St Aloysius chapel','The painted ceiling. About forty minutes is enough.'],['13:00','Seafood lunch','Ask what came in that morning.'],['16:30','Lighthouse Hill','Short climb, big view.']]},
 {day:'Day 3',title:'Udupi day trip',stops:[['09:00','Drive to Udupi','About an hour up the coast.'],['11:00','Temple square and market','Pick up the banana chips everyone mentions.'],['15:00','Malpe beach','Boats to St Mary’s Island if the sea is calm.'],['19:00','Back for dinner','Early night before the drive home.']]},
];
const stays=[['Coconut Grove Homestay','Family-run, 6 rooms','₹3,200','4.7','sk'],['The Cliff House','Sea-facing, breakfast included','₹5,800','4.5','cl'],['Backwater Lodge','Quiet, on the river','₹4,100','4.8','bk']];
const savedPlaces=[['Kudroli temple','Place','2 km from stay'],['Pabbas ice cream','Food','Book the evening slot'],['Surathkal lighthouse','Place','Windy, hold your hat'],['Pilikula artisan village','Day trip','Closed Mondays']];

/* ---------- Compact tab navigations for the Tabs components page ---------- */

/* ---------- Batch ---------- */

export default function TabBatchA(){
 return <>
  <div className="taba-studies"><ContactFormStudy/><PreferenceBuilderStudy/><PhotoEditorStudy/></div>
  
 </>;
}
