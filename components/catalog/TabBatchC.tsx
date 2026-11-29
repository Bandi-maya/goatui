"use client";
import {useState} from 'react';
import {PremiumTabs} from './PremiumTabs';
import './TabBatchC.css';

/* ---------- 1. Kanban project (Cadence) ---------- */
type Task={id:string;title:string;tag:string;who:string;due:string;col:number;prio:number;start:number;len:number};
const kbInit:Task[]=[
 {id:'KB-101',title:'Empty state for the mobile board',tag:'Design',who:'AK',due:'Thu',col:0,prio:2,start:0,len:2},
 {id:'KB-102',title:'Sprint summary email copy',tag:'Content',who:'RS',due:'Fri',col:0,prio:1,start:1,len:2},
 {id:'KB-103',title:'Drag preview flickers on scroll',tag:'Bug',who:'JL',due:'Today',col:1,prio:3,start:0,len:3},
 {id:'KB-104',title:'Column virtualization pass',tag:'Perf',who:'JL',due:'Wed',col:1,prio:2,start:2,len:3},
 {id:'KB-105',title:'Keyboard move between columns',tag:'Access',who:'AK',due:'Mon',col:2,prio:1,start:0,len:2},
 {id:'KB-106',title:'Archive sprint 11 cards',tag:'Chore',who:'RS',due:'Done',col:2,prio:0,start:3,len:2},
];
const kbCols=['To do','In progress','Done'];
const kbDays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const prioWord=['Low','Medium','High','Urgent'];
export function KanbanStudy(){
 const[tasks,setTasks]=useState(kbInit);
 const[mine,setMine]=useState(false);
 const[sel,setSel]=useState('KB-103');
 const[n,setN]=useState(0);
 const move=(id:string)=>setTasks(ts=>ts.map(t=>t.id===id?{...t,col:(t.col+1)%3}:t));
 const add=(ci:number)=>{setN(x=>x+1);setTasks(ts=>[...ts,{id:`KB-${107+n}`,title:'Untitled task',tag:'Design',who:'JL',due:'—',col:ci,prio:0,start:4,len:1}]);};
 const vis=(t:Task)=>!mine||t.who==='JL';
 const card=(t:Task)=><article className="kb-card" key={t.id}><i className="kb-tag" data-t={t.tag}>{t.tag}</i><p>{t.title}</p><footer><span className="tbc-av" data-p={t.who}>{t.who}</span><time>{t.due}</time><button aria-label={`Move ${t.id} to ${kbCols[(t.col+1)%3]}`} onClick={()=>move(t.id)}>→</button></footer></article>;
 const board=<div className="kb-board">{kbCols.map((c,ci)=><section className="kb-col" key={c} aria-label={`${c} column`}><div className="kb-col-head"><b>{c}</b><span>{tasks.filter(t=>t.col===ci).length}</span></div>{tasks.filter(t=>t.col===ci&&vis(t)).map(card)}<button className="kb-add" onClick={()=>add(ci)}>＋ New card</button></section>)}</div>;
 const list=<div className="kb-list" role="table" aria-label="Sprint tasks"><div className="kb-row kb-row-head" role="row"><span>Key</span><span>Task</span><span>Status</span><span>Priority</span><span>Owner</span><span>Due</span></div>{tasks.filter(vis).map(t=><div className="kb-row" role="row" key={t.id}><span className="kb-id">{t.id}</span><span className="kb-title">{t.title}</span><button className="kb-status" data-c={t.col} onClick={()=>move(t.id)} aria-label={`Status ${kbCols[t.col]}. Activate to move to ${kbCols[(t.col+1)%3]}`}>{kbCols[t.col]}</button><span className="kb-prio" role="img" aria-label={`${prioWord[t.prio]} priority`}>{[0,1,2].map(d=><i key={d} data-on={d<t.prio}/>)}</span><span className="tbc-av" data-p={t.who}>{t.who}</span><time>{t.due}</time></div>)}</div>;
 const picked=tasks.find(t=>t.id===sel);
 const timeline=<div className="kb-gantt"><div className="kb-gantt-days">{kbDays.map(d=><span key={d}>{d}</span>)}</div><div className="kb-gantt-body"><i className="kb-today" style={{left:'38%'}}><b>Today</b></i>{tasks.filter(vis).map(t=><button key={t.id} className="kb-bar" data-c={t.col} data-sel={sel===t.id} style={{left:`${t.start/7*100}%`,width:`${t.len/7*100}%`}} onClick={()=>setSel(t.id)} aria-pressed={sel===t.id}><span>{t.id}</span>{t.title}</button>)}</div>{picked&&<p className="kb-gantt-detail"><b>{picked.id}</b> {picked.title} · Owner {picked.who} · {kbDays[picked.start]}–{kbDays[Math.min(6,picked.start+picked.len-1)]}</p>}</div>;
 return <section className="tbc-study tbc-kanban" aria-label="Kanban project tabs study">
  <div className="kb-top"><b className="kb-logo"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="#4774bd" strokeWidth="2.2"/><path d="M8 1.4 A6.6 6.6 0 0 1 14.6 8 L8 8 Z" fill="#4774bd"/></svg>Cadence</b><span className="kb-search">⌕ Search tasks</span><span className="tbc-av" data-p="JL">JL</span></div>
  <div className="kb-head"><div><h2>Mobile board <span>Sprint 12</span></h2><p>Nov 16 – Nov 27 · 6 tasks · 3 people</p></div><button className="kb-filter" aria-pressed={mine} onClick={()=>setMine(v=>!v)}>{mine?'✓ Assigned to me':'Assigned to me'}</button></div>
  <PremiumTabs label="Sprint views" items={[{id:'board',label:'Board',content:board},{id:'list',label:'List',content:list},{id:'timeline',label:'Timeline',content:timeline}]}/>
 </section>;
}

