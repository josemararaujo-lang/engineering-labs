import assert from 'node:assert/strict'
import {route, retrieve, voice, evaluate, review} from './experiments.js'
assert.equal(route('technical',true,''),'B')
assert.equal(route('technical',false,''),'A')
assert.equal(route('chat',true,'A'),'A')
assert.equal(route('practice',true,''),'A')
assert.throws(()=>route('invalid',true,''))
for (const [q,id] of [['exame',0],['listen',1],['obter diploma',2],['áudio',1]]) assert.equal(retrieve(q)[0].id,id)
assert.equal(retrieve('xyz')[0].score,0)
assert.equal(retrieve('voice test')[0].score,retrieve('voice test')[1].score)
assert.equal(evaluate('17 days').pass,false)
assert.equal(evaluate('7 dias e acesso vitalício').pass,false)
assert.equal(evaluate('Not seven days').pass,true) // Deliberate false positive
assert.deepEqual(review(2,true),['B','A','D'])
assert.deepEqual(review(7,true),['B','A','C'])
assert.deepEqual(review(8,true),['C','B','A'])
assert.deepEqual(review(8,false),['B','C','A'])
assert.deepEqual(voice(10,3,12,4,2),{recorded:7, delayed:3, spoken:3, fallback:1, left:0})
for(let i=0;i<=10;i++) for(let cache=0;cache<=12;cache++){
  const v=voice(10,i,12,4,cache)
  assert.equal(v.recorded+v.delayed+cache,12)
  assert.equal(v.spoken+v.fallback,4)
  assert.equal(v.recorded+v.spoken+v.left,10)
}
console.log('All checks passed.')
assert.throws(() => voice(10,-2,12,4,0),RangeError)
