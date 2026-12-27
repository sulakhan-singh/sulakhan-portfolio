'use client';
import { useState } from 'react';
export function DemoLab(){
 const [type,setType]=useState('product');const [value,setValue]=useState('A product quantity must be between 0 and 100.');
 const [quantity,setQuantity]=useState('5');const [result,setResult]=useState('');const [busy,setBusy]=useState(false);
 async function run(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setResult('');
  try{
   const body=type==='product'?{type,product:{name:'Travel Mug',quantity:Number(quantity)}}:type==='cases'?{type,requirement:value}:{type};
   const response=await fetch('/api/demo',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   setResult('HTTP '+response.status+'\n'+JSON.stringify(await response.json(),null,2));
  }catch{setResult('The demo request could not be completed. Try again.')}finally{setBusy(false)}
 }
 return <div className="split-panels"><section className="content-card"><h2>Run a local web demo</h2><form className="form-grid" onSubmit={run}>
 <label>Demonstration<select className="field" value={type} onChange={e=>{setType(e.target.value);setResult('')}}><option value="product">API product validation</option><option value="cases">Test case templates</option><option value="evaluation">Evaluation checks</option></select></label>
 {type==='product'&&<label>Quantity<input className="field" type="number" value={quantity} onChange={e=>setQuantity(e.target.value)} required/></label>}
 {type==='cases'&&<label>Requirement<textarea className="field" value={value} onChange={e=>setValue(e.target.value)} maxLength={2000} required/></label>}
 <button className="button primary" disabled={busy}>{busy?'Running…':'Run demonstration'}</button></form></section>
 <section className="content-card"><h2>Execution output</h2><pre className="code" aria-live="polite">{result||'Run a demonstration to see the actual response.'}</pre></section></div>
}

