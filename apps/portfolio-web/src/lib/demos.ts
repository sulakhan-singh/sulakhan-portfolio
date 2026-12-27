export const sampleRows = [
 {question:'How many items are in the catalog?',answer:'3',response:{answer:'3',topic:'catalog'}},
 {question:'What is the price of a Travel Mug?',answer:'18',response:{answer:'18',topic:'catalog'}},
 {question:'What is the price of a Desk Notebook?',answer:'12',response:{answer:'12',topic:'catalog'}}
];
export function evaluateSamples(){
 return sampleRows.map(r=>({question:r.question,schema:typeof r.response.answer==='string',accuracy:r.response.answer===r.answer,relevance:r.response.topic==='catalog'}));
}
export function generateCases(requirement:string){
 if(!requirement.trim())return [];
 return [
  {kind:'Positive',scenario:'Submit valid input',expected:'The operation succeeds'},
  {kind:'Negative',scenario:'Submit invalid input',expected:'A validation message is shown'},
  {kind:'Boundary',scenario:'Submit the minimum permitted value',expected:'The minimum is handled as specified'},
  {kind:'Edge',scenario:'Submit an empty value',expected:'The empty value is handled as specified'},
 ].map((c,i)=>({id:'TC-00'+(i+1),requirement,...c}));
}
export function validateProduct(input:unknown){
 if(!input||typeof input!=='object')return {ok:false,error:'A JSON object is required'};
 const {name,quantity}=input as Record<string,unknown>;
 if(typeof name!=='string'||name.length<1||name.length>80)return {ok:false,error:'Name must contain 1–80 characters'};
 if(typeof quantity!=='number'||!Number.isInteger(quantity)||quantity<0||quantity>100)return {ok:false,error:'Quantity must be an integer from 0 to 100'};
 return {ok:true,product:{name,quantity}};
}

