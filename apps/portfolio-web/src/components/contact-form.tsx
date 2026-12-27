'use client';
import { useState } from 'react';
export function ContactForm({email}:{email:string}){
 const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget;const f=new FormData(form);
  const name=String(f.get('name')),reply=String(f.get('email')),message=String(f.get('message'));
  setBusy(true);setStatus('');
  try{
   const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email:reply,message})});
   const result=await response.json();
   if(!response.ok){setStatus(result.error||'Unable to send your message.');return}
   if(result.delivery==='sent'){setStatus('Your message was sent.');form.reset();return}
   const subject='Portfolio introduction from '+name;
   window.location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message+'\n\nReply to: '+reply);
   setStatus('Your email app should open with the draft.');
  }catch{setStatus('Unable to send your message. Please try again.')}finally{setBusy(false)}
 }
 return <form className="form-grid" onSubmit={submit}>
 <label>Name<input className="field" name="name" required maxLength={100}/></label><label>Email<input className="field" type="email" name="email" required maxLength={254}/></label><label>Message<textarea className="field" name="message" required minLength={10} maxLength={3000} rows={5}/></label><button className="button primary" disabled={busy} type="submit">{busy?'Submitting…':'Send introduction'}</button>{status&&<p role="status">{status}</p>}</form>
}

