"use client";
import "./NewBatch.css";
import "./NewBatchC.css";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
const Ic = ({ i, s = 16 }: { i: any; s?: number }) => <HugeiconsIcon icon={i} size={s} strokeWidth={2} aria-hidden="true" />;

export function StepSurveyForm() {
  const steps = [
    { q: "How did you hear about us?", o: ["Search", "Friend", "Social", "Other"] },
    { q: "What will you build first?", o: ["Landing page", "Dashboard", "Mobile app", "Not sure"] },
    { q: "Team size?", o: ["Just me", "2 to 5", "6 to 20", "20+"] },
  ];
  const [s, setS] = useState(0);
  const [a, setA] = useState<string[]>([]);
  const done = s >= steps.length;
  if (done) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Thanks, all set</b><div className="nb-hint ok">{a.join(" · ")}</div><button className="nb-btn ghost" onClick={() => { setS(0); setA([]); }}>Start over</button></div>);
  const cur = steps[s];
  return (
    <div className="nb nb-card">
      <div className="nb-prog" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={s}><i style={{ width: `${(s / steps.length) * 100}%` }} /></div>
      <span className="nb-label" style={{ marginTop: 12 }}>Question {s + 1} of {steps.length}</span>
      <b style={{ display: "block", fontSize: 16, marginBottom: 10 }}>{cur.q}</b>
      <div className="nb-opts" role="radiogroup" aria-label={cur.q}>
        {cur.o.map((o) => (<button key={o} role="radio" aria-checked={a[s] === o} onClick={() => { const n = [...a]; n[s] = o; setA(n); }}><span>{o}</span>{a[s] === o && <Ic i={Tick02Icon} />}</button>))}
      </div>
      <div className="nb-row" style={{ marginTop: 14, justifyContent: "space-between" }}>
        <button className="nb-btn ghost" disabled={s === 0} onClick={() => setS(s - 1)}><Ic i={ArrowLeft01Icon} />Back</button>
        <button className="nb-btn" disabled={!a[s]} onClick={() => setS(s + 1)}>{s === steps.length - 1 ? "Finish" : "Next"}<Ic i={ArrowRight01Icon} /></button>
      </div>
    </div>
  );
}

export function NpsFeedbackForm() {
  const [n, setN] = useState<number | null>(null);
  const [t, setT] = useState("");
  const [sent, setSent] = useState(false);
  if (sent) return (<div className="nb nb-card" style={{ textAlign: "center" }}><b>Thank you</b><div className="nb-hint ok">Score {n}/10 received</div><button className="nb-btn ghost" onClick={() => { setSent(false); setN(null); setT(""); }}>Send another</button></div>);
  const tone = n === null ? "" : n >= 9 ? "What did you love most?" : n >= 7 ? "What would make it a 10?" : "What went wrong?";
  return (
    <form className="nb nb-card" onSubmit={(e) => { e.preventDefault(); if (n !== null) setSent(true); }}>
      <span className="nb-label">How likely are you to recommend us?</span>
      <div className="nb-nps" role="radiogroup" aria-label="Score from 0 to 10">
        {Array.from({ length: 11 }, (_, i) => (<button type="button" key={i} role="radio" aria-checked={n === i} onClick={() => setN(i)}>{i}</button>))}
      </div>
      <div className="nb-row nb-hint" style={{ justifyContent: "space-between" }}><span>Not likely</span><span>Very likely</span></div>
      {n !== null && (<div className="nb-fade"><span className="nb-label" style={{ marginTop: 10 }}>{tone}</span><textarea className="nb-ta" value={t} onChange={(e) => setT(e.target.value)} maxLength={200} /></div>)}
      <button className="nb-btn" style={{ width: "100%", marginTop: 12 }} disabled={n === null}>Send feedback</button>
    </form>
  );
}
