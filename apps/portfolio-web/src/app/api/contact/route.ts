export async function POST(request:Request){
 let data:Record<string,unknown>;
 try{data=await request.json();if(!data||typeof data!=='object')throw new Error()}catch{return Response.json({error:'Invalid request'},{status:400})}
 const name=typeof data.name==='string'?data.name.trim():'';
 const email=typeof data.email==='string'?data.email.trim():'';
 const message=typeof data.message==='string'?data.message.trim():'';
 if(!name||name.length>100||!/^\S+@\S+\.\S+$/.test(email)||email.length>254||message.length<10||message.length>3000)
  return Response.json({error:'Check the name, email and message fields.'},{status:400});
 const key=process.env.RESEND_API_KEY,from=process.env.CONTACT_FROM_EMAIL,to=process.env.CONTACT_TO_EMAIL;
 if(!key||!from||!to)return Response.json({delivery:'draft'});
 try{
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],reply_to:email,subject:'Portfolio introduction from '+name,text:message}),signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error();
  return Response.json({delivery:'sent'});
 }catch{return Response.json({error:'Email delivery is unavailable. Please try again.'},{status:502})}
}

