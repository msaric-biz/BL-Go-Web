const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const R=require('../dist/routing.js'),c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(require.resolve('../dist/lines.js'),'utf8')+';this.l=lines',c);
vm.runInContext(fs.readFileSync(require.resolve('../dist/schedule.js'),'utf8')+';this.s=schedules',c);
let n=R.prepare(c.l,c.s);
assert.equal(n.lines.length,56);assert.equal(n.services.length,112);
for(let s of n.services){assert(s.stops.length>=2,s.id);s.stops.forEach((p,i)=>{assert.equal(p.seq,i);assert(Number.isFinite(p.offset));if(i)assert(p.offset>=s.stops[i-1].offset,s.id+' stop offset');assert(p.k>=0&&p.k<s.l.path.length)});assert.equal(s.dir.days.length,6)}
assert(n.catalogue.length>=300);
const location=q=>R.suggestions(n,q)[0];
let a=location('Autobuska stanica'),b=location('Obilićevo');
assert(a&&b);
let d=R.plan(n,a,b,8*60,0,true),j=R.plan(n,a,b,8*60,0,false);assert(d.journeys.length);assert(j.journeys.length);
assert(d.journeys.every(q=>q.legs.length===1));assert(j.journeys.some(q=>q.legs.length===2));
for(let set of [d,j,R.plan(n,a,b,11*60,2,false),R.plan(n,location('Centar'),location('Nova bolnica'),12*60,4,false)]){
 for(let q of set.journeys){
  assert.equal(q.duration,q.end-q.start);assert.equal(q.duration,q.walk+q.wait+q.ride);
  assert(q.legs[0].start>=q.start+q.walkIn.mins);assert(q.end>=q.legs.at(-1).end);
  for(let g of q.legs){assert(g.end>=g.start);assert(g.board.seq<g.alight.seq);assert(g.service.confirmed);assert(g.service.dir.days.some(day=>day.some(([v,f])=>!f&&v===g.terminalTime)));let p=R.path(g);assert.deepEqual(p[0],g.service.l.path[g.board.k]);assert.deepEqual(p.at(-1),g.service.l.path[g.alight.k])}
 }
}
let s0=n.services.find(s=>s.id==='9-0'),s1=n.services.find(s=>s.id==='9-1');assert(s0.forward&&!s1.forward);
let planned=s0.dir.days[0].find(x=>!x[1])[0],leg=R.nextLeg(s0,s0.stops[0],s0.stops.at(-1),0,0,planned);assert.equal(leg.start,planned+s0.stops[0].offset);assert.equal(leg.end,planned+s0.stops.at(-1).offset);
let p={name:'Tačka na mapi',pt:[a.pt[0]+.001,a.pt[1]+.001]};let w=R.walking(p.pt,a.pt);assert(w.mins>0&&w.meters>R.distance(p.pt,a.pt));assert.equal(R.walking(p.pt,p.pt).mins,0);
assert.equal(R.plan(n,{name:'Izvan mreže',pt:[46,19]},b,480,0).journeys.length,0);
assert.equal(R.dayType('2026-12-26'),2);assert.equal(R.dayType('2026-12-27'),4);assert.equal(R.clock(1445),'00:05 (+1 dan)');
console.log('Routing validation passed:',n.lines.length,'lines,',n.services.length,'directions,',n.catalogue.length,'searchable points, direct and transfer journeys, weekday/weekend, walking estimates, time and geometry invariants.')
