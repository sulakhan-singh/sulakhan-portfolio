import { evaluateSamples, generateCases, validateProduct } from '@/lib/demos';
export async function POST(request:Request){
 let data:Record<string,unknown>;
 try { data=await request.json(); if(!data||typeof data!=='object')throw new Error(); } catch {return Response.json({error:'Invalid JSON'},{status:400})}
 if(data.type==='product'){const result=validateProduct(data.product);return Response.json(result,{status:result.ok?201:400})}
 if(data.type==='cases'&&typeof data.requirement==='string'&&data.requirement.length<=2000){const cases=generateCases(data.requirement);return Response.json({mode:'local templates',cases},{status:cases.length?200:400})}
 if(data.type==='evaluation')return Response.json({mode:'fixture',results:evaluateSamples()});
 return Response.json({error:'Unknown demonstration'},{status:400});
}

