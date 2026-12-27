'use client';
import { useState } from 'react';
import { PageHead } from './page-head';
export function Assistant(){
 const [q,setQ]=useState('');const [answer,setAnswer]=useState('');const [busy,setBusy]=useState(false);
 async function ask(question:string){
  setQ(question);setBusy(true);setAnswer('');
  try{const res=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question})});const data=await res.json();setAnswer(res.ok?data.answer+'\n\nSource: '+data.mode:'Unable to answer this question.')}catch{setAnswer('The assistant is unavailable. Please try again.')}finally{setBusy(false)}
 }
 return <><PageHead eyebrow="PORTFOLIO ASSISTANT" title="Ask about the portfolio" description="Answers are grounded in the portfolio profile and project descriptions."/>
 <section className="content-card"><div className="demo-controls">{['What is his Playwright experience?','How does the MCP project work?','Which certifications are listed?'].map(s=><button className="outline-link" key={s} disabled={busy} onClick={()=>ask(s)}>{s}</button>)}</div>
 <form className="form-grid" onSubmit={e=>{e.preventDefault();ask(q)}}><label>Question<input className="field" value={q} onChange={e=>setQ(e.target.value)} required maxLength={1000}/></label><button className="button primary" disabled={busy}>{busy?'Loading…':'Ask assistant'}</button></form>
 <pre className="code" aria-live="polite">{answer||'Choose a suggested question or enter your own.'}</pre></section></>
}

