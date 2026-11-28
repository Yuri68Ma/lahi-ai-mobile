/* LAHI AI — © 2026 Hicham Lachgar. SPDX-License-Identifier: MIT */
import test from 'node:test';import assert from 'node:assert/strict';import {adultPreference,setAdultPreference,adultInstructions,ADULT_KEY} from '../src/adult.js';import {classify,stagePrompt} from '../src/router.js';
function store(){const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}}
test('adult mode off by default, revocable',()=>{const s=store();assert.equal(adultPreference(s),false);assert.ok(setAdultPreference(s,true));assert.equal(adultPreference(s),true);assert.equal(s.getItem(ADULT_KEY),'declared-over-21');assert.ok(setAdultPreference(s,false));assert.equal(adultPreference(s),false)});
test('blocked storage is handled',()=>{const s={getItem(){throw Error()},setItem(){throw Error()}};assert.equal(adultPreference(s),false);assert.equal(setAdultPreference(s,true),false)});
test('health education remains accessible',()=>assert.match(adultInstructions(false),/santé sexuelle/));
test('adult preference reaches each stage',()=>{for(const role of ['Analyse principale','Audit critique','Synthèse et correction']){assert.match(stagePrompt({role},0,3,'Question',[],[],{domain:'sexuality'},false,true)[0].content,/Mode adulte déclaré/);assert.match(stagePrompt({role},0,3,'Question',[],[],{domain:'sexuality'},false,false)[0].content,/Mode général/)}});
test('sexual topics are recognized',()=>assert.equal(classify('Explique la sexualité').domain,'sexuality'));

test('direct and accurate adult discussion without moralizing',()=>{const p=adultInstructions(true);assert.match(p,/anatomiquement exact/);assert.match(p,/sans euphémismes inutiles/);assert.match(p,/sans moralisation/);assert.match(p,/incertitudes/);assert.match(p,/consentement/)});