/* ---------- 2. Analytics (Lantern) ---------- */
const anRanges=['7 days','30 days','90 days'];
const anData=[
 {visitors:'8,214',views:'19,402',bounce:'41%',avg:'2m 18s',d:['+12%','+9%','−3%','+6%'],bars:[34,41,38,52,47,61,58,72,66,78,84,92],ev:[['signup_click',412],['doc_open',388],['share_invite',301],['search_run',264],['theme_toggle',149]],fun:[['Visited site',8214],['Viewed pricing',2310],['Started trial',486],['Subscribed',121]]},
 {visitors:'31,908',views:'78,114',bounce:'44%',avg:'2m 04s',d:['+6%','+4%','+1%','−2%'],bars:[22,28,26,35,31,44,40,52,48,57,63,71],ev:[['signup_click',1718],['doc_open',1502],['search_run',1188],['share_invite',1104],['theme_toggle',642]],fun:[['Visited site',31908],['Viewed pricing',8806],['Started trial',1893],['Subscribed',402]]},
 {visitors:'96,431',views:'241,775',bounce:'39%',avg:'2m 31s',d:['+18%','+15%','−6%','+11%'],bars:[18,22,27,25,33,38,36,44,49,58,64,77],ev:[['signup_click',5204],['doc_open',4781],['search_run',3902],['share_invite',3410],['theme_toggle',1877]],fun:[['Visited site',96431],['Viewed pricing',27119],['Started trial',6084],['Subscribed',1341]]},
];
const fmt=(n:number)=>n.toLocaleString('en-US');

/* ---------- 3. Learning app (Chapterhouse) ---------- */
const lnQs=[{q:'Which of these is a serif typeface?',opts:['Inter','Georgia','Futura','Space Grotesk'],a:1,why:'Georgia has small finishing strokes at the ends of its letterforms. That is what makes it a serif.'},{q:'What does tracking adjust?',opts:['Line height','Space between letters','Font weight','Paragraph width'],a:1,why:'Tracking is the uniform spacing applied across a range of letters.'}];

/* ---------- 4. Issue detail (Depot) ---------- */
const isCommits=[{h:'a41f9c2',m:'Focus the first field after cart re-render',w:'JL',t:'2h ago',f:['+18 −6  CartDrawer.tsx','+4 −1  useCart.ts']},{h:'7b03e8d',m:'Restore focus ring on quantity stepper',w:'AK',t:'5h ago',f:['+9 −2  Stepper.tsx']},{h:'e5c1a77',m:'Add regression test for checkout focus order',w:'JL',t:'1d ago',f:['+31 −0  checkout.focus.test.tsx']}];
const isChecksInit=[{n:'build (18.x)',s:'pass',t:'1m 42s'},{n:'lint + typecheck',s:'pass',t:'58s'},{n:'test: checkout flows',s:'fail',t:'3m 10s'},{n:'visual regression',s:'run',t:'queued'}];

/* ---------- 5. Delivery tracking (Bluecrate) ---------- */
const dvSteps=[['Parcel collected','Tue 09:12','Bengaluru hub'],['In transit','Tue 21:40','Left on route truck 14'],['Arrived locally','Wed 07:05','Mysuru depot'],['Out for delivery','Today 10:24','With courier · 4 stops away'],['Delivered','','By 7:00 pm today']];
const dvItems=[['Linen throw · Rust','Qty 1 · 1.2 kg','₹2,450'],['Ceramic pour-over set','Qty 1 · 0.8 kg','₹1,890'],['Cotton napkins, set of 4','Qty 2 · 0.3 kg','₹640']];

/* ---------- 6. Onboarding (Juniper) ---------- */
const obColors=['#7a5c3e','#3e6b5a','#4e6386','#8a4a52'];

/* ---------- Collection ---------- */
export default function TabBatchC(){
 return <div className="tbc-batch"><KanbanStudy/></div>;
}

/* ---------- Compact standalone tab bars (for the Tabs components page) ---------- */
const c3=(a:string,b:string,c:string)=>[{id:'1',label:a,content:<p className="tbc-c-note">{a} panel</p>},{id:'2',label:b,content:<p className="tbc-c-note">{b} panel</p>},{id:'3',label:c,content:<p className="tbc-c-note">{c} panel</p>}];
export function KanbanTabs(){return <div className="tbc-study tbc-c tbc-kanban"><PremiumTabs label="Sprint views" items={c3('Board','List','Timeline')}/></div>}
export function LearningTabs(){return <div className="tbc-study tbc-c tbc-learning"><PremiumTabs label="Course sections" items={c3('Lesson','Exercise','Notes')}/></div>}
export function DeliveryTabs(){return <div className="tbc-study tbc-c tbc-delivery"><PremiumTabs label="Shipment details" items={[{id:'1',label:'Status',content:<p className="tbc-c-note">Status panel</p>},{id:'2',label:'Items',badge:'3',content:<p className="tbc-c-note">Items panel</p>},{id:'3',label:'Support',content:<p className="tbc-c-note">Support panel</p>}]}/></div>}
