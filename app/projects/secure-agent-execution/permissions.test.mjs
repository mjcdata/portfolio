import test from 'node:test';
import assert from 'node:assert/strict';
import {requests,evaluate} from './permissions.js';
for(const [id,expected] of Object.entries({file:true,web:true,deploy:true,personal:false,admin:false,root:false})){test(id,()=>assert.equal(evaluate(id).allowed,expected));}
test('unknown request not accepted',()=>assert.equal(evaluate('anything'),null));
test('all requests limited to known operations',()=>assert.equal(requests.length,6));
test('unique operation IDs',()=>assert.equal(new Set(requests.map(r=>r.id)).size,6));
test('matrix has action, target, decision, and boundary for every request',()=>{for(const r of requests){assert.ok(r.label&&r.target&&r.reason);assert.equal(typeof r.allowed,'boolean');}});
test('allowed and blocked route decisions agree',()=>{for(const r of requests){assert.equal((r.route.stop??[]).length===0,r.allowed);assert.ok((r.route.pass??[]).length||(r.route.stop??[]).length);}});
test('Raspberry Pi permissions use one target with scoped and privileged actions',()=>{const p=requests.filter(r=>r.target==='Raspberry Pi');assert.deepEqual(p.map(r=>r.allowed),[true,false]);});
import {categories,requestsForCategory} from './permissions.js';
test('three categories contain two distinct operations each',()=>{assert.equal(categories.length,3);assert.deepEqual(categories.map(c=>requestsForCategory(c.id).length),[2,2,2]);assert.equal(new Set(categories.flatMap(c=>requestsForCategory(c.id).map(r=>r.id))).size,6);});
test('each category has one allowed and one blocked request',()=>{for(const c of categories)assert.deepEqual(requestsForCategory(c.id).map(r=>r.allowed),[true,false]);});
