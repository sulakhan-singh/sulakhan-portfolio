import test from 'node:test';
import assert from 'node:assert/strict';
import { generateCases, validateProduct, evaluateSamples } from '../src/lib/demos.ts';
test('product boundaries',()=>{
 for(const quantity of [0,100])assert.equal(validateProduct({name:'Mug',quantity}).ok,true);
 for(const quantity of [-1,101,1.5])assert.equal(validateProduct({name:'Mug',quantity}).ok,false);
});
test('scenario generation',()=>{assert.equal(generateCases('Quantity').length,4);assert.equal(generateCases(' ').length,0)});
test('fixture evaluation',()=>assert.ok(evaluateSamples().every(r=>r.schema&&r.accuracy&&r.relevance)));

