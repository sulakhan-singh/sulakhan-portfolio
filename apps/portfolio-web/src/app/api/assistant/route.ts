import { projects } from '@/lib/projects';
import { certifications, profile, skillGroups } from '@/lib/profile';
export async function POST(request:Request){
 let question='';
 try{const data=await request.json();question=typeof data.question==='string'?data.question.trim().slice(0,1000):''}catch{return Response.json({error:'Invalid request'},{status:400})}
 if(!question)return Response.json({error:'Enter a question'},{status:400});
 const knowledge={profile:{name:profile.name,title:profile.title,company:profile.company,period:profile.period},skills:skillGroups,certifications,projects:projects.map(({name,short,flow})=>({name,short,flow}))};
 const q=question.toLowerCase();
 const answer=q.includes('certif')?'Listed certifications: '+certifications.map(c=>c[0]+' ('+c[1]+')').join(', ')+'.':
 q.includes('mcp')?'The Playwright MCP Assistant connects an MCP client to a local server. The server exposes tools for inventory inspection, demo cart interaction and screenshots.':
 q.includes('playwright')?'Sulakhan uses Playwright with Python and Pytest for web automation and end-to-end workflow validation. The portfolio includes local browser demonstrations.':
 q.includes('skill')||q.includes('technolog')?'Core practice includes Python, Playwright, Pytest and API testing. Agentic AI, MCP and LLM testing are currently being explored.':
 'The portfolio includes '+projects.map(p=>p.name).join(', ')+'. Ask about Playwright, MCP, skills or certifications for more detail.';
 const key=process.env.OPENAI_API_KEY, model=process.env.OPENAI_MODEL;
 if(key&&model){
  try{
   const response=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({model,messages:[{role:'system',content:'Answer only from this portfolio data. If the answer is absent, say so. Data: '+JSON.stringify(knowledge)},{role:'user',content:question}]}),signal:AbortSignal.timeout(20000)});
   if(response.ok){const result=await response.json();const text=result.choices?.[0]?.message?.content;if(typeof text==='string'&&text.trim())return Response.json({answer:text,mode:'model'})}
  }catch{/* Use the local knowledge response. */}
 }
 return Response.json({answer,mode:'portfolio knowledge'});
}

