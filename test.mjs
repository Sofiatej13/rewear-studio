import assert from 'node:assert/strict';
import {sample,generateLooks} from './dist/engine.js';
const prefs={occasion:'Business casual',aesthetic:'European minimalist',weather:'Mild'};
const looks=generateLooks(sample,prefs);
assert.equal(looks.length,3);
assert.equal(new Set(looks.map(l=>l.id)).size,3);
for(const look of looks){
  assert.ok(look.pieces.every(p=>sample.some(s=>s.id===p.id)));
  assert.ok(look.pieces.some(p=>p.category==='Shoes'));
  assert.ok(look.pieces.some(p=>p.category==='Top')&&look.pieces.some(p=>p.category==='Bottom'));
}
assert.deepEqual(generateLooks([],prefs),[]);
for(const look of generateLooks(sample,{...prefs,weather:'Hot'}))assert.ok(look.pieces.every(p=>p.weight!=='Warm'&&p.category!=='Layer'));
assert.equal(generateLooks([{id:'dress',name:'Dress',category:'Dress',style:'Minimal',color:'Black',weight:'Light'},sample[7]],prefs).length,1);
console.log('All recommendation tests passed.');
