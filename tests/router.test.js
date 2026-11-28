/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
import test from 'node:test';import assert from 'node:assert/strict';import {classify,plan,supportedModels,stagePrompt,CHARTER} from '../src/router.js';
const q='Qwen2.5-1.5B-Instruct-q4f16_1-MLC',s='Qwen2.5-0.5B-Instruct-q4f16_1-MLC',l='Llama-3.2-1B-Instruct-q4f16_1-MLC',c='Qwen2.5-Coder-3B-Instruct-q4f16_1-MLC',v='Qwen2.5-1.5B-Instruct-q4f32_1-MLC';const ids=[s,l,q,c,v];const opts={ids,ready:ids};
test('code routes to coder',()=>assert.equal(plan('Écris du code Python',opts).stages[0].id,c));
test('fast routes to small model',()=>assert.equal(plan('Explique la physique',{...opts,mode:'fast'}).stages[0].id,s));
test('complex auto produces synthesis',()=>assert.equal(plan('Analyse et compare la rentabilité de deux entreprises',opts).stages[1].role,'Synthèse et correction'));
test('consortium distinct base models',()=>{const p=plan('Audit stratégique',{...opts,mode:'consortium'});assert.equal(p.stages.length,3);assert.equal(new Set(p.stages.map(x=>x.id.split('-q4f')[0])).size,3);assert.equal(p.stages[1].role,'Audit critique');assert.equal(p.stages[2].role,'Synthèse et correction')});
test('prepared only unless explicitly enabled',()=>{assert.equal(plan('Python',{ids,ready:[s]}).stages[0].id,s);assert.equal(plan('Python',{ids,ready:[s],allowNew:true}).stages[0].id,c)});
test('two models degrade gracefully',()=>{const p=plan('Audit',{ids:[s,l],ready:[s,l],mode:'consortium'});assert.equal(p.stages.length,2);assert.equal(p.stages[1].role,'Synthèse et correction')});
test('variants do not count as independent specialists',()=>assert.equal(plan('Audit',{ids:[q,v],ready:[q,v],mode:'consortium'}).stages.length,1));
test('manual model respected',()=>assert.equal(plan('Python',{...opts,mode:'manual',manual:l}).stages[0].id,l));
test('medical and electrical risk detected',()=>{assert.ok(classify('Que faire pour une brûlure ?').highRisk);assert.ok(classify('Circuit électrique').highRisk)});
test('hardware filter respects f16',()=>assert.deepEqual(supportedModels(ids.map(model_id=>({model_id})),false),[v]));
test('synthesis receives charter and prior draft',()=>{const p=plan('Audit',{...opts,mode:'expert'});const msgs=stagePrompt(p.stages[1],1,2,'Audit',[{id:q,text:'brouillon'}],[],p,false);assert.ok(msgs[0].content.includes(CHARTER));assert.ok(msgs.at(-1).content.includes('brouillon'));assert.ok(msgs[0].content.includes('preuve'))});
test('no models means no stage',()=>assert.equal(plan('Bonjour',{ids:[]}).stages.length,0));

test('no implicit download on first automatic use',()=>assert.equal(plan('Python',{ids}).stages.length,0));
test('explicit computer science domain',()=>assert.equal(classify('Bonjour','Informatique').domain,'code'));
